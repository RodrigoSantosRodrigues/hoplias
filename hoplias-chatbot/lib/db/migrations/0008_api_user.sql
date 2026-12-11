ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "apiUserId" varchar(64);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "user_api_user_id" ON "User" ("apiUserId");
