# TaskHub Backend API

TaskHub is a REST API built with Node.js, Express.js and PostgreSQL.

## Technologies
- Node.js
- Express.js
- PostgreSQL
- Docker

## Features
- API and database health check
- Create tasks
- Get all tasks
- Update tasks
- Delete tasks

## Local Setup

1. Clone repository:
   `git clone https://github.com/sajawal-786/taskhub-backend.git`

2. Install dependencies:
   `npm install`

3. Create environment file:
   `cp .env.example .env`

4. Configure database credentials in `.env`.

5. Start server:
   `npm start`

## Environment Variables

- PORT
- DB_HOST
- DB_PORT
- DB_USER
- DB_PASSWORD
- DB_NAME
- FRONTEND_URL

Never commit `.env` or database passwords.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/health | Health check |
| GET | /api/tasks | Get all tasks |
| POST | /api/tasks | Create task |
| PATCH | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |

## Azure Deployment

The API runs on Azure Virtual Machine Scale Sets behind an Azure Load Balancer. PostgreSQL runs on a separate private Azure VM.

## Run with Docker Compose

Start the API and PostgreSQL database:

```bash
docker compose up --build -d
```

Check running services:

```bash
docker compose ps
```

View API logs:

```bash
docker compose logs -f api
```

Stop services:

```bash
docker compose down
```

PostgreSQL data is stored in a named Docker volume and survives container recreation.
The database initialization script creates the tasks table for a fresh database volume.

## Automated Tests

Run task validation tests:

```bash
npm test
```

Check JavaScript syntax:

```bash
npm run check
```

The tests use Node.js's built-in test runner and do not require a separate testing framework.

## CORS Configuration

Set `FRONTEND_URLS` to a comma-separated list of trusted frontend origins.
For example:

```env
FRONTEND_URLS=https://your-frontend.example,http://localhost:5173
```

The older `FRONTEND_URL` variable is also supported.
