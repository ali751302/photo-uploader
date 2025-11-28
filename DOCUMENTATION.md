# RapidPhotoUpload - Project Documentation

## Table of Contents

1. [Project Overview](#project-overview)
2. [Architecture](#architecture)
3. [Technology Stack](#technology-stack)
4. [System Requirements](#system-requirements)
5. [Installation & Setup](#installation--setup)
6. [Backend Architecture](#backend-architecture)
7. [Frontend Architecture](#frontend-architecture)
8. [API Documentation](#api-documentation)
9. [Database Schema](#database-schema)
10. [Features](#features)
11. [Development Guide](#development-guide)
12. [Deployment](#deployment)
13. [Troubleshooting](#troubleshooting)

---

## Project Overview

**RapidPhotoUpload** is a modern, full-stack web application designed for efficient photo upload and management. The system provides a seamless experience for uploading photos directly to MinIO (S3-compatible object storage) using presigned URLs, with real-time progress tracking, status updates, and a comprehensive timeline of events.

### Key Capabilities

- **Direct Upload**: Photos are uploaded directly from the browser to MinIO using presigned URLs, reducing server load
- **Real-time Progress**: Live upload progress tracking with visual feedback
- **Status Management**: Comprehensive status tracking (PENDING, UPLOADING, PROCESSING, COMPLETE, FAILED)
- **Event Timeline**: Complete audit trail of all photo-related events
- **Multi-select & Delete**: Bulk operations for photo management
- **Auto-refresh**: Automatic status updates without manual page refresh
- **Responsive UI**: Modern, attractive interface built with React and Tailwind CSS

---

## Architecture

The application follows a **Domain-Driven Design (DDD)** approach with **CQRS (Command Query Responsibility Segregation)** pattern, ensuring clean separation of concerns and maintainability.

### High-Level Architecture

```
┌─────────────────┐
│   React Frontend │
│   (Port 5173)    │
└────────┬────────┘
         │ HTTP/REST
         │
┌────────▼────────┐
│  Spring Boot    │
│  Backend API    │
│  (Port 8082)    │
└────────┬────────┘
         │
    ┌────┴────┐
    │         │
┌───▼───┐ ┌──▼────┐
│PostgreSQL│ │ MinIO  │
│ (Port    │ │ (Port   │
│  5432)   │ │ 9000)   │
└─────────┘ └────────┘
```

### Architecture Layers

#### Backend (Spring Boot)
- **Domain Layer**: Core business logic and entities
- **Application Layer**: Commands, queries, and handlers
- **Infrastructure Layer**: Database, MinIO, API controllers

#### Frontend (React)
- **Pages**: Main application views
- **Components**: Reusable UI components
- **API Layer**: HTTP client and API functions

---

## Technology Stack

### Backend

- **Framework**: Spring Boot 3.2.5
- **Language**: Java 21
- **Build Tool**: Maven
- **Database**: PostgreSQL 15
- **Object Storage**: MinIO (S3-compatible)
- **ORM**: Spring Data JPA / Hibernate
- **Architecture**: DDD + CQRS

### Frontend

- **Framework**: React 18.2.0
- **Language**: TypeScript 5.3.3
- **Build Tool**: Vite 5.1.4
- **Styling**: Tailwind CSS 3.4.3
- **HTTP Client**: Axios 1.6.7
- **Routing**: React Router DOM 6.23.0

### Infrastructure

- **Containerization**: Docker & Docker Compose
- **Database**: PostgreSQL 15 Alpine
- **Object Storage**: MinIO

---

## System Requirements

### Prerequisites

- **Java**: JDK 21 or higher
- **Node.js**: v18 or higher
- **Maven**: 3.8+ (or use Maven Wrapper)
- **Docker**: Latest version with Docker Compose
- **Operating System**: macOS, Linux, or Windows (with WSL2)

### Port Requirements

- **8082**: Spring Boot Backend
- **5173**: React Frontend (Vite Dev Server)
- **5432**: PostgreSQL
- **9000**: MinIO API
- **9001**: MinIO Console

---

## Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd photo-uploader
```

### 2. Start Infrastructure Services

Start PostgreSQL and MinIO using Docker Compose:

```bash
docker-compose up -d
```

This will start:
- PostgreSQL on port 5432
- MinIO on ports 9000 (API) and 9001 (Console)

### 3. Configure Backend

The backend configuration is in `backend/src/main/resources/application.yml`:

```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/rapidphotoupload
    username: rapid
    password: rapid
  
  jpa:
    hibernate:
      ddl-auto: update
    show-sql: false

minio:
  url: http://localhost:9000
  access-key: minioadmin
  secret-key: minioadmin
  bucket: photos

server:
  port: 8082

cors:
  allowed-origins:
    - http://localhost:5173
```

### 4. Start Backend

```bash
cd backend
export JAVA_HOME=$(/usr/libexec/java_home -v 21)  # macOS
# or set JAVA_HOME to your JDK 21 installation

mvn spring-boot:run
```

The backend will start on `http://localhost:8082`

### 5. Start Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend will start on `http://localhost:5173`

### 6. Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8082/api
- **MinIO Console**: http://localhost:9001 (minioadmin/minioadmin)

---

## Backend Architecture

### Domain Layer

The domain layer contains the core business logic and entities.

#### Photo Aggregate

**Photo.java**: Main aggregate root representing a photo
- **Status**: PENDING → UPLOADING → PROCESSING → COMPLETE (or FAILED)
- **Methods**: 
  - `markUploading()`, `markUploaded()`, `markProcessing()`, `markComplete()`, `markFailed()`
  - `updateUploadProgress(int progress)`

**PhotoStatus.java**: Enum defining photo statuses
- PENDING, UPLOADING, PROCESSING, COMPLETE, FAILED

**Value Objects**:
- `ObjectKey`: Represents the MinIO object key
- `FileMetadata`: Contains file name and size

#### PhotoEvent Aggregate

**PhotoEvent.java**: Represents events in the photo lifecycle
- **EventType**: CREATED, UPLOAD_STARTED, UPLOAD_PROGRESS, UPLOADED, PROCESSING_STARTED, PROCESSING_COMPLETED, DELETED, ERROR

### Application Layer

#### Commands

Commands represent write operations:

- **CreatePhotoCommand**: Initialize a new photo upload
- **UpdateUploadProgressCommand**: Update upload progress percentage
- **MarkUploadedCommand**: Mark photo as uploaded
- **StartProcessingCommand**: Start processing a photo
- **MarkProcessingCompleteCommand**: Mark processing as complete
- **DeletePhotoCommand**: Delete a photo

#### Queries

Queries represent read operations:

- **GetPhotoQuery**: Get a single photo by ID
- **ListPhotosQuery**: List photos with pagination
- **ListEventsQuery**: List events with optional photo filter and pagination

### Infrastructure Layer

#### Controllers

- **PhotoController**: Handles photo-related endpoints
- **PhotoEventController**: Handles event-related endpoints

#### Repositories

- **PhotoRepositoryAdapter**: Implements domain PhotoRepository using JPA
- **PhotoEventRepositoryAdapter**: Implements domain PhotoEventRepository using JPA

#### Services

- **MinioPresignedUrlService**: Generates presigned URLs for MinIO operations
- **PhotoProcessingService**: Simulates async photo processing

---

## Frontend Architecture

### Pages

1. **UploadPage**: Photo upload interface with drag-and-drop
2. **GalleryPage**: Photo gallery with multi-select and delete
3. **QueuePage**: View pending and processing photos
4. **TimelinePage**: Event timeline with filtering

### Components

1. **PhotoCard**: Displays individual photo with status badge
2. **UploadCard**: Shows upload progress for individual files
3. **ProgressBar**: Reusable progress bar component
4. **Timeline**: Visual timeline of events
5. **Navigation**: Main navigation bar
6. **ConfirmDialog**: Custom confirmation modal

### API Layer

- **api.ts**: Axios client configuration
- **photoApi.ts**: Photo-related API calls
- **eventApi.ts**: Event-related API calls

### State Management

- React hooks (`useState`, `useEffect`, `useCallback`)
- Local component state
- No external state management library

---

## API Documentation

### Base URL

```
http://localhost:8082/api
```

### Photo Endpoints

#### Initialize Upload

```http
POST /photos/init-upload
Content-Type: application/json

{
  "fileName": "photo.jpg",
  "size": 1024000
}
```

**Response**:
```json
{
  "photoId": "uuid",
  "presignedUrl": "https://minio-url/..."
}
```

#### Update Upload Progress

```http
POST /photos/{photoId}/progress?progress=50
```

#### Complete Upload

```http
POST /photos/{photoId}/complete-upload
```

#### List Photos

```http
GET /photos?page=0&size=10
```

**Response**:
```json
[
  {
    "photoId": "uuid",
    "fileName": "photo.jpg",
    "size": 1024000,
    "status": "COMPLETE",
    "uploadProgress": 100,
    "viewUrl": "https://presigned-url...",
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-01T00:00:00Z"
  }
]
```

#### Get Photo

```http
GET /photos/{photoId}
```

#### Delete Photo

```http
DELETE /photos/{photoId}
```

#### Bulk Delete Photos

```http
DELETE /photos
Content-Type: application/json

["uuid1", "uuid2", "uuid3"]
```

### Event Endpoints

#### List Events

```http
GET /events?photoId={photoId}&page=0&size=10
```

**Response**:
```json
[
  {
    "eventId": "uuid",
    "photoId": "uuid",
    "eventType": "UPLOADED",
    "message": "Upload complete",
    "occurredAt": "2024-01-01T00:00:00Z"
  }
]
```

---

## Database Schema

### Photos Table

```sql
CREATE TABLE photos (
    photo_id UUID PRIMARY KEY,
    file_name VARCHAR(255) NOT NULL,
    object_key VARCHAR(255) NOT NULL UNIQUE,
    size_bytes BIGINT NOT NULL,
    status VARCHAR(50) NOT NULL,
    upload_progress INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL
);
```

### Photo Events Table

```sql
CREATE TABLE photo_events (
    event_id UUID PRIMARY KEY,
    photo_id UUID NOT NULL,
    event_type VARCHAR(50) NOT NULL,
    message VARCHAR(512),
    occurred_at TIMESTAMP NOT NULL,
    CONSTRAINT photo_events_event_type_check 
        CHECK (event_type IN (
            'CREATED', 'UPLOAD_STARTED', 'UPLOAD_PROGRESS', 
            'UPLOADED', 'PROCESSING_STARTED', 'PROCESSING_COMPLETED', 
            'DELETED', 'ERROR'
        ))
);
```

---

## Features

### Upload Features

- ✅ **Multiple File Upload**: Select and upload multiple photos simultaneously
- ✅ **Direct Upload**: Photos upload directly to MinIO using presigned URLs
- ✅ **Progress Tracking**: Real-time upload progress with percentage
- ✅ **Auto-remove**: Completed uploads automatically removed from queue after 2 seconds
- ✅ **Error Handling**: Graceful error handling with user feedback

### Gallery Features

- ✅ **Photo Grid**: Responsive grid layout (1-4 columns based on screen size)
- ✅ **Status Badges**: Visual status indicators (PENDING, UPLOADING, PROCESSING, COMPLETE, FAILED)
- ✅ **Image Display**: Presigned URLs for secure image viewing
- ✅ **Multi-select**: Select multiple photos with attractive checkboxes
- ✅ **Bulk Delete**: Delete multiple photos at once with confirmation
- ✅ **Auto-refresh**: Status updates automatically every 3 seconds
- ✅ **Infinite Scroll**: Lazy loading - loads 10 photos at a time
- ✅ **New Photos**: Newly uploaded photos appear at the top automatically

### Queue Features

- ✅ **Status Filtering**: View only PENDING, UPLOADING, or PROCESSING photos
- ✅ **Auto-refresh**: Updates every 4 seconds
- ✅ **Progress Display**: Visual progress bars for each photo

### Timeline Features

- ✅ **Event History**: Complete timeline of all photo events
- ✅ **Photo Filtering**: Filter events by specific photo ID
- ✅ **Infinite Scroll**: Lazy loading - loads 10 events at a time
- ✅ **Visual Timeline**: Color-coded events with icons
- ✅ **Deletion Events**: Track when photos are deleted

### UI/UX Features

- ✅ **Modern Design**: Glass-morphism effects with gradients
- ✅ **Responsive**: Works on desktop, tablet, and mobile
- ✅ **Smooth Animations**: Transitions and hover effects
- ✅ **Dark Theme**: Beautiful dark color scheme
- ✅ **Custom Modals**: Attractive confirmation dialogs
- ✅ **Loading States**: Visual feedback during operations

---

## Development Guide

### Backend Development

#### Project Structure

```
backend/
├── src/main/java/com/rapidphotoupload/
│   ├── domain/              # Domain layer
│   │   ├── photo/          # Photo aggregate
│   │   └── events/         # PhotoEvent aggregate
│   ├── application/        # Application layer
│   │   ├── commands/       # Command objects and handlers
│   │   ├── queries/        # Query objects and handlers
│   │   └── services/       # Application services
│   └── infrastructure/     # Infrastructure layer
│       ├── api/            # REST controllers and DTOs
│       ├── config/         # Configuration classes
│       ├── entity/         # JPA entities
│       ├── minio/          # MinIO integration
│       ├── processing/     # Async processing
│       └── repository/     # Repository adapters
└── src/main/resources/
    └── application.yml     # Configuration
```

#### Adding a New Command

1. Create command record in `application/commands/`
2. Create command handler in `application/commands/handlers/`
3. Add endpoint in controller if needed
4. Update domain logic if required

#### Adding a New Query

1. Create query record in `application/queries/`
2. Create query handler in `application/queries/handlers/`
3. Add endpoint in controller
4. Update repository if needed

### Frontend Development

#### Project Structure

```
frontend/
├── src/
│   ├── api/               # API client and functions
│   ├── components/        # Reusable components
│   ├── pages/             # Page components
│   ├── styles/            # Global styles
│   ├── App.tsx            # Main app component
│   └── main.tsx           # Entry point
├── package.json
├── vite.config.ts
└── tailwind.config.js
```

#### Adding a New Page

1. Create component in `src/pages/`
2. Add route in `App.tsx`
3. Add navigation link in `Navigation.tsx` if needed

#### Adding a New Component

1. Create component in `src/components/`
2. Export from component file
3. Import and use in pages/components

### Code Style

- **Backend**: Follow Java naming conventions, use records for DTOs
- **Frontend**: Use TypeScript, functional components with hooks
- **Formatting**: Use consistent indentation (2 spaces for frontend, 4 for backend)

---

## Deployment

### Production Build

#### Backend

```bash
cd backend
mvn clean package
java -jar target/backend-0.0.1-SNAPSHOT.jar
```

#### Frontend

```bash
cd frontend
npm run build
# Output in dist/ directory
```

### Environment Variables

#### Backend

Set these environment variables or update `application.yml`:

```bash
SPRING_DATASOURCE_URL=jdbc:postgresql://host:5432/dbname
SPRING_DATASOURCE_USERNAME=username
SPRING_DATASOURCE_PASSWORD=password
MINIO_URL=http://minio-host:9000
MINIO_ACCESS_KEY=accesskey
MINIO_SECRET_KEY=secretkey
MINIO_BUCKET=photos
SERVER_PORT=8082
```

#### Frontend

Update `vite.config.ts` proxy target for production API URL.

### Docker Deployment

Create `Dockerfile` for backend and frontend, then use Docker Compose for orchestration.

---

## Troubleshooting

### Common Issues

#### Backend won't start

- **Port already in use**: Change port in `application.yml` or kill process using port 8082
- **Java version**: Ensure Java 21 is installed and JAVA_HOME is set
- **Database connection**: Verify PostgreSQL is running and credentials are correct

#### Frontend won't start

- **Port conflict**: Change port in `vite.config.ts`
- **Node modules**: Run `npm install` again
- **Proxy error**: Ensure backend is running on port 8082

#### Photos not uploading

- **MinIO connection**: Verify MinIO is running and accessible
- **CORS issues**: Check CORS configuration in backend
- **Presigned URL expiry**: URLs expire after 15 minutes

#### Status not updating

- **Auto-refresh**: Check browser console for errors
- **Backend running**: Verify backend is running and accessible
- **Network issues**: Check network connectivity

#### Database constraint errors

- **Event type constraint**: If adding new event types, update database constraint:
  ```sql
  ALTER TABLE photo_events DROP CONSTRAINT photo_events_event_type_check;
  ALTER TABLE photo_events ADD CONSTRAINT photo_events_event_type_check 
    CHECK (event_type IN ('CREATED', 'UPLOAD_STARTED', ...));
  ```

### Debugging

#### Backend Logs

Check logs in console or log file. Enable SQL logging in `application.yml`:

```yaml
spring:
  jpa:
    show-sql: true
    properties:
      hibernate:
        format_sql: true
```

#### Frontend Debugging

- Use browser DevTools
- Check Network tab for API calls
- Check Console for errors
- Use React DevTools extension

---

## Future Enhancements

### Potential Features

- [ ] User authentication and authorization
- [ ] Photo albums and collections
- [ ] Photo editing capabilities
- [ ] Advanced search and filtering
- [ ] Photo metadata extraction
- [ ] Thumbnail generation
- [ ] Image compression
- [ ] Batch operations
- [ ] Export functionality
- [ ] WebSocket for real-time updates
- [ ] Mobile app support
- [ ] Cloud storage integration (AWS S3, Google Cloud Storage)

### Performance Improvements

- [ ] Implement caching layer (Redis)
- [ ] Add CDN for image delivery
- [ ] Optimize database queries
- [ ] Implement image optimization
- [ ] Add pagination improvements

---

## License

[Specify your license here]

---

## Contact & Support

For issues, questions, or contributions, please contact the development team or open an issue in the repository.

---

**Document Version**: 1.0  
**Last Updated**: November 2024  
**Project**: RapidPhotoUpload

