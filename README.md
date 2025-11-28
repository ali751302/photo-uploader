# RapidPhotoUpload

RapidPhotoUpload is a demo-grade photo uploader that showcases a CQRS + DDD Spring Boot backend, a MinIO-powered upload flow, and a Vite + React frontend.

## Prerequisites

- Java 17+
- Maven 3.9+
- Node.js 20+ and npm
- Docker (for PostgreSQL + MinIO via `docker-compose`)

## Backend

```bash
cd backend
mvn spring-boot:run
```

Configuration lives in `backend/src/main/resources/application.yml`. Key values:

- PostgreSQL at `localhost:5432` (`rapid/rapid`)
- MinIO at `localhost:9000` (`minioadmin/minioadmin`)

### Docker Services

```bash
docker-compose up -d postgres minio
```

This boots the supporting PostgreSQL and MinIO containers with persistent named volumes.

## Frontend

```bash
cd frontend
npm install
npm run dev
```

Vite proxies `/api` calls to `http://localhost:8080`, so run the backend first. The UI includes:

- Upload workflow with presigned URLs
- Gallery grid synced from the backend
- Queue view that tracks pending/processing photos
- Event timeline with optional filtering by `photoId`

## Testing & Verification

- Backend: `mvn test` (no sample tests yet, but structure is ready for unit/service tests).
- Frontend: `npm run build` ensures the React app compiles.

## Project Structure

- `backend/` – Spring Boot 3 project following domain/application/infrastructure layering with MinIO integration and async processing.
- `frontend/` – Vite + React + TypeScript + Tailwind SPA.
- `docker-compose.yml` – PostgreSQL and MinIO services for local development.

