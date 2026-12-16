# Node.js REST API

A simple REST API built with **Node.js** and **Express.js**, containerized using Docker and Docker Compose.

## Technologies

- Node.js 22
- Express.js
- Docker
- Docker Compose

## Project Structure

```text
.
├── app.js
├── package.json
├── package-lock.json
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
├── .gitignore
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/users` | Get all users |
| GET | `/api/users/:id` | Get user by ID |
| POST | `/api/users` | Create a new user |
| PUT | `/api/users/:id` | Update a user |
| DELETE | `/api/users/:id` | Delete a user |

## Run with Docker

Build and start the application:

```bash
docker compose up --build -d
```

Stop the application:

```bash
docker compose down
```

Check container status:

```bash
docker ps
```

View application logs:

```bash
docker compose logs -f app
```

## Run Locally

Install dependencies:

```bash
npm install
```

Start the server:

```bash
npm start
```

API available at:

```text
http://localhost:3000
```

## Docker Features

- Multi-stage Docker build
- Alpine-based Node.js image
- Non-root container user
- Docker HEALTHCHECK
- Automatic container restart (`unless-stopped`)
- Separate `.dockerignore` and `.gitignore` files

## Notes

User data is stored in memory and resets when the application restarts.

## License

Educational project.