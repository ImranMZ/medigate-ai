# MediGate AI — Smart Hospital Admission & Triage System

AI-powered hospital gate automation that detects patients, performs visual triage, routes to departments, and alerts staff — all on a budget-friendly Raspberry Pi with 100% free software.

## Overview

When a patient enters through the hospital gate, MediGate AI:

1. **Detects** the person via camera (YOLOv8 + OpenCV)
2. **Analyzes** posture, gait, and facial distress (MediaPipe)
3. **Classifies** urgency: 🔴 Critical / 🟡 Urgent / 🟢 Stable
4. **Routes** to the correct department (ER, Priority OPD, General OPD)
5. **Alerts** staff via Telegram in real-time
6. **Displays** directions, token number, and wait time on screen
7. **Logs** everything on a live web dashboard

## Architecture

```
Raspberry Pi 4 (Edge)                    Laptop (Server)
┌────────────────────┐                 ┌────────────────────┐
│ Camera Module      │   Wi-Fi / REST  │ FastAPI Backend    │
│ PIR Sensor (opt.)  │   + WebSocket   │ SQLite / PostgreSQL│
│ HDMI Display       │ ◄──────────────►│ Dashboard (Web UI) │
│ Speaker (TTS)      │                 │ Telegram Bot       │
│                    │                 │                    │
│ AI Pipeline:       │                 │                    │
│  - YOLOv8 (detect) │                 │                    │
│  - MediaPipe (pose)│                 │                    │
│  - Custom CNN      │                 │                    │
│    (triage)        │                 │                    │
└────────────────────┘                 └────────────────────┘
```

## Tech Stack — 100% Free

| Layer | Technology | Cost |
|-------|-----------|------|
| **Edge** | Raspberry Pi 4 (4GB) | ~$55 |
| **OS** | Raspberry Pi OS | Free |
| **Language** | Python 3.10+ | Free |
| **AI/ML** | OpenCV, PyTorch, YOLOv8, MediaPipe | Free |
| **Backend** | FastAPI, SQLAlchemy | Free |
| **Database** | SQLite / PostgreSQL | Free |
| **Frontend** | HTML5, Bootstrap 5, Chart.js | Free |
| **Notifications** | Telegram Bot API | Free |
| **TTS** | pyttsx3 / gTTS | Free |
| **Training** | Google Colab (free GPU) | Free |
| **Dev Tools** | VS Code, Git, GitHub, LabelImg | Free |
| **Total Software** | | **$0** |

## Project Structure

```
medigate-ai/
├── README.md                          # This file
├── SRS_Hospital_Triage_System.md      # Full SRS document
├── .gitignore
├── docs/
│   └── architecture.md                # Architecture details
├── edge/                              # Raspberry Pi code
│   ├── main.py                        # Edge entry point
│   ├── camera.py                      # Camera capture
│   ├── detection.py                   # Human detection (YOLOv8)
│   ├── triage.py                      # Triage classification
│   ├── pose_analysis.py               # Gait & posture (MediaPipe)
│   ├── face_analysis.py               # Facial distress detection
│   ├── display.py                     # Gate display controller
│   ├── notifier.py                    # Send results to backend
│   └── requirements.txt               # Python dependencies
├── backend/                           # Server code
│   ├── main.py                        # FastAPI app
│   ├── models/                        # Database models
│   ├── api/                           # API routes
│   ├── services/                      # Business logic
│   ├── notifications/                 # Telegram bot
│   └── requirements.txt
├── dashboard/                         # Frontend
│   ├── index.html                     # Main dashboard
│   ├── css/
│   ├── js/
│   └── assets/
├── ml/                                # ML training
│   ├── train_triage.py                # Triage model training
│   ├── dataset/                       # Training data
│   └── models/                        # Saved models
└── tests/                             # Tests
    ├── test_detection.py
    ├── test_triage.py
    └── test_api.py
```

## Quick Start

### Prerequisites
- Raspberry Pi 4 (4GB) with Raspberry Pi OS
- Camera module (Pi Camera V2 or USB webcam)
- Any laptop as server (Windows/Linux/macOS)
- Wi-Fi network

### Edge Setup (Raspberry Pi)
```bash
cd edge
pip install -r requirements.txt
python main.py --server http://<server-ip>:8000
```

### Backend Setup (Laptop)
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8000
```

### Dashboard
Open `http://<server-ip>:8000/dashboard` in any browser.

## Triage Classification

| Class | Color | Department | Response |
|-------|-------|-----------|----------|
| **Critical** | 🔴 Red | Emergency | Instant Telegram alert |
| **Urgent** | 🟡 Yellow | Priority OPD | Staff notification |
| **Stable** | 🟢 Green | General OPD | Self-guided routing |

## Documentation

- **[Full SRS Document](SRS_Hospital_Triage_System.md)** — Complete requirements specification (IEEE 830-1998)
- **[Architecture Details](docs/architecture.md)** — System design and data flow

## License

MIT License — Free for educational and research use.

---

**Final Year Project** | [Your University] | 2026
