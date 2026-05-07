# Edge Module — Raspberry Pi

This module runs on the Raspberry Pi 4 at the hospital gate.

## Components

- **main.py** — Entry point, orchestrates the pipeline
- **camera.py** — Camera capture (Pi Camera or USB webcam)
- **detection.py** — Human detection using YOLOv8-Nano
- **triage.py** — Triage classification using custom CNN
- **pose_analysis.py** — Gait & posture analysis using MediaPipe Pose
- **face_analysis.py** — Facial distress detection using MediaPipe Face Mesh
- **display.py** — Gate display controller (HDMI output + TTS)
- **notifier.py** — Sends triage results to backend server

## Usage

```bash
pip install -r requirements.txt
python main.py --server http://<backend-ip>:8000
```

## Configuration

| Argument | Default | Description |
|----------|---------|-------------|
| `--server` | `http://localhost:8000` | Backend server URL |
| `--camera` | `0` | Camera index (0 for first camera) |
| `--display` | `true` | Enable HDMI display output |
| `--voice` | `true` | Enable voice announcements |
| `--pir-pin` | `17` | GPIO pin for PIR sensor |
