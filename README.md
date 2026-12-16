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
