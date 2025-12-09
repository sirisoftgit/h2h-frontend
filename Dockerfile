FROM node:24-alpine AS build

WORKDIR /app

COPY package*.json ./
COPY node-package-cache ./node-package-cache
RUN npm config set cache /app/node-package-cache
RUN npm install --offline

COPY . .
RUN npm run build

RUN date +%s > /app/dist/.build-id

FROM nginx:alpine
RUN rm /etc/nginx/conf.d/default.conf

COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

RUN mkdir -p /var/cache/nginx /var/run \
    && chmod -R g+w /var/cache/nginx /var/run /var/log/nginx

EXPOSE 8080
USER 1001
CMD ["nginx", "-g", "daemon off;"]