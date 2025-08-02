FROM nginx:stable AS base

WORKDIR /app
COPY package*.json .

RUN apt-get update && apt-get install -y \
    npm \
    supervisor

RUN npm install n -g && \
    n lts

RUN mkdir /tmp/nginx
RUN mkdir -p /var/lib/nginx/cache

RUN mkdir -p /var/log/supervisor
RUN mkdir -p /var/log/nginx

COPY src/lib/server/nginx/nginx.conf /etc/nginx/nginx.conf
COPY src/lib/server/nginx/resolvers.conf /etc/nginx/resolvers.conf
COPY src/lib/server/nginx/log.conf /etc/nginx/conf.d/include/log.conf

COPY supervisord.conf /etc/supervisor/conf.d/supervisord.conf

EXPOSE 80 3000

FROM base AS dev
COPY . .
RUN npm install
RUN npm run build

CMD service nginx start && npm run dev:server

FROM base AS prod
RUN npm ci --production
COPY --from=dev /app/build ./build
COPY --from=dev /app/src/lib/server ./src/lib/server

CMD ["/usr/bin/supervisord", "-c", "/etc/supervisor/conf.d/supervisord.conf"]