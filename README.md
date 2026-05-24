# Construction Work Journal

A web application for managing construction work logs on building sites. The system allows foremen to track daily work completed on construction projects.

## Technology Stack

### Frontend
- **React 18** with **TypeScript**
- **Vite** for fast development and building
- **Material-UI (MUI)** for UI components
- **React Hook Form** for form handling
- **Axios** for HTTP requests
- **React Router** for navigation

### Backend
- **Node.js** with **Express.js**
- **TypeScript** for type safety
- **PostgreSQL** database
- **TypeORM** for database operations
- **CORS** for cross-origin requests

### Database
- **PostgreSQL 15** (running in Docker)

## Features

### Required Features
- ✅ List of work log entries with date, work type, volume, unit, and worker name
- ✅ Filter and sort entries by date
- ✅ Add new work log entries with validation
- ✅ Delete existing work log entries

### Optional Features
- ✅ Edit existing work log entries
- ✅ Work type reference catalog (predefined work categories)

## Project Structure

```
construction-work-journal/
├── frontend/          # React + TypeScript frontend
├── backend/           # Node.js + Express backend
├── docker-compose.yml # Docker Compose configuration
└── README.md          # This file
```

## Quick Start

### Option 1: Docker Compose (Recommended)

```bash
# Clone and run the entire application
docker-compose up --build
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- PostgreSQL: localhost:5432

### Option 2: Manual Setup

#### 1. Database Setup
```bash
# Start PostgreSQL database
docker run --name construction-db -e POSTGRES_DB=construction_journal -e POSTGRES_USER=admin -e POSTGRES_PASSWORD=password -p 5432:5432 -d postgres:15
```

#### 2. Backend Setup
```bash
cd backend
npm install
npm run build
npm start
```

#### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## API Endpoints

### Work Logs
- `GET /api/work-logs` - Get all work logs (with optional date filtering)
- `GET /api/work-logs/:id` - Get specific work log
- `POST /api/work-logs` - Create new work log
- `PUT /api/work-logs/:id` - Update work log
- `DELETE /api/work-logs/:id` - Delete work log

### Work Types
- `GET /api/work-types` - Get all work types
- `POST /api/work-types` - Create new work type

## Database Schema

```sql
CREATE TABLE work_logs (
    id SERIAL PRIMARY KEY,
    work_date DATE NOT NULL,
    work_type VARCHAR(100) NOT NULL,
    volume DECIMAL(10, 2) NOT NULL,
    unit VARCHAR(20) NOT NULL,
    worker_name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE work_types (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    default_unit VARCHAR(20)
);
```

## Development

### Backend Commands
```bash
cd backend
npm run dev      # Start development server with hot reload
npm run build    # Build TypeScript to JavaScript
npm start        # Start production server
npm test         # Run tests
```

### Frontend Commands
```bash
cd frontend
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## Testing

The application includes:
- Unit tests for backend services
- Integration tests for API endpoints
- Component tests for frontend

## License

MIT