# 01 — Complete Roadmap: Beginner to Master (AI/ML + Robotics + Embedded)

This curriculum is structured so **every stage produces a real, visual portfolio project**—no endless tutorial loops.

---

## Stage 1: Beginner — Foundations (Months 1–3)

### 1.1 Python Data Stack & Math Intuition
- [ ] **NumPy:** array broadcasting, vector math, matrix multiplication, slicing
- [ ] **Pandas & Matplotlib:** cleaning tabular/sensor logs, plotting live training & telemetry charts
- [ ] **Linear Algebra:** vectors, dot products, rotation matrices, 2D/3D coordinate frames
- [ ] **Calculus & Probability:** derivatives, gradients, chain rule, distributions, Bayes' rule

### 1.2 Classical Machine Learning
- [ ] Train/Validation/Test splits & preventing data leakage
- [ ] Linear Regression, Logistic Regression, Gradient Descent from scratch
- [ ] Decision Trees, Random Forests, XGBoost / LightGBM
- [ ] Clustering (K-Means) & Dimensionality Reduction (PCA)
- [ ] Metrics: Precision, Recall, F1, ROC-AUC, Confusion Matrix, RMSE

### 1.3 Git, Linux (WSL2) & C/C++ Basics
- [ ] Git & GitHub workflow (commits, branches, READMEs, GitHub Pages)
- [ ] Install **WSL2 (Ubuntu)** on Windows & learn core bash commands
- [ ] Modern C++ basics: types, functions, structs/classes, pointers, references, memory layout

### Stage 1 Milestone Project
- **Project #1:** `01-self-driving-car-lidar` — 2D Self-Driving Car with Virtual LiDAR Rays trained via Reinforcement Learning in Python.

---

## Stage 2: Intermediate — Deep Learning, Vision & Embedded (Months 4–8)

### 2.1 Deep Learning with PyTorch (CUDA on RTX 3050)
- [ ] Tensors, Autograd, custom `nn.Module`, training & validation loops
- [ ] CNNs, ResNets, Transfer Learning, Data Augmentation
- [ ] Sequence models & Transformer / Attention basics
- [ ] Mixed Precision (`torch.cuda.amp`) & batch sizing for 4 GB VRAM

### 2.2 Computer Vision & Perception
- [ ] OpenCV fundamentals: thresholding, contours, color spaces, perspective transform
- [ ] Object detection & instance segmentation (Ultralytics YOLO)
- [ ] Hand, pose & face landmark tracking (MediaPipe)
- [ ] Multi-object tracking (ByteTrack) & simple line/zone counting
- [ ] Camera calibration & monocular/stereo depth basics

### 2.3 Reinforcement Learning (RL)
- [ ] Markov Decision Processes (State, Action, Reward, Discount factor)
- [ ] Q-Learning & Deep Q-Networks (DQN) with Experience Replay & Target Networks
- [ ] Policy Gradients & PPO (Proximal Policy Optimization)
- [ ] Continuous control with Gymnasium & Stable-Baselines3

### 2.4 Embedded Systems & Hardware (ESP32)
- [ ] Basic electronics: Voltage, Current, Ohm's law, buck converters, safe motor power
- [ ] Programming **ESP32** in C++ (Arduino IDE or PlatformIO in VS Code)
- [ ] GPIO, ADC, PWM (motor speed & servo control), hardware interrupts
- [ ] Communication buses: **UART/Serial**, **I2C** (MPU6050 IMU, OLED), **SPI**
- [ ] Motor drivers (TB6612FNG / L298N), wheel encoders, ultrasonic/ToF sensors
- [ ] Wi-Fi / WebSockets / MQTT control from Python scripts

### Stage 2 Milestone Projects
- **Project #2:** Custom YOLO real-time detector/counter running on webcam + RTX 3050.
- **Project #3:** Wi-Fi AI Rover — laptop runs Python + YOLO/MediaPipe and sends steering commands to an ESP32 2WD car.

---

## Stage 3: Advanced — Robotics Stack & Edge AI (Months 9–15)

### 3.1 ROS 2 (Robot Operating System)
- [ ] Nodes, Topics, Services, Actions, Parameters & Launch files (Python + C++)
- [ ] Robot modeling with **URDF / Xacro** & coordinate transforms (**TF2**)
- [ ] Debugging with **RViz2** and recording/replaying **rosbag2**
- [ ] Autonomous navigation with **Nav2** & manipulation basics with **MoveIt 2**

### 3.2 Control Theory, Kinematics & SLAM
- [ ] PID controllers (proportional, integral, derivative tuning & anti-windup)
- [ ] State-space control, LQR, and Model Predictive Control (MPC) intuition
- [ ] Forward & Inverse Kinematics (differential drive & multi-joint robot arms)
- [ ] State Estimation: Sensor fusion, **Kalman Filter / EKF**
- [ ] Path planning (**A\***, Dijkstra, **RRT\***) & **SLAM** (occupancy grids, LiDAR SLAM)

### 3.3 3D Physics Simulation
- [ ] **MuJoCo** and **PyBullet** for fast Python physics & RL training
- [ ] **Gazebo Harmonic** integrated with ROS 2
- [ ] Domain Randomization for Sim-to-Real transfer
- [ ] Basic 3D CAD (FreeCAD / Onshape) for custom brackets & robot parts

### 3.4 Edge AI & TinyML
- [ ] Exporting models to **ONNX Runtime**, OpenVINO, and **TensorRT**
- [ ] Quantization (FP16 / INT8) & model pruning for real-time FPS
- [ ] TinyML on microcontrollers (ESP32-S3, LiteRT / TFLite Micro)
- [ ] Edge Linux deployment on Raspberry Pi 5 / NVIDIA Jetson Orin Nano + Docker

### Stage 3 Milestone Project
- **Project #4:** Autonomous SLAM Navigation Robot in ROS 2 + Gazebo/MuJoCo (and optional Raspberry Pi / Jetson physical rover).

---

## Stage 4: Master — Embodied AI & Production Systems (Months 16+)

### 4.1 Embodied AI & Foundation Models for Robotics
- [ ] Imitation Learning: Behavior Cloning & **ACT (Action Chunking Transformers)**
- [ ] **Diffusion Policies** for smooth robotic manipulation
- [ ] **Vision-Language-Action (VLA)** models & multimodal robot planning
- [ ] Massively parallel GPU RL simulation (**Isaac Lab / MuJoCo MJX**)

### 4.2 Production Embedded & Robotics Hardware
- [ ] **STM32 / ARM Cortex-M** firmware (HAL / LL, DMA, Timers)
- [ ] Real-Time Operating Systems (**FreeRTOS** / **Zephyr RTOS**)
- [ ] Industrial communication buses (**CAN / CANopen**, RS-485)
- [ ] Custom PCB design in **KiCad** (power distribution, ESD protection, motor control)
- [ ] Watchdogs, OTA updates, telemetry logging, and automated testing

### 4.3 Research & Open-Source Mastery
- [ ] Reading & implementing papers from ICRA, IROS, CoRL, CVPR, NeurIPS
- [ ] Contributing PRs to open-source robotics projects (ROS 2, LeRobot, MuJoCo, OpenCV)
- [ ] Publishing reusable libraries, datasets, or hardware designs

### Stage 4 Milestone Project
- **Project #5:** Teleoperated low-cost robot arm trained with Imitation Learning (Hugging Face **LeRobot**) OR custom KiCad + FreeRTOS autonomous robotics platform.
