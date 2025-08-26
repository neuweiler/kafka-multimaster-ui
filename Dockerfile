# ----- Build Stage (for React app) -----
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build # or 'yarn build'

# ----- Production Stage -----
FROM nginx:alpine

COPY --from=build /app/build/ /app/
COPY nginx.conf /etc/nginx/nginx.conf
COPY env.sh /app/env.sh
COPY start.sh /app/start.sh
COPY .env /app/.env
RUN chmod +x /app/env.sh /app/start.sh

ENTRYPOINT ["/app/start.sh"]

EXPOSE 80
