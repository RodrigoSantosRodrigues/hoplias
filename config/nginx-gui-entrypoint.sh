#!/bin/sh
set -eu

trim() {
  printf '%s' "$1" | tr -d '\r\n' | sed 's/^[[:space:]]*//;s/[[:space:]]*$//'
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

rm -f /etc/nginx/conf.d/default.conf
awk \
  -v public_domain="$PUBLIC_DOMAIN" '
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
