# Build
FROM node:24-alpine3.20 AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Nginx
FROM nginx:alpine
# Удалим дефолтный конфиг
RUN rm /etc/nginx/conf.d/default.conf
# Копируем наш nginx конфиг
COPY docker/nginx/nginx.conf /etc/nginx/conf.d
# Копируем билд Vite
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
