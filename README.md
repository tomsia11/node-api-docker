# Node.js REST API

[![Lint and test](https://github.com/tomsia11/node-api-docker/actions/workflows/CI.yml/badge.svg)](https://github.com/tomsia11/node-api-docker/actions/workflows/CI.yml)

A simple REST API built with **Express**, tested with **Jest + Supertest**, packaged with Docker and delivered through a **GitHub Actions** CI/CD pipeline.

## Pipeline

```mermaid
flowchart LR
    A[Push / PR] --> B[Lint<br/>ESLint]
    B --> C[Test<br/>Jest + Supertest]
    C --> D[Build<br/>Docker multi-stage]
    D --> E[Push<br/>GHCR]
```

Pull requests run lint, tests and a Docker build (without pushing). Pushes to `main` and version tags (`v*`) also publish the image to GitHub Container Registry.

## Tech stack

Node.js 22, Express, Jest, Supertest, ESLint, Docker, Docker Compose, GitHub Actions

## Project structure

```
.
├── src/
│   ├── app.js          # Express app and routes
│   └── server.js       # Entry point (app.listen)
├── tests/              # Jest tests
├── .github/workflows/  # CI/CD pipeline
├── Dockerfile
├── docker-compose.yml
└── eslint.config.mjs
```

## API endpoints

| Method | Endpoint         | Description       |
| ------ | ---------------- | ----------------- |
| GET    | `/health`        | Health check      |
| GET    | `/api/users`     | Get all users     |
| GET    | `/api/users/:id` | Get user by ID    |
| POST   | `/api/users`     | Create a new user |
| PUT    | `/api/users/:id` | Update a user     |
| DELETE | `/api/users/:id` | Delete a user     |

## Getting started

Run locally:

```bash
npm install
npm start          # http://localhost:3000
```

Lint and test:

```bash
npm run lint
npm test
```

Run with Docker:

```bash
docker compose up --build -d
docker compose logs -f app
docker compose down
```

Run the published image:

```bash
docker run -p 3000:3000 ghcr.io/tomsia11/node-api-docker:latest
```

## Docker features

- Multi-stage build, production dependencies only
- Alpine-based image, runs as non-root user
- `HEALTHCHECK` on `/health`
- `restart: unless-stopped` in Compose

## Versioning

Releases are tagged with semantic versions:

```bash
git tag v1.0.0
git push origin v1.0.0
```

The pipeline publishes the image as `1.0.0`, `1.0`, `sha-<commit>` and `latest`.

## Notes

User data is stored in memory and resets when the app restarts. Educational project.
