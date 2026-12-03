FROM node:26-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
ARG VITE_API_URL=""
RUN npm run build


FROM nginx:stable-alpine

# Адрес бэкенда, на который nginx проксирует /api
ENV API_UPSTREAM=http://car:8000

COPY nginx/default.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
