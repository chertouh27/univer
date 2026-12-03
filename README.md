# University Announcements – Cloud Computing Project

React (Vite) frontend, Node.js/Express backend, PostgreSQL database.

## 1. Docker deployment inside the Ubuntu VM

Install the tools:

```bash
sudo apt update
sudo apt install docker.io git -y
sudo docker --version
sudo docker info
```

Get the code:

```bash
git clone https://github.com/chertouh27/univer.git
cd univer
```

### Network
```bash
sudo docker network create univer-net
```

### Database container (named volume = persistent data)
```bash
sudo docker run -d --name univer-db --network univer-net \
  -e POSTGRES_DB=univer_db -e POSTGRES_USER=univer -e POSTGRES_PASSWORD=univer_pass \
  -v univer-pgdata:/var/lib/postgresql/data \
  -v "$PWD/backend/database:/docker-entrypoint-initdb.d" \
  postgres:16
```
`schema.sql` and `seed.sql` are executed automatically the first time the volume is empty.

### Backend container
```bash
sudo docker run -d --name univer-backend --network univer-net \
  -v "$PWD/backend:/app" -w /app \
  -e DB_HOST=univer-db -e DB_PORT=5432 -e DB_NAME=univer_db \
  -e DB_USER=univer -e DB_PASSWORD=univer_pass \
  -e JWT_SECRET=change_this_secret \
  -e ADMIN_USERNAME=admin -e ADMIN_PASSWORD=Admin2026 \
  node:22 sh -c "npm install && node src/seed/createAdmin.js && node src/server.js"
```

### Frontend container
Build the React files once, then serve them with Nginx:
```bash
sudo docker run --rm -v "$PWD/frontend:/app" -w /app -e VITE_API_URL=/api \
  node:22 sh -c "npm install && npm run build"

sudo docker run -d --name univer-frontend --network univer-net -p 8080:80 \
  -v "$PWD/frontend/dist:/usr/share/nginx/html" \
  -v "$PWD/frontend/nginx.conf:/etc/nginx/conf.d/default.conf" \
  nginx
```

Open `http://<VM_IP>:8080` from the physical host.

| Container        | Image       | Role                                  | Published port |
|------------------|-------------|---------------------------------------|----------------|
| univer-frontend  | nginx       | serves React, forwards `/api`         | 8080 -> 80     |
| univer-backend   | node:22     | Express API                           | none           |
| univer-db        | postgres:16 | database, volume `univer-pgdata`      | none           |

### Check
```bash
sudo docker ps
sudo docker logs univer-backend
sudo docker exec -it univer-db psql -U univer -d univer_db -c "SELECT id, title FROM announcements;"
```

### Persistence test
```bash
sudo docker stop univer-db
sudo docker rm univer-db
# run the same "Database container" command again (same volume univer-pgdata)
sudo docker exec -it univer-db psql -U univer -d univer_db -c "SELECT id, title FROM announcements;"
```
If the backend lost its connection, restart it: `sudo docker restart univer-backend`.

## 2. Render deployment

1. **PostgreSQL**: New > Postgres (Free). Run `schema.sql` and `seed.sql` once with pgAdmin using the External Database URL.
2. **Backend**: Web Service, root directory `backend`, build `npm install`, start `npm start`.
   Env: `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` (internal connection info), `JWT_SECRET`, `FRONTEND_URL`.
3. **Frontend**: Static Site, root directory `frontend`, build `npm install && npm run build`, publish `dist`.
   Env: `VITE_API_URL=https://<backend>.onrender.com/api`. Rewrite rule `/*` -> `/index.html`.
