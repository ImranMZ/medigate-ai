# MediGate AI — Development Guide

## Setup

### 1. Clone the repository
```bash
git clone https://github.com/imran4r1/medigate-ai.git
cd medigate-ai
```

### 2. Backend setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Linux/Mac
# or: venv\Scripts\activate  # Windows
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

### 3. Edge setup (Raspberry Pi)
```bash
cd edge
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python main.py --server http://<server-ip>:8000
```

### 4. Dashboard
Open `http://<server-ip>:8000/dashboard` in any browser.

## Development Workflow

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Make changes, commit: `git commit -m "Add feature X"`
3. Push: `git push origin feature/your-feature`
4. Open a Pull Request on GitHub

## Project Milestones

- [ ] Milestone 1: SRS & Architecture (Week 1-2)
- [ ] Milestone 2: AI Model Training (Week 3-5)
- [ ] Milestone 3: Edge Detection Pipeline (Week 5-7)
- [ ] Milestone 4: Backend API (Week 7-9)
- [ ] Milestone 5: Dashboard UI (Week 9-11)
- [ ] Milestone 6: Integration & Testing (Week 11-13)
- [ ] Milestone 7: Documentation & Demo (Week 13-14)
