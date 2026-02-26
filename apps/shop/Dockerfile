FROM node:22-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npx nx build shop --configuration=production

FROM nginx:alpine
COPY --from=build /app/dist/apps/shop/browser /usr/share/nginx/html
COPY apps/shop/nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
