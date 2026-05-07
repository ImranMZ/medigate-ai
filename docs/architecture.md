# MediGate AI — Architecture & Design Document

## System Architecture

### High-Level Overview

The system follows a **client-server architecture** with an edge computing node:

1. **Edge Node (Raspberry Pi 4):** Captures video, runs AI inference, displays results locally
2. **Backend Server (Laptop):** Receives triage data, manages database, serves dashboard
3. **Dashboard (Browser):** Real-time monitoring interface for hospital staff
4. **Telegram Bot:** Push notification channel for staff alerts

### Component Diagram

```
                    ┌──────────────────────────────────────────────┐
                    │              HOSPITAL GATE                    │
                    │                                              │
  Camera ──────►   │  ┌──────────────────────────────────────┐     │
                    │  │         AI INFERENCE PIPELINE        │     │
  PIR Sensor ──►   │  │                                      │     │
                    │  │  1. Frame Capture (OpenCV)           │     │
  Display  ◄────   │  │  2. Motion Detection                 │     │
                    │  │  3. Human Detection (YOLOv8-Nano)    │     │
  Speaker  ◄────   │  │  4. Pose Estimation (MediaPipe)       │     │
                    │  │  5. Face Analysis (MediaPipe)         │     │
                    │  │  6. Triage Classification (CNN)       │     │
                    │  │  7. Decision Engine                   │     │
                    │  └──────────────┬───────────────────────┘     │
                    │                 │                              │
                    └─────────────────┼──────────────────────────────┘
                                      │ HTTP POST / WebSocket
                                      ▼
                    ┌──────────────────────────────────────────────┐
                    │            BACKEND SERVER                     │
                    │                                              │
                    │  ┌────────────┐  ┌────────────────────┐      │
                    │  │ FastAPI    │  │ SQLite / PostgreSQL│      │
                    │  │ REST API   │  │ Database           │      │
                    │  └────────────┘  └────────────────────┘      │
                    │                                              │
                    │  ┌────────────┐  ┌────────────────────┐      │
                    │  │ WebSocket  │  │ Telegram Bot       │      │
                    │  │ Hub        │  │ (Notifications)    │      │
                    │  └────────────┘  └────────────────────┘      │
                    │                                              │
                    │  ┌────────────────────────────────────┐      │
                    │  │ Dashboard Frontend (HTML/CSS/JS)   │      │
                    │  └────────────────────────────────────┘      │
                    └──────────────────────────────────────────────┘
                                      │
                         ┌────────────┼────────────┐
                         ▼            ▼            ▼
                    ┌─────────┐ ┌─────────┐ ┌─────────┐
                    │ Nurse   │ │ Doctor  │ │ Admin   │
                    │ Phone   │ │ Phone   │ │ Browser │
                    │(Telegram)│ │(Telegram)│ │(Dashboard)│
                    └─────────┘ └─────────┘ └─────────┘
```

## AI Pipeline Details

### Stage 1: Motion Detection
- **Method:** Frame differencing (OpenCV) + optional PIR sensor
- **Purpose:** Avoid processing empty frames, save CPU
- **Output:** Boolean — motion detected or not

### Stage 2: Human Detection
- **Model:** YOLOv8-Nano (smallest variant)
- **Input:** 320x320 or 416x416 frame
- **Output:** Bounding box around detected person + confidence
- **Runtime:** OpenCV DNN (CPU-optimized)

### Stage 3: Pose Estimation
- **Model:** MediaPipe Pose
- **Input:** Cropped person image
- **Output:** 33 body landmarks (shoulders, hips, knees, ankles, etc.)
- **Derived Metrics:**
  - Gait symmetry score (left vs right step)
  - Posture angle (spine inclination)
  - Movement speed (landmark displacement between frames)
  - Limping detection (asymmetric weight distribution)

### Stage 4: Face Analysis
- **Model:** MediaPipe Face Mesh
- **Input:** Detected face region
- **Output:** 468 facial landmarks
- **Derived Metrics:**
  - Eye openness (distress indicator)
  - Mouth shape (pain grimace detection)
  - Skin color analysis (OpenCV HSV — pallor detection)

### Stage 5: Triage Classification
- **Model:** Custom lightweight CNN (PyTorch)
- **Input:** Composite feature vector from stages 3 + 4 + skin analysis
- **Output:** 3-class classification (Critical / Urgent / Stable) + confidence
- **Training:** Google Colab (free GPU), FER2013 + custom dataset

### Stage 6: Decision Engine
- **Logic:** Rule-based + ML ensemble
- **Actions:**
  - Assign triage class
  - Determine department route
  - Generate alert (if Critical/Urgent)
  - Assign token number
  - Estimate wait time

## Data Flow

```
Patient enters gate
    │
    ▼
Motion detected (PIR / frame diff)
    │
    ▼
Camera frame captured (OpenCV)
    │
    ▼
YOLOv8 detects person → bounding box
    │
    ▼
Patient region cropped
    │
    ├──► MediaPipe Pose → gait score, posture score
    ├──► MediaPipe Face → distress score, pallor flag
    └──► OpenCV HSV → skin color analysis
    │
    ▼
Feature vector assembled
    │
    ▼
Triage CNN classifies → Critical / Urgent / Stable
    │
    ▼
Decision Engine
    │
    ├──► Department assigned
    ├──► Token number generated
    ├──► Alert triggered (if needed)
    └──► Wait time estimated
    │
    ▼
Results sent to backend (HTTP POST)
    │
    ├──► Database record created
    ├──► WebSocket push to dashboard
    └──► Telegram notification sent
    │
    ▼
Gate display updated + voice announcement
```

## Database Design

### Patients Table
- `id` (UUID, PK)
- `token_number` (unique)
- `name` (optional)
- `age_range`, `gender`
- `triage_class` (critical/urgent/stable)
- `triage_confidence` (float)
- `triage_factors` (JSON)
- `department`
- `image_path`
- `gate_id`
- `created_at`
- `acknowledged` (boolean)

### Alerts Table
- `id` (UUID, PK)
- `patient_id` (FK)
- `alert_type` (critical/urgent/info)
- `message`
- `status` (active/acknowledged/escalated/resolved)
- `notified_channels` (JSON)
- `created_at`, `acknowledged_at`, `escalated_at`

### Queue Table
- `id` (UUID, PK)
- `patient_id` (FK)
- `department`
- `token_number`
- `status` (waiting/in_progress/completed/cancelled)
- `est_wait_min`
- `created_at`, `completed_at`

## API Design

### Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/patients` | Register new patient with triage data |
| GET | `/api/v1/patients` | List patients (paginated, filterable) |
| GET | `/api/v1/patients/{id}` | Get patient details |
| GET | `/api/v1/queue` | Queue status per department |
| POST | `/api/v1/alerts` | Create alert |
| GET | `/api/v1/alerts` | List active alerts |
| PATCH | `/api/v1/alerts/{id}/acknowledge` | Acknowledge alert |
| GET | `/api/v1/stats` | Dashboard statistics |
| POST | `/api/v1/auth/login` | Admin login |
| WS | `/ws/dashboard` | Real-time dashboard WebSocket |

### Sample Request (Edge → Server)

```json
POST /api/v1/patients
{
  "timestamp": "2026-05-07T19:32:15Z",
  "gate_id": "gate-01",
  "triage": {
    "classification": "critical",
    "confidence": 0.94,
    "factors": {
      "visible_injury_detected": true,
      "gait_anomaly_score": 0.85,
      "facial_distress": "pain",
      "posture_score": 0.15,
      "skin_color_flag": "pale"
    }
  },
  "patient_image": "<base64_encoded_jpeg>",
  "estimated_age_range": "40-50",
  "estimated_gender": "male"
}
```

## Performance Targets

| Metric | Target (RPi 4) | Target (Laptop) |
|--------|----------------|-----------------|
| End-to-end latency | ≤ 5 seconds | ≤ 3 seconds |
| Frame processing | ≥ 8 FPS | ≥ 15 FPS |
| Dashboard update | ≤ 1 second | ≤ 1 second |
| Alert delivery | ≤ 2 seconds | ≤ 2 seconds |
| Throughput | 30 patients/hr | 50 patients/hr |

## Security Considerations

- JWT-based API authentication
- Password hashing via Passlib (bcrypt)
- No real patient data in demo (synthetic only)
- Local network communication (no external exposure)
- Patient images stored locally, not in database (file path only)

## Deployment

### Edge (Raspberry Pi)
```bash
# Install dependencies
sudo apt update
sudo apt install -y python3-pip python3-opencv libcamera-dev

# Python packages
pip install -r edge/requirements.txt

# Run
python edge/main.py --server http://192.168.1.100:8000
```

### Backend (Laptop)
```bash
# Python packages
pip install -r backend/requirements.txt

# Run
uvicorn backend.main:app --host 0.0.0.0 --port 8000
```

### Telegram Bot Setup
1. Message @BotFather on Telegram
2. Create new bot with `/newbot`
3. Copy the API token
4. Set environment variable: `TELEGRAM_BOT_TOKEN=your_token_here`
5. Run the bot service alongside the backend
