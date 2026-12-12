import asyncio
import os
from datetime import datetime, timedelta
from typing import Any

import httpx
from fastapi import APIRouter, Depends, HTTPException, Request
from motor.motor_asyncio import AsyncIOMotorDatabase
from pydantic import BaseModel

from ..helpers.authentication import Auth
from ..helpers.utils import get_db, is_administrator_email

router = APIRouter()

QUEUES = (
    "centromere_queue",
    "preclassification_queue",
    "classification_queue",
    "ideogram_queue",
)

SERVICE_TARGETS = {
    "gateway": ("hoplias-gateway", 8001),
    "segmentation": ("hoplias-segmentation", 8003),
    "classification": ("hoplias-classification", 8004),
    "ideogram": ("hoplias-ideogram", 8007),
    "redis": ("hoplias-redis", 6379),
    "rabbitmq": ("hoplias-rabbitmq", 5672),
}


class PurgeQueue(BaseModel):
    name: str


async def _tcp(host: str, port: int) -> bool:
    try:
        connection = asyncio.open_connection(host, port)
        reader, writer = await asyncio.wait_for(connection, timeout=1.5)
        writer.close()
        await writer.wait_closed()
        return True
    except Exception:
        return False


def _configured(*names: str) -> bool:
    return all(os.getenv(name) for name in names)


async def _require_user(request: Request, db: AsyncIOMotorDatabase, user_id: str):
    user = await db["users"].find_one({"_id": user_id})
    if not user or user.get("active") is False or not is_administrator_email(user.get("email")):
        raise HTTPException(status_code=403, detail="Administrator session required")
    return user


def _rabbit_auth():
    return (os.getenv("RABBIT_USER") or "guest", os.getenv("RABBIT_PASSWORD") or "guest")


def _rabbit_base():
    host = os.getenv("RABBIT_HOST") or "hoplias-rabbitmq"
    if host in ("localhost", "127.0.0.1"):
        host = "hoplias-rabbitmq"
    port = os.getenv("RABBIT_MANAGEMENT_PORT") or "15672"
    return f"http://{host}:{port}"


@router.get("/status")
async def status(
    request: Request,
    db: AsyncIOMotorDatabase = Depends(get_db),
    user_id: Any = Depends(Auth.auth_required),
):
    await _require_user(request, db, user_id)
    services = {"api-service": {"reachable": True}}
    try:
        await db.command("ping")
        services["mongo"] = {"reachable": True}
    except Exception:
        services["mongo"] = {"reachable": False}
    nameko = ("segmentation", "classification", "ideogram")
    for name, (host, port) in SERVICE_TARGETS.items():
        if name in nameko:
            continue
        services[name] = {"reachable": await _tcp(host, port)}

    mail_host = os.getenv("MAIL_SERVER")
    mail_port = int(os.getenv("MAIL_PORT") or "587")
    local_dir = os.getenv("HOST_DOCUMENTS_DIR") or "/app/local_storage"
    integrations = {
        "email": {
            "configured": _configured("MAIL_SERVER", "MAIL_USERNAME"),
            "reachable": await _tcp(mail_host, mail_port) if mail_host else False,
        },
        "s3": {
            "configured": _configured("AWS_ACCESS_KEY_ID", "AWS_SECRET_ACCESS_KEY"),
            "reachable": False,
        },
        "gcp": {
            "configured": _configured("GCP_PROJECT_ID", "GCP_CLIENT_EMAIL"),
            "reachable": False,
        },
        "local": {
            "configured": bool(local_dir),
            "reachable": os.path.isdir(local_dir) or os.path.isdir("/app/local_storage"),
        },
    }
    if integrations["s3"]["configured"]:
        region = os.getenv("AWS_REGION") or "us-east-1"
        try:
            async with httpx.AsyncClient(timeout=2) as client:
                response = await client.get(f"https://s3.{region}.amazonaws.com")
                integrations["s3"]["reachable"] = response.status_code < 500
        except Exception:
            integrations["s3"]["reachable"] = False
    if integrations["gcp"]["configured"]:
        try:
            async with httpx.AsyncClient(timeout=2) as client:
                response = await client.get("https://www.googleapis.com")
                integrations["gcp"]["reachable"] = response.status_code < 500
        except Exception:
            integrations["gcp"]["reachable"] = False

    queues = []
    async with httpx.AsyncClient(timeout=2, auth=_rabbit_auth()) as client:
        alive = set()
        try:
            consumers = await client.get(f"{_rabbit_base()}/api/consumers")
            if consumers.status_code == 200:
                alive = {
                    (item.get("queue") or {}).get("name")
                    for item in consumers.json()
                }
        except Exception:
            alive = set()
        for name in ("segmentation", "classification", "ideogram"):
            services[name] = {"reachable": f"rpc-{name}" in alive}
        for name in QUEUES:
            try:
                response = await client.get(f"{_rabbit_base()}/api/queues/%2F/{name}")
                if response.status_code == 200:
                    body = response.json()
                    queues.append({"name": name, "messages": body.get("messages", 0)})
                else:
                    queues.append({"name": name, "messages": None, "error": response.status_code})
            except Exception as exc:
                queues.append({"name": name, "messages": None, "error": str(exc)})

    cutoff = datetime.utcnow() - timedelta(hours=6)
    stuck_count = await db["kariotypes"].count_documents({
        "status": {"$in": ["IN_QUEUE", "PROCESSING"]},
        "modified_at": {"$lt": cutoff},
    })
    return {
        "services": services,
        "integrations": integrations,
        "queues": queues,
        "stuck": {"count": stuck_count, "older_than_hours": 6},
    }


@router.post("/queues/purge")
async def purge_queue(
    payload: PurgeQueue,
    request: Request,
    db: AsyncIOMotorDatabase = Depends(get_db),
    user_id: Any = Depends(Auth.auth_required),
):
    await _require_user(request, db, user_id)
    if payload.name not in QUEUES:
        raise HTTPException(status_code=400, detail="Unknown queue")
    async with httpx.AsyncClient(timeout=3, auth=_rabbit_auth()) as client:
        response = await client.delete(f"{_rabbit_base()}/api/queues/%2F/{payload.name}/contents")
    if response.status_code not in (200, 204):
        raise HTTPException(status_code=502, detail="Queue purge failed")
    return {"purged": payload.name}
