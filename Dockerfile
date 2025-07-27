FROM nginx:stable AS base

COPY src/lib/server/nginx.conf /etc/nginx/nginx.conf

WORKDIR /app
COPY package*.json .

RUN apt-get update && apt-get install -y \
    npm

RUN npm install n -g && \
    n lts

FROM base AS dev
COPY . .
RUN npm install
CMD npm run dev:server

FROM base AS prod
RUN npm ci --production
COPY --from=dev /app/build ./build
COPY --from=dev /app/src/lib/server ./src/lib/server

WORKDIR /app/src/lib/server

CMD node server.js