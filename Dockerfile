FROM node:24-alpine AS build

WORKDIR /app

COPY package*.json ./
COPY h2h-frontend-application-0.0.1.tgz ./

COPY node-package-cache ./node-package-cache
RUN npm config set cache /app/node-package-cache

RUN npm install h2h-frontend-application-0.0.1.tgz --offline
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

RUN sed -i 's/listen 80;/listen 8080;/' /etc/nginx/conf.d/default.conf
EXPOSE 8080
CMD ["nginx", "-g", "daemon off;"]
USER 1001