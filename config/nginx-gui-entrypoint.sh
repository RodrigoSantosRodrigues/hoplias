#!/bin/sh
set -eu

PUBLIC_DOMAIN=$(printf '%s' "${PUBLIC_DOMAIN:-_}" | tr -d '\r\n' | sed 's/^[[:space:]]*//;s/[[:space:]]*$//')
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
sed "s/__PUBLIC_DOMAIN__/${PUBLIC_DOMAIN}/g" /opt/nginx-gui.conf > /etc/nginx/conf.d/default.conf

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
