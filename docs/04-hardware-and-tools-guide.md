# 04 — Hardware & Tools Guide (Tailored to Your Laptop)

## Your Current PC Specs
- **CPU:** 12th Gen Intel Core i5-12450HX (12 threads)
- **GPU:** NVIDIA GeForce RTX 3050 A Laptop GPU (4 GB VRAM, CUDA-capable)
- **RAM:** 16 GB
- **OS:** Windows 11 (64-bit)

### How to Get the Best Out of Your RTX 3050 (4 GB VRAM)
- **Local GPU training:** Install PyTorch with CUDA support (`pip install torch --index-url https://download.pytorch.org/whl/cu121` or latest CUDA wheel). Your GPU easily handles:
  - Reinforcement Learning (DQN, PPO)
  - Small/medium CNNs & YOLOv8n / YOLOv8s / YOLO11n-s
  - Fine-tuning compact vision models with mixed precision (`torch.cuda.amp.autocast`)
- **Heavy models (LLMs / huge vision datasets):** Use free cloud GPUs (**Google Colab** or **Kaggle Notebooks** — 30 hrs/week free T4/P100 GPU) when a model exceeds 4 GB VRAM.

---

## Free Software Stack (Install Stage by Stage)

| Stage | Tools |
| :--- | :--- |
| **Stage 1 (Now)** | Python 3.10+, VS Code, Git, `pygame`, `numpy`, `matplotlib`, `torch` |
| **Stage 2** | `opencv-python`, `ultralytics`, `mediapipe`, `gymnasium`, `stable-baselines3`, **PlatformIO** (VS Code extension for ESP32) |
| **Stage 3** | **WSL2 (Ubuntu 24.04)**, **ROS 2 Jazzy**, **MuJoCo**, **Gazebo Harmonic**, **Docker**, **ONNX Runtime** |
| **Stage 4** | **KiCad** (PCB design), **STM32CubeIDE**, **FreeRTOS**, **LeRobot** |

---

## Budget First Hardware Kit (Stage 2 — Total ~$25–$40)

Don't buy expensive robotics parts on Day 1. Start with this affordable, versatile kit when you reach Stage 2:

1. **ESP32 DevKit V1 (30-pin or 38-pin)** — Dual-core 240 MHz + Wi-Fi + Bluetooth (~$5–$8)
2. **Breadboard + Jumper Wires (M-M, M-F, F-F)** + basic LEDs/resistors (~$4)
3. **HC-SR04 Ultrasonic Distance Sensor** (real-world version of our virtual LiDAR!) (~$2)
4. **MPU6050 6-Axis IMU** (accelerometer + gyroscope for orientation/Kalman filter) (~$3)
5. **0.96" I2C OLED Display (SSD1306)** — great for live telemetry & mini games (~$3)
6. **2WD Smart Robot Car Chassis + TT Motors + TB6612FNG Motor Driver + 18650 Battery Holder** (~$12–$18)

### Later Stage 3/4 Upgrades (Only After Mastering the Starter Kit)
- **Raspberry Pi 5 (8 GB)** or **NVIDIA Jetson Orin Nano Super** (for onboard ROS 2 + YOLO)
- **RPLIDAR A1 / LD19** (affordable 2D 360° LiDAR for real SLAM)
- **USB Webcam / Pi Camera** or **Depth Camera (OAK-D Lite / Intel RealSense)**
