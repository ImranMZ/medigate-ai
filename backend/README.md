# Backend Module — FastAPI Server

This module runs on the laptop/server and provides REST API, WebSocket, and Telegram notifications.

## Components

- **main.py** — FastAPI application entry point
- **models/** — SQLAlchemy database models
- **api/** — REST API route handlers
- **services/** — Business logic (triage, queue, alerts)
- **notifications/** — Telegram bot integration

## Usage

```bash
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

## API Documentation

Once running, visit:
- `http://localhost:8000/docs` — Swagger UI
- `http://localhost:8000/redoc` — ReDoc
