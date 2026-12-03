#!/bin/bash
# Starts the backend and frontend containers (the database container univer-db is started first, see README)

echo "=== Backend container ==="
sudo docker run -d --name univer-backend --network univer-net \
  -v "$PWD/backend:/app" -w /app \
  -e DB_HOST=univer-db -e DB_PORT=5432 -e DB_NAME=univer_db \
  -e DB_USER=univer -e DB_PASSWORD=univer_pass \
  -e JWT_SECRET=change_this_secret \
  -e ADMIN_USERNAME=admin -e ADMIN_PASSWORD=Admin2026 \
  node:22 sh -c "npm install && node src/seed/createAdmin.js && node src/server.js"

echo "=== Building the frontend (React -> dist) ==="
sudo docker run --rm -v "$PWD/frontend:/app" -w /app -e VITE_API_URL=/api \
  node:22 sh -c "npm install && npm run build"

echo "=== Frontend container ==="
sudo docker run -d --name univer-frontend --network univer-net -p 8080:80 \
  -v "$PWD/frontend/dist:/usr/share/nginx/html" \
  -v "$PWD/frontend/nginx.conf:/etc/nginx/conf.d/default.conf" \
  nginx

echo "=== Waiting for the backend ==="
sleep 20
sudo docker logs univer-backend | tail -n 3

echo "=== Containers ==="
sudo docker ps

echo "=== Test ==="
curl http://localhost:8080/api/departments
echo
