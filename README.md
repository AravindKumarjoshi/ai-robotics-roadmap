# AI/ML, Robotics & Embedded Systems — Mastery Roadmap

> **Live Interactive Mind Map (GitHub Pages):**
> `https://AravindKumarJoshi.github.io/ai-robotics-roadmap/` *(available once pushed and GitHub Pages is enabled)*

This repository is my personal **knowledge base, mind map, book/course library, and learning tracker** from **Beginner → Master** in **AI/ML, Robotics, and Embedded Systems** (kept separate from code projects).

---

## Visual Mind Map (GitHub Preview)

```mermaid
flowchart LR
  Root["AI/ML + Robotics + Embedded Mastery"]

  Root --> B["1. Beginner · Foundations (Months 1–3)"]
  B --> B1["Python Stack & Math Intuition"]
  B --> B2["Classical ML (scikit-learn, XGBoost)"]
  B --> B3["Git, Linux (WSL2) & C/C++"]
  B --> B4["Bridge Project: 2D Self-Driving Car + Virtual LiDAR"]

  Root --> I["2. Intermediate · DL, Vision & Embedded (Months 4–8)"]
  I --> I1["PyTorch Deep Learning (CUDA on RTX 3050)"]
  I --> I2["Computer Vision (OpenCV, YOLO, MediaPipe)"]
  I --> I3["Reinforcement Learning (DQN, PPO)"]
  I --> I4["Embedded Hardware (ESP32, Sensors, Motors)"]

  Root --> A["3. Advanced · Robotics Stack & Edge AI (Months 9–15)"]
  A --> A1["ROS 2 (URDF, TF2, Nav2, MoveIt 2)"]
  A --> A2["Control Theory, Kinematics & SLAM"]
  A --> A3["3D Simulators (MuJoCo, PyBullet, Gazebo)"]
  A --> A4["Edge AI & TinyML (ONNX, TensorRT, Pi/Jetson)"]

  Root --> M["4. Master · Embodied AI & Production (Months 16+)"]
  M --> M1["Embodied AI (Imitation Learning, ACT, VLAs)"]
  M --> M2["Production Embedded (STM32, FreeRTOS, CAN, KiCad PCB)"]
  M --> M3["Paper Implementations & Open Source"]

  Root --> E["5. Earning & Career Execution (Continuous)"]
  E --> E1["Proof-of-Work Portfolio (GitHub + 30s Demo Clips)"]
  E --> E2["Early Income (CV/AI Freelance, ESP32 Prototypes, Hackathons)"]
  E --> E3["Career & Products (Robotics/CV/Edge-AI Engineer)"]
```

---

## Repository Structure

| Path | Purpose |
| :--- | :--- |
| `index.html`, `styles.css`, `app.js`, `roadmap-data.js` | Live interactive GitHub Pages Mind Map, Progress Tracker & Resource Library |
| [`docs/01-roadmap-beginner-to-master.md`](./docs/01-roadmap-beginner-to-master.md) | Complete curriculum from Beginner → Master with hands-on milestones |
| [`docs/02-books-and-courses.md`](./docs/02-books-and-courses.md) | Curated books, courses, YouTube channels, papers & reference links |
| [`docs/03-earning-and-portfolio-playbook.md`](./docs/03-earning-and-portfolio-playbook.md) | Realistic step-by-step plan to earn from AI/ML, Vision & Embedded |
| [`docs/04-hardware-and-tools-guide.md`](./docs/04-hardware-and-tools-guide.md) | RTX 3050 CUDA setup, WSL2/ROS 2 guide, and budget ESP32 starter kit |
| [`docs/05-weekly-radar.md`](./docs/05-weekly-radar.md) | **Auto-updated weekly** by GitHub Actions: link health, GitHub repo releases & fresh arXiv robotics/AI papers |
| [`docs/06-git-github-industry-workflow.md`](./docs/06-git-github-industry-workflow.md) | Industry Git, GitHub Issues, Pull Requests & Branch Protection reference guide |
| [`scripts/check_resources.py`](./scripts/check_resources.py) | Automated link checker, GitHub repo tracker & arXiv paper fetcher |
| [`notes/`](./notes/README.md) | Personal study notes & summaries |
| [`books/`](./books/README.md) | Reading list & local PDF folder (`books/local-pdfs/` is git-ignored) |

---

## How to Update This Repo & Live Site

1. **Add a new book, course, or link to the live website:** edit `roadmap-data.js` (under `library` or inside any `mindMap` node).
2. **Add Markdown notes or reference material:** edit files in `docs/` or add new `.md` files in `notes/`.
3. **Publish updates:**
   ```bash
   git add .
   git commit -m "Add study notes and resources"
   git push
   ```
   GitHub Pages automatically updates your live site within ~1 minute!
