# Software Requirements Specification (SRS)

## AI-Powered Smart Hospital Admission & Triage System

**Document Version:** 2.0 (Budget-Friendly Edition)
**Date:** May 7, 2026
**Prepared for:** Final Year Project
**Status:** Draft

---

## Table of Contents

1. Introduction
2. Overall Description
3. System Architecture
4. Functional Requirements
5. Non-Functional Requirements
6. Hardware Requirements
7. Software Requirements
8. Interface Requirements
9. Data Requirements
10. Constraints & Assumptions
11. Acceptance Criteria
12. Future Scope
13. Appendices

---

## 1. Introduction

### 1.1 Purpose

This SRS document describes the functional and non-functional requirements for the **AI-Powered Smart Hospital Admission & Triage System** — an intelligent system that automates the patient admission process from the moment a patient enters the hospital gate. The system uses computer vision, artificial intelligence, and IoT hardware to detect, assess, triage, guide, and register patients with minimal human intervention.

This version is optimized for **zero-cost software and budget-friendly hardware**, making it accessible for university final-year projects with limited funding.

### 1.2 Scope

The system provides:

- **Patient Detection:** Camera and sensors at the entrance detect incoming patients in real-time
- **AI-Based Triage:** Computer vision analyzes visual cues (posture, gait, facial expression, visible injuries) to assign urgency
- **Automated Guidance:** Patients directed to the right department via display and voice
- **Staff Notification:** Medical staff instantly alerted based on triage classification
- **Digital Registration:** Patient info captured, queue token generated
- **Live Dashboard:** Real-time monitoring of patient flow, triage status, and system health

### 1.3 Definitions and Acronyms

| Term | Definition |
|------|-----------|
| AI | Artificial Intelligence |
| CV | Computer Vision |
| OPD | Outpatient Department |
| ER/ED | Emergency Room / Emergency Department |
| Triage | Priority determination based on severity |
| Edge AI | AI inference on local hardware (not cloud) |
| YOLO | You Only Look Once (object detection model) |
| CNN | Convolutional Neural Network |
| FER | Facial Expression Recognition |
| RPi | Raspberry Pi |
| PIR | Passive Infrared (motion sensor) |
| JWT | JSON Web Token |
| TTS | Text-to-Speech |
| FPS | Frames Per Second |
| GPIO | General Purpose Input/Output |

### 1.4 References

- IEEE 830-1998: Recommended Practice for SRS
- YOLOv8 Documentation — Ultralytics (GPL-3.0 / free for research)
- Raspberry Pi Documentation (free)
- FastAPI Documentation (MIT License, free)
- OpenCV Documentation (Apache 2.0, free)
- MediaPipe Documentation (Apache 2.0, free)
- HL7 FHIR Standard (future EHR integration)

---

## 2. Overall Description

### 2.1 Product Perspective

This is a **standalone prototype** for demonstrating intelligent hospital admission automation. It is not for production medical use. Three subsystems:

1. **Edge Detection Unit** — Camera and sensors at the gate (Raspberry Pi)
2. **AI Processing Engine** — Triage and detection models (CPU/lightweight inference)
3. **Hospital Management Platform** — Backend, database, dashboard (existing laptop)

### 2.2 Product Functions

| ID | Function | Description |
|----|----------|-------------|
| F-01 | Patient Detection | Detect human presence at entrance |
| F-02 | Visual Triage | Classify urgency (Critical/Urgent/Stable) |
| F03 | Gait & Posture Analysis | Detect limping, stumbling, abnormal movement |
| F-04 | Facial Distress Detection | Identify pain, pallor, distress |
| F-05 | Department Routing | Direct to ER, OPD, or General |
| F-06 | Staff Alert System | Real-time notifications to staff |
| F-07 | Digital Registration | Capture details, generate token |
| F-08 | Live Dashboard | Real-time patient flow and alerts |
| F-09 | Patient History Log | Timestamped entry records |
| F-10 | Voice Guidance | Audio instructions at gate |

### 2.3 User Classes

| User Class | Description | Expertise |
|-----------|-------------|-----------|
| Patient | Person entering, interacts with kiosk | Non-technical |
| Receptionist/Nurse | Monitors dashboard, responds to alerts | Basic |
| Doctor | Receives critical alerts | Basic |
| System Admin | Manages system and hardware | Technical |
| Evaluator | Reviews project demo | Varies |

### 2.4 Operating Environment

- **Edge:** Raspberry Pi 4 (4GB), Raspberry Pi OS (Debian-based, free)
- **Server:** Any existing laptop (Windows 10/11 / Linux) with Python
- **Client:** Any web browser (Chrome, Firefox, Edge) — all free
- **Network:** Local Wi-Fi (existing home/router network)
- **Power:** Standard USB-C / Micro-USB power supplies

### 2.5 Design Constraints

- All software must be **free and open-source** (no paid tools, licenses, or subscriptions)
- Hardware must be **budget-friendly** (ideally under $100 total per gate)
- Real-time processing (< 5 seconds per patient on CPU/RPi)
- Offline-capable (no internet required for core functions)
- Privacy-compliant (no real patient data in demo)
- Demonstrable working prototype

### 2.6 Assumptions

- Raspberry Pi 4 (4GB) or compatible SBC is available
- Any existing laptop/desktop can serve as the server
- Wi-Fi router is available for local network
- Pre-trained models can be obtained from free sources (Roboflow, Hugging Face, Kaggle)
- Team members act as simulated patients for demo
- Existing monitor/TV can be used for gate display during demo

---

## 3. System Architecture

### 3.1 Architecture Overview

```
  HOSPITAL GATE                          BACKEND SERVER
┌────────────────────┐              ┌──────────────────────────┐
│  Camera Module ────┤              │  FastAPI App (free)      │
│  PIR Sensor ───────┤  Wi-Fi /    │  ┌────────────────────┐  │
│  (optional)        │  REST +     │  │ Patient API        │  │
│                    │  WebSocket   │  │ Triage Engine      │  │
│  Display ◄─────────┤ ◄─────────► │  │ Notifications      │  │
│  (any HDMI screen) │              │  │ Queue Manager      │  │
│                    │              │  │ WebSocket Hub      │  │
│  RASPBERRY PI 4    │              │  │ Logger             │  │
│  ┌──────────────┐  │              │  └────────────────────┘  │
│  │ OpenCV       │  │              │                          │
│  │ YOLOv8-Nano  │  │              │  SQLite / PostgreSQL     │
│  │ MediaPipe    │  │              │  (both free)             │
│  │ Face Det.    │  │              │  Dashboard Frontend      │
│  │ Triage Model │  │              │  (HTML/CSS/JS)           │
│  └──────────────┘  │              └──────────────────────────┘
└────────────────────┘                         │
                                    ┌──────────┼──────────┐
                                    ▼          ▼          ▼
                                 Dashboard  Telegram  Dashboard
                                 (Browser)  Bot Alert  (Staff)
```

### 3.2 AI Inference Engine

| Model | Source (Free) | Purpose | Runs On |
|-------|--------------|---------|---------|
| YOLOv8-Nano | Ultralytics (GPL-3.0) | Human detection | RPi 4 (CPU) or laptop |
| MediaPipe Pose | Google (Apache 2.0) | Gait & posture landmarks | RPi 4 (CPU) or laptop |
| MediaPipe Face Mesh | Google (Apache 2.0) | Facial landmark detection | RPi 4 (CPU) or laptop |
| Custom Triage CNN | Self-trained (PyTorch, free) | Urgency classification | RPi 4 (CPU) or laptop |
| OpenCV DNN | OpenCV (Apache 2.0) | Model inference runtime | RPi 4 (CPU) or laptop |

### 3.3 Backend Modules (All Free/Open-Source)

| Module | Technology | Purpose |
|--------|-----------|---------|
| Patient Registration API | FastAPI (Python) | Receives triage data, creates record |
| Triage Processing | Python | Aggregates AI results, routing decision |
| Notification Service | Telegram Bot API (free) | Sends alerts via Telegram |
| Queue Management | Python + SQLAlchemy | Manages department queues |
| Dashboard WebSocket | FastAPI WebSocket | Real-time dashboard updates |
| Logging Service | Python logging + DB | Timestamped audit trail |

---

## 4. Functional Requirements

### 4.1 Patient Detection (F-01)

| Req ID | Requirement | Priority |
|--------|-------------|----------|
| FR-01.1 | Detect human presence using camera feed via YOLOv8 | High |
| FR-01.2 | Optionally use PIR sensor as trigger for power saving | Medium |
| FR-01.3 | Handle multiple patients sequentially | Medium |
| FR-01.4 | Ignore non-human objects | High |
| FR-01.5 | Detection accuracy >= 90% in normal lighting | High |

### 4.2 Visual Triage (F-02)

| Req ID | Requirement | Priority |
|--------|-------------|----------|
| FR-02.1 | Classify into Critical/Urgent/Stable | High |
| FR-02.2 | Composite score from injuries, posture, gait, face, skin color | High |
| FR-02.3 | Assign confidence score (0-100%) | Medium |
| FR-02.4 | Process within 5 seconds on RPi CPU | High |
| FR-02.5 | Model accuracy >= 80% on test data | High |

### 4.3 Gait & Posture (F-03)

| Req ID | Requirement | Priority |
|--------|-------------|----------|
| FR-03.1 | Detect limping/stumbling via MediaPipe pose landmarks | High |
| FR-03.2 | Detect abnormal postures (hunched, leaning, clutching) | Medium |
| FR-03.3 | Contribute to triage score | High |
| FR-03.4 | Flag wheelchair/stretcher patients | Medium |

### 4.4 Facial Distress (F-04)

| Req ID | Requirement | Priority |
|--------|-------------|----------|
| FR-04.1 | Detect face via MediaPipe Face Mesh | High |
| FR-04.2 | Classify: Pain / Distress / Pallor / Normal | High |
| FR-04.3 | Contribute to triage score | High |
| FR-04.4 | Handle partial occlusion with reduced confidence | Medium |

### 4.5 Department Routing (F-05)

| Req ID | Requirement | Priority |
|--------|-------------|----------|
| FR-05.1 | Route Critical to Emergency Department | High |
| FR-05.2 | Route Urgent to Priority OPD | High |
| FR-05.3 | Route Stable to General OPD | High |
| FR-05.4 | Display directions on gate screen | High |
| FR-05.5 | Support configurable routing rules | Low |

### 4.6 Staff Alerts (F-06)

| Req ID | Requirement | Priority |
|--------|-------------|----------|
| FR-06.1 | Instant alert to Emergency team for Critical | High |
| FR-06.2 | Notification to relevant dept for Urgent | High |
| FR-06.3 | Alerts include: image, classification, confidence, timestamp | High |
| FR-06.4 | Support Telegram Bot + Dashboard push (SMS optional via free tier) | Medium |
| FR-06.5 | Escalate unacknowledged Critical after 2 min | Medium |
| FR-06.6 | Staff can acknowledge alerts | Medium |

### 4.7 Digital Registration (F-07)

| Req ID | Requirement | Priority |
|--------|-------------|----------|
| FR-07.1 | Create digital patient record on triage completion | High |
| FR-07.2 | Assign unique token/queue number | High |
| FR-07.3 | Capture: name (optional), age range, gender, triage, timestamp, image | High |
| FR-07.4 | Display token on gate screen | Medium |
| FR-07.5 | Estimate and display wait time | Medium |

### 4.8 Live Dashboard (F-08)

| Req ID | Requirement | Priority |
|--------|-------------|----------|
| FR-08.1 | Real-time patient list | High |
| FR-08.2 | Triage distribution chart | Medium |
| FR-08.3 | Department queue status | High |
| FR-08.4 | Active alerts with color coding | High |
| FR-08.5 | Real-time WebSocket updates | High |
| FR-08.6 | Accessible from any browser on local network | High |

### 4.9 History Log (F-09)

| Req ID | Requirement | Priority |
|--------|-------------|----------|
| FR-09.1 | Timestamped log of all entries | High |
| FR-09.2 | Searchable by date, triage, department | Medium |
| FR-09.3 | Exportable as CSV (using Python's built-in csv module) | Low |
| FR-09.4 | Configurable retention (default 30 days) | Low |

### 4.10 Voice Guidance (F-10)

| Req ID | Requirement | Priority |
|--------|-------------|----------|
| FR-10.1 | Audio instructions at gate via free TTS engine | Medium |
| FR-10.2 | Include triage, direction, token | Medium |
| FR-10.3 | English support (Urdu via online TTS APIs — free tier) | Low |
| FR-10.4 | Use free TTS: pyttsx3 (offline) or gTTS (Google, free) | Medium |

---

## 5. Non-Functional Requirements

### 5.1 Performance

| Req ID | Requirement | Target |
|--------|-------------|--------|
| NFR-01 | End-to-end processing (RPi 4 CPU) | <= 5 seconds |
| NFR-01b | End-to-end processing (laptop CPU) | <= 3 seconds |
| NFR-02 | Frame processing rate on RPi 4 | >= 8 FPS |
| NFR-03 | Dashboard update latency | <= 1 second |
| NFR-04 | Alert delivery (Telegram) | <= 2 seconds (with internet) |
| NFR-05 | Throughput | 30 patients/hour |
| NFR-06 | DB query response | <= 500 ms |

### 5.2 Reliability

| Req ID | Requirement | Target |
|--------|-------------|--------|
| NFR-07 | System uptime | >= 95% |
| NFR-08 | Graceful degradation to manual mode | High |
| NFR-09 | Auto-recover camera disconnect | < 10 seconds |
| NFR-10 | No data loss (persist before display) | High |

### 5.3 Security

| Req ID | Requirement |
|--------|-------------|
| NFR-11 | Patient data stored with access control |
| NFR-12 | Dashboard requires authentication |
| NFR-13 | JWT tokens for API auth (free via python-jose) |
| NFR-14 | No unencrypted data transmission on local network |
| NFR-15 | Demo uses only synthetic/fake patient data |

### 5.4 Usability

| Req ID | Requirement |
|--------|-------------|
| NFR-16 | Dashboard intuitive, zero training needed |
| NFR-17 | Gate display readable from 2 meters |
| NFR-18 | Clear visual feedback for all interactions |
| NFR-19 | Responsive dashboard (desktop, tablet, mobile) |

### 5.5 Scalability

| Req ID | Requirement |
|--------|-------------|
| NFR-20 | Architecture supports multiple gate cameras |
| NFR-21 | Backend handles concurrent dashboard clients |
| NFR-22 | SQLite (prototype) -> PostgreSQL (polish) path |

### 5.6 Portability

| Req ID | Requirement |
|--------|-------------|
| NFR-23 | Edge runs on Raspberry Pi 4, portable to any Linux/Windows PC |
| NFR-24 | Backend runs on Windows, Linux, macOS |
| NFR-25 | Dashboard works on Chrome, Firefox, Edge |

---

## 6. Hardware Requirements

### 6.1 Budget Edge Unit (Per Gate) — Total: ~$70-90

| Component | Specification | Qty | Est. Cost (USD) | Source |
|-----------|--------------|-----|-----------------|--------|
| Raspberry Pi 4 (4GB) | Quad-core ARM Cortex-A72, 4GB RAM | 1 | $45-55 | Common online/local store |
| Raspberry Pi Camera V2 | 8MP Sony IMX219, 1080p @ 30fps | 1 | $15-20 | Free if you have a USB webcam |
| USB Webcam (alternative) | Any 720p+ USB webcam | 1 | $10-15 | Many students already own one |
| PIR Motion Sensor (HC-SR501) | 7m range, adjustable sensitivity | 1 | $2-3 | Free — commonly available in kits |
| MicroSD Card 32GB | Class 10 / A1 rated | 1 | $6-8 | Often already owned |
| USB-C Power Supply | 5V 3A (official RPi recommended) | 1 | $8-10 | May already be owned |
| HDMI Cable (any spare) | For connecting display | 1 | $3-5 | Often already owned |
| **Total (with Pi Camera)** | | | **~$75-90** | |
| **Total (with USB webcam)** | | | **~$70-85** | |

### 6.2 Server Machine — $0 (Use Existing Laptop)

| Component | Specification | Cost |
|-----------|--------------|------|
| Processor | Any modern dual-core+ (i3/i5/Ryzen 3+) | **$0 — existing** |
| RAM | 4 GB+ | **$0 — existing** |
| Storage | Any available space | **$0 — existing** |
| Network | Built-in Wi-Fi | **$0 — existing** |

### 6.3 Display at Gate — $0 (Use What's Available)

| Option | Cost |
|--------|------|
| Existing monitor/TV (any HDMI input) | **$0** |
| Laptop screen via SSH/VNC | **$0** |
| Smartphone browser (dashboard view) | **$0** |
| 7" HDMI display (if buying) | ~$40 |

### 6.4 Total Project Hardware Cost

| Scenario | Total |
|----------|-------|
| **Minimum** (use existing webcam, display, laptop) | **~$55** (RPi 4 only) |
| **Typical** (buy RPi + camera + basics) | **~$75-90** |
| **Full Kit** (everything new, including display) | **~$120-130** |

---

## 7. Software Requirements — ALL FREE

### 7.1 Cost Summary: $0

Every single software component listed below is **completely free** — no paid licenses, subscriptions, or freemium tiers required.

### 7.2 Operating Systems (Free)

| Software | License | Purpose |
|----------|---------|---------|
| Raspberry Pi OS (Debian) | Free (open-source) | Edge device OS |
| Windows 10/11 / Ubuntu | Free (existing license or free download) | Server & dev machine |

### 7.3 Programming Languages & Runtimes (Free)

| Software | License | Purpose |
|----------|---------|---------|
| Python 3.10+ | PSF License (free) | Primary language for everything |
| Node.js (optional) | MIT License (free) | If Node-based tools needed |

### 7.4 AI / Computer Vision Libraries (Free)

| Software | License | Purpose |
|----------|---------|---------|
| OpenCV 4.x | Apache 2.0 (free) | Image/video processing, DNN inference |
| YOLOv8 (Ultralytics) | GPL-3.0 (free for research/education) | Human detection |
| MediaPipe (Google) | Apache 2.0 (free) | Pose estimation, face mesh, holistic |
| PyTorch | BSD-3 (free) | AI model training and inference |
| ONNX Runtime | MIT (free) | Optimized model inference |
| NumPy | BSD (free) | Numerical computing |
| Pillow (PIL) | HPND (free) | Image manipulation |
| Roboflow (free tier) | Free for students | Dataset management, augmentation |

### 7.5 Pre-trained Models (Free)

| Model | Source | Purpose |
|-------|--------|---------|
| YOLOv8-Nano | Ultralytics GitHub | Human detection |
| MediaPipe Pose | Google GitHub | Body pose landmarks (33 points) |
| MediaPipe Face Mesh | Google GitHub | Face landmarks (468 points) |
| MediaPipe Holistic | Google GitHub | Combined pose + face + hands |
| FER2013-trained CNN | Hugging Face / Kaggle | Facial emotion recognition |

### 7.6 Datasets (Free)

| Dataset | Source | Purpose |
|---------|--------|---------|
| COCO Dataset | cocodataset.org | Object detection pre-training |
| FER2013 | Kaggle (free) | Facial emotion recognition training |
| RAF-DB | Real-world Affective Faces DB | Facial expression dataset |
| Pose Estimation datasets | MPII, COCO Keypoints | Gait/posture model training |
| Roboflow Universe | Roboflow (free) | Medical/injury-related datasets |
| Custom dataset | Self-collected (team members) | Demo triage training data |

### 7.7 Backend Framework (Free)

| Software | License | Purpose |
|----------|---------|---------|
| FastAPI | MIT (free) | REST API framework |
| Uvicorn | BSD (free) | ASGI web server |
| SQLAlchemy | MIT (free) | Database ORM |
| SQLite | Public Domain (free) | Prototype database |
| PostgreSQL | PostgreSQL License (free) | Production-grade database |
| python-jose | Apache 2.0 (free) | JWT token handling |
| Passlib | BSD (free) | Password hashing |
| httpx | BSD (free) | HTTP client (edge -> server calls) |

### 7.8 Frontend (Free)

| Software | License | Purpose |
|----------|---------|---------|
| HTML5 / CSS3 | Open Web Standard | Dashboard UI |
| JavaScript (ES6+) | Open Web Standard | Interactivity |
| Bootstrap 5 | MIT (free) | CSS framework (responsive UI) |
| Chart.js | MIT (free) | Charts and graphs |
| Font Awesome (free) | Free License | Icons |
| WebSocket API | Browser-native | Real-time updates |

### 7.9 Notifications (Free)

| Software | License | Purpose |
|----------|---------|---------|
| Telegram Bot API | Free (no cost) | Push notifications to staff phones |
| python-tele-bot (TeleBot) | GPL (free) | Telegram bot SDK |
| pyttsx3 | BSD (free) | Offline text-to-speech (gate voice) |
| gTTS | MIT (free) | Google Text-to-Speech (optional) |

### 7.10 Development Tools (Free)

| Tool | License | Purpose |
|------|---------|---------|
| VS Code | MIT (free) | Code editor |
| Git | GPL-2 (free) | Version control |
| GitHub | Free tier | Remote repository hosting |
| Thonny (on RPi) | Free | Beginner-friendly Python IDE |
| Jupyter Notebook | BSD (free) | Model experimentation |
| Postman (free tier) | Free | API testing |
| LabelImg | MIT (free) | Image annotation for training data |
| draw.io (diagrams.net) | Free | Architecture/UML diagrams |
| Google Colab | Free | GPU-accelerated model training |

---

## 8. Interface Requirements

### 8.1 Gate Kiosk Display

The gate screen shows:
- Live camera feed with detection bounding box
- Color-coded triage result (Red/Yellow/Green) with large text
- Department direction with arrow icon
- Token/queue number
- Estimated wait time
- Voice announcement via pyttsx3 or gTTS

### 8.2 Staff Dashboard (Browser-Based)

The web dashboard provides:
- **Header:** System name, live alert count, admin profile
- **Summary Cards:** Critical / Urgent / Stable counts for current session
- **Live Feed:** Scrollable patient list with timestamp, triage, department
- **Queue Panel:** Department-wise queue length and avg wait time
- **Alert Panel:** Color-coded alerts with patient thumbnail and action buttons
- **Patient Log:** Searchable, filterable table of all entries
- **System Health:** Camera status, last inference time

### 8.3 REST API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | /api/v1/patients | Register patient with triage data | Yes (JWT) |
| GET | /api/v1/patients | List patients (paginated, filterable) | Yes |
| GET | /api/v1/patients/{id} | Get patient details | Yes |
| GET | /api/v1/queue | Queue status per department | Yes |
| POST | /api/v1/alerts | Create alert | Yes |
| GET | /api/v1/alerts | List active alerts | Yes |
| PATCH | /api/v1/alerts/{id}/acknowledge | Acknowledge alert | Yes |
| GET | /api/v1/stats | Dashboard statistics | Yes |
| POST | /api/v1/auth/login | Admin login | No |
| WS | /ws/dashboard | Real-time dashboard updates | Yes |

### 8.4 Sample API Payload (Edge -> Server)

```json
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
      "skin_color_flag": "pale",
      "pose_landmarks": {
        "asymmetry_score": 0.78,
        "movement_speed": "slow"
      }
    }
  },
  "patient_image": "<base64_encoded_jpeg>",
  "estimated_age_range": "40-50",
  "estimated_gender": "male"
}
```

### 8.5 Hardware Interfaces

| Interface | Connection | Purpose |
|-----------|-----------|---------|
| CSI (RPi) or USB | Camera module or webcam | Video capture |
| GPIO (RPi) | PIR sensor pins | Motion trigger (optional) |
| HDMI (RPi) | Monitor/TV | Gate display |
| 3.5mm audio (RPi) | Speaker | Voice output |
| Wi-Fi (RPi built-in) | Local network | Communication |

---

## 9. Data Requirements

### 9.1 Database Schema (SQLite / PostgreSQL — both free)

**Patients Table:**

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | TEXT (UUID) | PK | Unique record ID |
| token_number | TEXT(10) | UNIQUE, NOT NULL | e.g., A-042 |
| name | TEXT(100) | NULLABLE | Patient name |
| age_range | TEXT(10) | NULLABLE | Estimated age |
| gender | TEXT(10) | NULLABLE | Estimated gender |
| triage_class | TEXT(10) | NOT NULL | Classification |
| triage_confidence | REAL | NOT NULL | AI confidence 0-1 |
| triage_factors | TEXT (JSON) | NOT NULL | Factor scores |
| department | TEXT(50) | NOT NULL | Routed dept |
| image_path | TEXT(255) | NULLABLE | Image file path |
| gate_id | TEXT(20) | NOT NULL | Source gate |
| created_at | TEXT (ISO8601) | NOT NULL | Entry timestamp |
| acknowledged | INTEGER | DEFAULT 0 | Staff ack flag |

**Alerts Table:**

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | TEXT (UUID) | PK | Unique ID |
| patient_id | TEXT | FK -> Patients | Associated patient |
| alert_type | TEXT(10) | NOT NULL | Severity |
| message | TEXT | NOT NULL | Alert text |
| status | TEXT(20) | DEFAULT active | Status |
| notified_channels | TEXT (JSON) | NOT NULL | Channels |
| created_at | TEXT | NOT NULL | Creation time |

**Queue Table:**

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | TEXT (UUID) | PK | Unique ID |
| patient_id | TEXT | FK -> Patients | Patient |
| department | TEXT(50) | NOT NULL | Department |
| status | TEXT(20) | DEFAULT waiting | Status |
| est_wait_min | INTEGER | NULLABLE | Est. wait |

### 9.2 Data Flow

```
Camera (CSI or USB)
  -> Frame Capture (OpenCV)
    -> Motion Detection (frame differencing, or PIR trigger)
      -> Human Detection (YOLOv8-Nano, OpenCV DNN)
        -> Patient Cropping
          -> Pose Estimation (MediaPipe Pose) -> Gait Score
          -> Face Detection (MediaPipe Face Mesh) -> Distress Score
          -> Skin Color Analysis (OpenCV HSV) -> Pallor Flag
          -> Triage Classification (Custom CNN, PyTorch)
        -> Composite Triage Score
  -> Decision Engine (Python)
    -> Department Routing
    -> Alert Generation
    -> Token Assignment
  -> HTTP POST to Backend (httpx)
    -> Database Storage (SQLite/PostgreSQL via SQLAlchemy)
    -> WebSocket Push to Dashboard
    -> Telegram Notification (Telegram Bot API)
  -> Gate Display Update (HDMI)
  -> Voice Output (pyttsx3 or gTTS)
```

### 9.3 Data Retention

| Data Type | Retention | Storage |
|-----------|-----------|---------|
| Patient records | 30 days | SQLite / PostgreSQL |
| Alert history | 90 days | SQLite / PostgreSQL |
| System logs | 60 days | SQLite / PostgreSQL |
| Patient images | Session only | Local filesystem |

---

## 10. Constraints & Assumptions

### 10.1 Constraints

| ID | Constraint |
|----|-----------|
| C-01 | Prototype only — not certified for medical use |
| C-02 | Edge runs on Raspberry Pi 4 (CPU inference only, no GPU) |
| C-03 | All software must be free/open-source (zero licensing cost) |
| C-04 | Core functions work offline (Telegram needs internet) |
| C-05 | Registration optional (anonymous detection works) |
| C-06 | One patient processed at a time per gate |
| C-07 | Camera resolution: 720p-1080p |
| C-08 | Model training done on Google Colab (free GPU) |

### 10.2 Assumptions

| ID | Assumption |
|----|-----------|
| A-01 | Raspberry Pi 4 (4GB) available or purchasable |
| A-02 | Existing laptop/desktop available as server |
| A-03 | Existing monitor/TV available for demo |
| A-04 | Wi-Fi router available for local network |
| A-05 | Adequate lighting at demo location |
| A-06 | Google Colab (free) available for model training |
| A-07 | Telegram account available for bot setup |
| A-08 | Team members act as simulated patients |

---

## 11. Acceptance Criteria

### 11.1 Functional

| AC ID | Criteria | Test |
|-------|----------|------|
| AC-01 | Person detection >= 90% accuracy | 20 walk-through trials |
| AC-02 | Triage within 5s on RPi / 3s on laptop | Timer (20 trials) |
| AC-03 | Correct department displayed | Visual check |
| AC-04 | Dashboard updates in real-time | Simultaneous observation |
| AC-05 | Telegram alert delivered | Bot message received |
| AC-06 | Unique sequential tokens | DB verification |
| AC-07 | Data persisted correctly | DB query |
| AC-08 | Escalation after 2 min | Timed test |
| AC-09 | Camera recovery < 10s | Disconnect test |
| AC-10 | Multi-device dashboard | Multi-device test |

### 11.2 Non-Functional

| AC ID | Criteria | Target |
|-------|----------|--------|
| AC-11 | Triage accuracy | >= 80% |
| AC-12 | 30 patients/hour | No crashes |
| AC-13 | Dashboard load | < 2 seconds |
| AC-14 | API response | < 500 ms |
| AC-15 | 1-hour demo uptime | >= 95% |
| AC-16 | Cross-browser | Chrome, Firefox, Edge |

---

## 12. Future Scope

### Phase 2 (Still Free)
- Multiple Raspberry Pi gate units for multi-entry
- Face recognition for returning patients (face_recognition library, free)
- Mobile-responsive progressive web app (PWA)
- More triage classes (5-level ESI scale)
- Multi-language TTS (gTTS supports 50+ languages, free)

### Phase 3
- EHR integration via HL7 FHIR (free standard)
- Predictive patient inflow analytics
- Docker deployment (free)
- Thermal camera add-on for fever screening

### Research
- AI vs. human triage comparison study
- Ambulance pre-notification system
- Research publication on low-cost edge AI for healthcare

---

## 13. Appendices

### Appendix A: Use Cases

**UC-1 — Patient Entry and Triage:**
1. Motion detected (PIR or frame differencing)
2. Camera captures frame, YOLOv8 detects person
3. MediaPipe extracts pose and face landmarks
4. Custom CNN classifies triage level
5. Gate screen displays result + direction + token
6. Voice announces result
7. Alert sent via Telegram (if Critical/Urgent)
8. Record saved, dashboard updates

**UC-2 — Staff Alert Response:**
1. Telegram notification received
2. Staff opens dashboard, views alert details
3. Staff acknowledges alert
4. Resources dispatched

### Appendix B: Triage Scoring Algorithm

```
Composite Score = weighted sum:
  Visible Injury    (0.30)  — from YOLO object detection
  Gait Anomaly      (0.20)  — from MediaPipe pose asymmetry
  Facial Distress   (0.20)  — from FER / face mesh analysis
  Posture Score     (0.15)  — from pose landmark angles
  Skin Color Flag   (0.15)  — from OpenCV HSV analysis

>= 0.70 -> CRITICAL (Red)  -> Emergency + instant Telegram alert
>= 0.40 -> URGENT (Yellow) -> Priority OPD +
 staff notification
< 0.40  -> STABLE (Green)  -> General OPD / Registration
```

### Appendix C: Complete Free Software Stack & Cost Summary

| Category | Tools Used | License | Cost |
|----------|-----------|---------|------|
| **OS** | Raspberry Pi OS, Windows/Ubuntu | Free | $0 |
| **Language** | Python 3.10+ | Free | $0 |
| **AI/ML** | OpenCV, PyTorch, YOLOv8, MediaPipe | Free | $0 |
| **Models** | YOLOv8-Nano, MediaPipe Pose, FER2013 | Free | $0 |
| **Datasets** | COCO, FER2013, Roboflow Universe | Free | $0 |
| **Training** | Google Colab (free GPU) | Free | $0 |
| **Backend** | FastAPI, Uvicorn, SQLAlchemy | Free | $0 |
| **Database** | SQLite / PostgreSQL | Free | $0 |
| **Frontend** | HTML5, CSS3, JS, Bootstrap 5, Chart.js | Free | $0 |
| **Notifications** | Telegram Bot API, pyttsx3, gTTS | Free | $0 |
| **Dev Tools** | VS Code, Git, GitHub, LabelImg, draw.io | Free | $0 |
| **Auth** | python-jose (JWT), Passlib | Free | $0 |
| **API Testing** | Postman (free tier) | Free | $0 |
| **Documentation** | Markdown, draw.io | Free | $0 |
| **TOTAL SOFTWARE COST** | | | **$0** |

### Appendix D: Project Timeline (14 Weeks)

| Phase | Weeks | Activities | Deliverables |
|-------|-------|-----------|-------------|
| **Research & Planning** | 1-2 | Literature review, finalize architecture, dataset collection | SRS document, architecture diagrams |
| **Dataset & Model Training** | 3-5 | Collect/create dataset, train triage CNN on Colab, integrate YOLOv8 + MediaPipe | Trained models, model evaluation report |
| **Edge Development** | 5-7 | RPi setup, camera integration, edge inference pipeline, optimize for CPU | Working edge detection + triage on RPi |
| **Backend Development** | 7-9 | FastAPI CRUD, database schema, WebSocket, Telegram bot | Functional REST API + working bot |
| **Frontend & Dashboard** | 9-11 | Dashboard UI, real-time charts, responsive design, alerts panel | Complete dashboard with live updates |
| **Integration & Testing** | 11-13 | End-to-end testing, bug fixes, performance tuning, demo rehearsal | Fully integrated working system |
| **Documentation & Demo** | 13-14 | Final report, demo video, presentation, code cleanup | Report, video, presentation slides |

### Appendix E: Risk Mitigation

| Risk | Mitigation |
|------|-----------|
| RPi inference too slow | Use YOLOv8-nano (smallest model), reduce input resolution, or fall back to laptop for inference |
| Poor triage accuracy | Use rule-based fallback alongside ML model; augment training data with synthetic samples |
| Camera not available | Use any USB webcam (most laptops have built-in webcam) |
| No PIR sensor | Use software-based motion detection (frame differencing with OpenCV) |
| Telegram API unavailable | Use localhost web dashboard alerts as fallback |
| RPi thermal throttling | Add heatsink ($2) or use passive cooling; reduce processing frequency |

### Appendix F: Bill of Materials (Minimum Budget)

| Item | Qty | Cost (USD) | Already Owned? |
|------|-----|-----------|----------------|
| Raspberry Pi 4 (4GB) | 1 | $45-55 | One-time purchase |
| Pi Camera V2 (or any USB webcam) | 1 | $0-20 | May already have |
| MicroSD 32GB | 1 | $0-8 | May already have |
| USB-C Power Supply | 1 | $0-10 | May already have |
| PIR Sensor (HC-SR501) | 1 | $0-3 | Optional |
| HDMI Cable | 1 | $0-5 | May already have |
| Heatsink for RPi (optional) | 1 | $2-3 | Recommended |
| **TOTAL (minimum)** | | **~$47-104** | |
| **TOTAL (if reusing existing parts)** | | **~$47-60** | |

**Note:** Server (laptop) and display (monitor/TV) are assumed to already be owned -- $0 additional cost.

---

**Document Version:** 2.0 (Budget-Friendly Edition)
**Date:** May 7, 2026
**Total Software Cost:** $0 (all free/open-source)
**Total Hardware Cost:** $47-104 (depending on what you already own)

*Follows IEEE 830-1998 standard for Software Requirements Specifications*
