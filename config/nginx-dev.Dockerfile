FROM nginx:1.21.1-alpine

COPY config/nginx-example.conf /etc/nginx/conf.d/default.conf
