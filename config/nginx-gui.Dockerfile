FROM nginx:1.21.1-alpine

COPY config/nginx-gui.conf /opt/nginx-gui.conf
COPY config/nginx-gui-entrypoint.sh /nginx-gui-entrypoint.sh
RUN chmod +x /nginx-gui-entrypoint.sh

EXPOSE 80 443

ENTRYPOINT ["/nginx-gui-entrypoint.sh"]
