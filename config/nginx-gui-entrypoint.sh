#!/bin/sh
set -eu

trim() {
  printf '%s' "$1" | tr -d '\r\n' | sed 's/^[[:space:]]*//;s/[[:space:]]*$//'
}

require_hostname() {
  name="$1"
  value="$2"
  case "$value" in
    ""|*[\"\\\'\<\>\`\$\ /]*|*[!A-Za-z0-9.-]*)
      echo "$name must be a hostname" >&2
      exit 1
      ;;
  esac
}

PUBLIC_DOMAIN=$(trim "${PUBLIC_DOMAIN:-_}")
if [ -z "$PUBLIC_DOMAIN" ]; then
  PUBLIC_DOMAIN="_"
fi

case "$PUBLIC_DOMAIN" in
  _) ;;
  *[\"\\\'\<\>\`\$\ ]*|*[!A-Za-z0-9.-]*)
    echo "PUBLIC_DOMAIN must be a hostname" >&2
    exit 1
    ;;
esac

GUI_UPSTREAM_HOST=$(trim "${GUI_UPSTREAM_HOST:-eloquent-monstera-5ebcf7.netlify.app}")
require_hostname GUI_UPSTREAM_HOST "$GUI_UPSTREAM_HOST"

API_PUBLIC_HOST=$(trim "${API_PUBLIC_HOST:-localhost}")
API_PUBLIC_PORT=$(trim "${API_PUBLIC_PORT:-8005}")
API_PUBLIC_BASE_URL=$(trim "${API_PUBLIC_BASE_URL:-}")

if [ -z "$API_PUBLIC_BASE_URL" ]; then
  require_hostname API_PUBLIC_HOST "$API_PUBLIC_HOST"
  case "$API_PUBLIC_PORT" in
    ''|*[!0-9]*)
      echo "API_PUBLIC_PORT must be a port number" >&2
      exit 1
      ;;
  esac
  if [ "$API_PUBLIC_PORT" -lt 1 ] || [ "$API_PUBLIC_PORT" -gt 65535 ]; then
    echo "API_PUBLIC_PORT must be a port number" >&2
    exit 1
  fi
  API_PUBLIC_BASE_URL="http://${API_PUBLIC_HOST}:${API_PUBLIC_PORT}/api/v1"
else
  case "$API_PUBLIC_BASE_URL" in
    http://*|https://*|/*) ;;
    *)
      echo "API_PUBLIC_BASE_URL must be an http(s) URL or an absolute path" >&2
      exit 1
      ;;
  esac
  if ! printf '%s' "$API_PUBLIC_BASE_URL" | grep -Eq '^[][A-Za-z0-9:/?#@!$&()*+,;=%._~-]+$'; then
    echo "API_PUBLIC_BASE_URL contains characters that are not allowed" >&2
    exit 1
  fi
  case "$API_PUBLIC_BASE_URL" in
    *[\"\\\$]*)
      echo "API_PUBLIC_BASE_URL contains characters that are not allowed in the nginx config" >&2
      exit 1
      ;;
  esac
fi

rm -f /etc/nginx/conf.d/default.conf
awk \
  -v public_domain="$PUBLIC_DOMAIN" \
  -v gui_upstream="$GUI_UPSTREAM_HOST" \
  -v api_base="$API_PUBLIC_BASE_URL" '
  function replace(source, token, value,    out, index_at, token_length) {
    out = ""
    token_length = length(token)
    while ((index_at = index(source, token)) > 0) {
      out = out substr(source, 1, index_at - 1) value
      source = substr(source, index_at + token_length)
    }
    return out source
  }
  {
    line = $0
    line = replace(line, "__PUBLIC_DOMAIN__", public_domain)
    line = replace(line, "__GUI_UPSTREAM_HOST__", gui_upstream)
    line = replace(line, "__API_PUBLIC_BASE_URL__", api_base)
    print line
  }
' /opt/nginx-gui.conf > /etc/nginx/conf.d/default.conf

CERT_DIR="/etc/letsencrypt/live/${PUBLIC_DOMAIN}"
if [ "$PUBLIC_DOMAIN" != "_" ] && [ -f "${CERT_DIR}/fullchain.pem" ] && [ -f "${CERT_DIR}/privkey.pem" ]; then
  awk '
    /listen 80;/ && !done {
      print
      print "  listen 443 ssl;"
      print "  ssl_certificate '"${CERT_DIR}"'/fullchain.pem;"
      print "  ssl_certificate_key '"${CERT_DIR}"'/privkey.pem;"
      done = 1
      next
    }
    { print }
  ' /etc/nginx/conf.d/default.conf > /tmp/nginx-gui.conf
  mv /tmp/nginx-gui.conf /etc/nginx/conf.d/default.conf
fi

exec nginx -g 'daemon off;'
