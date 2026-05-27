# FastAPI Fullstack Student Management

A simple fullstack student management application using FastAPI for the backend and Vite + React for the frontend.

## Project structure

- `app/` - FastAPI backend
- `frontend/` - React + Vite frontend
- `docker-compose.yml` - optional container orchestration setup
- `requirements.txt` - Python dependencies

## Prerequisites

- Python 3.11+ or compatible Python version
- Node.js 18+ and npm
- MySQL server if not using Docker
- Docker and Docker Compose if running with containers

## Setup

1. Create a Python virtual environment:

   ```bash
   python -m venv venv
   source venv/bin/activate
   pip install -r requirements.txt
   ```

2. Install frontend dependencies:

   ```bash
   cd frontend
   npm install
   cd ..
   ```

3. Create a `.env` file in the project root with any required environment variables.
   Typical values include database settings, JWT secret, and other secrets.

## Running the app

### Backend only

```bash
source venv/bin/activate
uvicorn app.main:app --reload
```

### Frontend only

```bash
cd frontend
npm run dev
```

### Docker

If you want to run the app with Docker Compose:

```bash
docker compose up --build
```

## Notes

- The backend is built with FastAPI and SQLAlchemy.
- The frontend uses React with Vite.
- The repo already includes a `docker-compose.yml` file for container-based execution.

## License

This repository does not specify a license. Add one if needed.
