// AI/ML + Robotics + Embedded Systems Mastery Roadmap Data
// Tip: Add your own courses, books, links, or notes right here and push to GitHub to update your live site!

window.ROADMAP_DATA = {
  meta: {
    owner: "AravindKumarJoshi",
    title: "AI/ML, Robotics & Embedded Mastery",
    subtitle: "Beginner to Master Mind Map, Learning Library & Earning Playbook",
    hardware: "Intel i5-12450HX · NVIDIA RTX 3050 (4GB CUDA) · 16GB RAM · Windows 11"
  },

  levels: {
    root: { label: "Goal", color: "#38bdf8" },
    beginner: { label: "Beginner", color: "#10b981", timeframe: "Months 1–3" },
    intermediate: { label: "Intermediate", color: "#0ea5e9", timeframe: "Months 4–8" },
    advanced: { label: "Advanced", color: "#8b5cf6", timeframe: "Months 9–15" },
    master: { label: "Master", color: "#f59e0b", timeframe: "Months 16+" },
    career: { label: "Earn & Grow", color: "#f43f5e", timeframe: "Continuous" }
  },

  mindMap: {
    id: "root",
    title: "AI/ML + Robotics + Embedded Mastery",
    level: "root",
    summary: "Master intelligent machines from Python & neural networks to real embedded hardware and autonomous robots—while building a portfolio that generates real income.",
    whyItMatters: "Combining AI/ML (brain) + Embedded/Robotics (body) puts you in a high-demand, high-leverage niche where very few developers have full-stack skills.",
    topics: [
      "Build hands-on projects at every single stage",
      "Document everything publicly (GitHub + short demo videos)",
      "Start with simulation on your RTX 3050, then deploy to real hardware (ESP32 / Pi)"
    ],
    handsOnProject: "Start with Project #1: 2D Self-Driving Car with Virtual LiDAR Rays in Python.",
    resources: [
      { title: "Roadmap Markdown Guide", url: "./docs/01-roadmap-beginner-to-master.md", type: "Doc" },
      { title: "Books & Courses Library", url: "./docs/02-books-and-courses.md", type: "Doc" },
      { title: "Earning Playbook", url: "./docs/03-earning-and-portfolio-playbook.md", type: "Doc" }
    ],
    children: [
      {
        id: "stage-1",
        title: "1. Beginner · Foundations",
        level: "beginner",
        summary: "Build rock-solid programming, math intuition, Linux/Git workflow, and your first ML + RL simulation projects.",
        whyItMatters: "Everything in advanced AI and robotics sits on Python, linear algebra, C/C++, and clean engineering habits.",
        topics: ["Python Scientific Stack", "Math for ML", "Core Machine Learning", "C/C++ & Linux/Git Basics"],
        handsOnProject: "2D Self-Driving Car with Virtual LiDAR + Q-Learning / DQN",
        resources: [
          { title: "3Blue1Brown — Essence of Linear Algebra", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab", type: "Video" },
          { title: "StatQuest with Josh Starmer", url: "https://www.youtube.com/@statquest", type: "Video" }
        ],
        children: [
          {
            id: "b-python-math",
            title: "Python Data Stack & Math Intuition",
            level: "beginner",
            summary: "Move beyond basic Python syntax to vectorized computing and the math behind models.",
            whyItMatters: "NumPy vectorization and matrix multiplication are the building blocks of neural networks and robot kinematics.",
            topics: [
              "NumPy arrays, broadcasting, matrix operations",
              "Pandas dataframes & data cleaning",
              "Matplotlib / visualization & debugging plots",
              "Linear Algebra (vectors, dot products, matrices, transforms)",
              "Calculus basics (derivatives, gradients, chain rule)",
              "Probability & Statistics (distributions, Bayes, variance)"
            ],
            handsOnProject: "Build a 2D vector physics & ray-casting visualizer in pure Python + NumPy.",
            resources: [
              { title: "NumPy Quickstart", url: "https://numpy.org/doc/stable/user/quickstart.html", type: "Docs" },
              { title: "Mathematics for Machine Learning (Free PDF Book)", url: "https://mml-book.github.io/", type: "Book" },
              { title: "3Blue1Brown — Calculus & Linear Algebra", url: "https://www.3blue1brown.com/", type: "Video" }
            ]
          },
          {
            id: "b-core-ml",
            title: "Classical Machine Learning",
            level: "beginner",
            summary: "Understand how machines learn patterns from data before jumping into deep neural nets.",
            whyItMatters: "Most real-world tabular & freelance ML problems are solved faster and cheaper with classical ML than massive deep nets.",
            topics: [
              "Train / Validation / Test splits & avoiding data leakage",
              "Linear & Logistic Regression, Gradient Descent",
              "Decision Trees, Random Forests, XGBoost / LightGBM",
              "K-Means Clustering & PCA",
              "Evaluation metrics (Precision, Recall, F1, ROC-AUC, RMSE)"
            ],
            handsOnProject: "Predict sensor anomalies or house/equipment failure using scikit-learn + XGBoost.",
            resources: [
              { title: "Andrew Ng — Machine Learning Specialization", url: "https://www.coursera.org/specializations/machine-learning-introduction", type: "Course" },
              { title: "scikit-learn User Guide", url: "https://scikit-learn.org/stable/user_guide.html", type: "Docs" },
              { title: "Hands-On Machine Learning (Aurélien Géron)", url: "https://www.oreilly.com/library/view/hands-on-machine-learning/9781098125967/", type: "Book" }
            ]
          },
          {
            id: "b-cpp-linux",
            title: "Git, Linux (WSL2) & C/C++ Basics",
            level: "beginner",
            summary: "Learn the operating system and language that real robots and microcontrollers run on.",
            whyItMatters: "ROS 2 runs on Linux, and ESP32/STM32 firmware & high-speed robotics loops are written in C/C++.",
            topics: [
              "Git workflow (commit, branch, PR, GitHub Pages, READMEs)",
              "Windows WSL2 (Ubuntu) + Linux terminal basics",
              "C/C++ fundamentals: types, arrays, pointers, references, structs",
              "Bitwise operations & memory awareness for microcontrollers"
            ],
            handsOnProject: "Set up WSL2 Ubuntu + write a C++ PID controller simulator from scratch.",
            resources: [
              { title: "Missing Semester of CS (MIT)", url: "https://missing.csail.mit.edu/", type: "Course" },
              { title: "LearnCpp.com (Free Modern C++)", url: "https://www.learncpp.com/", type: "Docs" }
            ]
          },
          {
            id: "b-first-rl-game",
            title: "Bridge Project: 2D Self-Driving Car + LiDAR",
            level: "beginner",
            summary: "Code a playable 2D driving simulation with virtual LiDAR rays and train an AI agent to drive it.",
            whyItMatters: "Combines game loops, sensor geometry, neural networks, and reinforcement learning in one portfolio-ready project.",
            topics: [
              "2D car kinematics (heading angle, velocity, steering)",
              "Ray-casting virtual LiDAR sensors against track walls",
              "Reward shaping (+progress, -collision, smooth driving)",
              "Live visualization of rays, telemetry & AI learning curve"
            ],
            handsOnProject: "01-self-driving-car-lidar (in your local workspace!)",
            resources: [
              { title: "Pygame Documentation", url: "https://www.pygame.org/docs/", type: "Docs" },
              { title: "PyTorch RL (DQN) Tutorial", url: "https://pytorch.org/tutorials/intermediate/reinforcement_q_learning.html", type: "Docs" }
            ]
          }
        ]
      },
      {
        id: "stage-2",
        title: "2. Intermediate · Deep Learning, Vision & Embedded",
        level: "intermediate",
        summary: "Train GPU neural networks on your RTX 3050, give machines eyes with Computer Vision, and wire up real ESP32 hardware.",
        whyItMatters: "This is the stage where you become genuinely hireable for internships and capable of paid freelance prototypes.",
        topics: ["PyTorch Deep Learning", "Computer Vision (OpenCV + YOLO)", "Reinforcement Learning", "ESP32 & Embedded Hardware"],
        handsOnProject: "AI Vision-Guided ESP32 Robot Car (Laptop YOLO -> Wi-Fi -> ESP32 motors)",
        resources: [
          { title: "fast.ai Practical Deep Learning", url: "https://course.fast.ai/", type: "Course" },
          { title: "Andrej Karpathy — Neural Networks: Zero to Hero", url: "https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ", type: "Video" }
        ],
        children: [
          {
            id: "i-pytorch-dl",
            title: "Deep Learning with PyTorch (CUDA)",
            level: "intermediate",
            summary: "Build, train, and debug neural networks using your RTX 3050 GPU.",
            whyItMatters: "PyTorch is the #1 framework for AI research, vision, reinforcement learning, and robotics.",
            topics: [
              "Tensors, Autograd, Backpropagation, Optimizers (AdamW)",
              "MLPs, CNNs, Residual Networks, Transfer Learning",
              "Transformers & Attention mechanism basics",
              "Mixed precision (FP16) & VRAM management for 4GB GPUs",
              "Experiment tracking (Weights & Biases / TensorBoard)"
            ],
            handsOnProject: "Train a custom defect/object classifier on your RTX 3050 and export to ONNX.",
            resources: [
              { title: "PyTorch Official Tutorials", url: "https://pytorch.org/tutorials/", type: "Docs" },
              { title: "Andrej Karpathy — Zero to Hero", url: "https://karpathy.ai/zero-to-hero.html", type: "Course" },
              { title: "Dive into Deep Learning (Free Interactive Book)", url: "https://d2l.ai/", type: "Book" }
            ]
          },
          {
            id: "i-computer-vision",
            title: "Computer Vision & Perception",
            level: "intermediate",
            summary: "Give scripts and robots the ability to see, track, measure, and understand cameras.",
            whyItMatters: "Highest freelance demand in applied AI + essential for every autonomous robot.",
            topics: [
              "OpenCV: image filtering, color spaces, contours, homography",
              "Object detection & segmentation (Ultralytics YOLO)",
              "Pose, hand & face landmarks (MediaPipe)",
              "Object tracking (ByteTrack / DeepSORT) & counting",
              "Camera calibration & depth estimation basics"
            ],
            handsOnProject: "Real-time webcam gesture-controlled robot simulator + custom YOLO detector.",
            resources: [
              { title: "OpenCV Python Tutorials", url: "https://docs.opencv.org/4.x/d6/d00/tutorial_py_root.html", type: "Docs" },
              { title: "Ultralytics YOLO Docs", url: "https://docs.ultralytics.com/", type: "Docs" },
              { title: "Stanford CS231n — Computer Vision", url: "https://cs231n.stanford.edu/", type: "Course" }
            ]
          },
          {
            id: "i-rl",
            title: "Reinforcement Learning (RL)",
            level: "intermediate",
            summary: "Teach agents and simulated robots to make sequential decisions through trial and error.",
            whyItMatters: "RL powers modern bipedal locomotion, dexterous robot hands, and game-playing AI.",
            topics: [
              "Markov Decision Processes (State, Action, Reward, Policy)",
              "Q-Learning, Deep Q-Networks (DQN), Experience Replay",
              "Policy Gradients & PPO (Proximal Policy Optimization)",
              "Continuous control (SAC / TD3) with Gymnasium & Stable-Baselines3"
            ],
            handsOnProject: "Upgrade your 2D Self-Driving Car to continuous steering using PPO.",
            resources: [
              { title: "Hugging Face Deep RL Course (Free)", url: "https://huggingface.co/learn/deep-rl-course/unit0/introduction", type: "Course" },
              { title: "Sutton & Barto — Reinforcement Learning (Free Book)", url: "http://incompleteideas.net/book/the-book-2nd.html", type: "Book" },
              { title: "Spinning Up in Deep RL (OpenAI)", url: "https://spinningup.openai.com/", type: "Docs" }
            ]
          },
          {
            id: "i-embedded-esp32",
            title: "Embedded Systems & Hardware (ESP32)",
            level: "intermediate",
            summary: "Go from screen simulations to blinking LEDs, reading sensors, and driving real motors.",
            whyItMatters: "Real-world robotics fails on wiring, power, noise, and timing—hardware hands-on is irreplaceable.",
            topics: [
              "Electronics basics: Voltage, Current, Ohm's law, Power supplies",
              "ESP32 with Arduino IDE / PlatformIO (C++)",
              "Digital/Analog I/O, PWM (motor speed & servos), Interrupts",
              "Protocols: UART/Serial, I2C (IMU/OLED), SPI",
              "Motor drivers (L298N / TB6612FNG), Encoders, Ultrasonic/ToF sensors",
              "Wi-Fi / WebSockets / MQTT telemetry from ESP32 to Python"
            ],
            handsOnProject: "Build a 2WD ESP32 rover with ultrasonic obstacle avoidance + live Wi-Fi camera/control.",
            resources: [
              { title: "Random Nerd Tutorials — ESP32", url: "https://randomnerdtutorials.com/projects-esp32/", type: "Docs" },
              { title: "PlatformIO Docs", url: "https://docs.platformio.org/", type: "Docs" },
              { title: "Making Embedded Systems (Elecia White)", url: "https://www.oreilly.com/library/view/making-embedded-systems/9781098151539/", type: "Book" }
            ]
          }
        ]
      },
      {
        id: "stage-3",
        title: "3. Advanced · Robotics Stack & Edge AI",
        level: "advanced",
        summary: "Master industry robotics tools (ROS 2, simulation, SLAM, control theory) and deploy fast AI onto edge devices.",
        whyItMatters: "This is the professional Robotics & Edge-AI engineering tier—where high-paying roles and serious startups operate.",
        topics: ["ROS 2 Middleware", "Control Theory, Kinematics & SLAM", "3D Physics Simulators", "Edge AI & TinyML Optimization"],
        handsOnProject: "Autonomous SLAM Navigation Robot in ROS 2 + Gazebo/MuJoCo (and optional Raspberry Pi / Jetson bot)",
        resources: [
          { title: "ROS 2 Official Documentation", url: "https://docs.ros.org/en/jazzy/", type: "Docs" },
          { title: "Articulated Robotics (YouTube)", url: "https://www.youtube.com/@ArticulatedRobotics", type: "Video" }
        ],
        children: [
          {
            id: "a-ros2",
            title: "ROS 2 (Robot Operating System)",
            level: "advanced",
            summary: "Learn the standard software framework used across commercial and research robots.",
            whyItMatters: "Almost every robotics software job lists ROS 2, URDF, TF2, and Nav2 as core requirements.",
            topics: [
              "Nodes, Topics, Services, Actions & Launch files (Python + C++)",
              "URDF / Xacro robot descriptions & TF2 coordinate transforms",
              "RViz2 visualization & rosbag recording/replay",
              "Nav2 autonomous navigation stack & MoveIt 2 for robot arms"
            ],
            handsOnProject: "Model a differential-drive robot in URDF and run autonomous Nav2 waypoint navigation.",
            resources: [
              { title: "ROS 2 Tutorials (Official)", url: "https://docs.ros.org/en/jazzy/Tutorials.html", type: "Docs" },
              { title: "Articulated Robotics — Building a Mobile Robot", url: "https://www.youtube.com/@ArticulatedRobotics", type: "Video" }
            ]
          },
          {
            id: "a-control-slam",
            title: "Control Theory, Kinematics & SLAM",
            level: "advanced",
            summary: "Understand the math that keeps robots stable, localized, and collision-free.",
            whyItMatters: "AI alone can't guarantee safety or smooth motion; classical control + state estimation are essential.",
            topics: [
              "PID Control tuning & State-Space / LQR / MPC basics",
              "Forward & Inverse Kinematics (2D rovers & 6-DOF robot arms)",
              "State Estimation: Sensor Fusion, Kalman Filter (EKF/UKF)",
              "Path Planning (A*, Dijkstra, RRT*, DWA)",
              "SLAM (LiDAR SLAM, Visual Odometry, Occupancy Grids)"
            ],
            handsOnProject: "Implement an Extended Kalman Filter (EKF) fusing noisy wheel encoders + IMU.",
            resources: [
              { title: "Modern Robotics (Kevin Lynch — Free Book & Coursera)", url: "https://modernrobotics.northwestern.edu/", type: "Book" },
              { title: "Probabilistic Robotics (Thrun, Burgard, Fox)", url: "https://mitpress.mit.edu/9780262201629/probabilistic-robotics/", type: "Book" },
              { title: "Cyrill Stachniss — Robotics Lectures (YouTube)", url: "https://www.youtube.com/@CyrillStachniss", type: "Video" }
            ]
          },
          {
            id: "a-simulation",
            title: "3D Robotics Simulation (MuJoCo / PyBullet / Gazebo)",
            level: "advanced",
            summary: "Design, test, and train robots in realistic 3D physics before spending money on parts.",
            whyItMatters: "Lets you iterate 1,000x faster on your RTX 3050 laptop without breaking real hardware.",
            topics: [
              "MuJoCo & PyBullet Python physics simulation",
              "Gazebo Harmonic integration with ROS 2",
              "Domain Randomization for Sim-to-Real transfer",
              "CAD basics (FreeCAD / Fusion 360 / Onshape) & exporting meshes"
            ],
            handsOnProject: "Train a simulated quadruped or 2-joint robotic arm to reach targets in MuJoCo.",
            resources: [
              { title: "MuJoCo Documentation", url: "https://mujoco.readthedocs.io/", type: "Docs" },
              { title: "Gazebo Sim Documentation", url: "https://gazebosim.org/docs", type: "Docs" },
              { title: "MIT Underactuated Robotics (Russ Tedrake)", url: "https://underactuated.mit.edu/", type: "Course" }
            ]
          },
          {
            id: "a-edge-ai",
            title: "Edge AI, TinyML & Deployment",
            level: "advanced",
            summary: "Shrink and accelerate AI models so they run in real-time on tiny, low-power hardware.",
            whyItMatters: "Robots can't rely on cloud Wi-Fi—fast onboard inference is a massive competitive advantage.",
            topics: [
              "Model export: ONNX Runtime, OpenVINO, TensorRT",
              "Quantization (INT8 / FP16) & Pruning",
              "TinyML on microcontrollers (ESP32-S3, LiteRT / TFLite Micro)",
              "Edge Linux deployment (Raspberry Pi 5 / NVIDIA Jetson Orin Nano)",
              "Docker containers & C++ inference pipelines"
            ],
            handsOnProject: "Quantize a YOLO or wake-word model and benchmark FPS on CPU / Edge hardware.",
            resources: [
              { title: "MIT TinyML & Efficient Deep Learning (Song Han)", url: "https://hanlab.mit.edu/courses/2024-fall-65940", type: "Course" },
              { title: "ONNX Runtime Docs", url: "https://onnxruntime.ai/docs/", type: "Docs" }
            ]
          }
        ]
      },
      {
        id: "stage-4",
        title: "4. Master · Embodied AI & Production Systems",
        level: "master",
        summary: "Combine modern foundation models with real-time embedded hardware and research-grade robotics.",
        whyItMatters: "This places you at the frontier of modern robotics—capable of leading R&D, founding hardware/AI products, or joining top labs.",
        topics: ["Embodied AI & Imitation Learning", "RTOS, STM32 & Custom Hardware", "Research Papers & OSS"],
        handsOnProject: "Low-cost Teleoperated Robot Arm trained with Imitation Learning (LeRobot / ACT / Diffusion Policy)",
        resources: [
          { title: "Hugging Face LeRobot (Open-Source Embodied AI)", url: "https://github.com/huggingface/lerobot", type: "Docs" }
        ],
        children: [
          {
            id: "m-embodied-ai",
            title: "Embodied AI, Imitation Learning & VLAs",
            level: "master",
            summary: "Train robots from demonstrations and Vision-Language-Action (VLA) models.",
            whyItMatters: "The fastest-growing frontier in robotics: robots that understand natural language and generalize to new tasks.",
            topics: [
              "Behavior Cloning, Action Chunking Transformers (ACT)",
              "Diffusion Policies for smooth robotic manipulation",
              "Vision-Language-Action (VLA) models & Multimodal LLMs",
              "GPU-accelerated massively parallel sim (Isaac Lab / MJX)"
            ],
            handsOnProject: "Train an imitation learning policy using LeRobot in simulation (or low-cost SO-100 arm).",
            resources: [
              { title: "Hugging Face LeRobot", url: "https://github.com/huggingface/lerobot", type: "Docs" },
              { title: "Diffusion Policy Paper & Code", url: "https://diffusion-policy.cs.columbia.edu/", type: "Paper" }
            ]
          },
          {
            id: "m-production-embedded",
            title: "Production Embedded (RTOS, STM32, PCBs)",
            level: "master",
            summary: "Design reliable, real-time, industrial-grade embedded robotics hardware and firmware.",
            whyItMatters: "Separates hobbyist prototypes from shippable commercial robotics products.",
            topics: [
              "STM32 / ARM Cortex-M bare-metal & HAL programming",
              "FreeRTOS / Zephyr RTOS (tasks, queues, deterministic timing)",
              "Industrial buses: CAN / CANopen / RS-485 / EtherCAT",
              "PCB design basics with KiCad (power regulation, protection, EMI)",
              "Safety watchdogs, OTA firmware updates & hardware-in-the-loop testing"
            ],
            handsOnProject: "Design a custom KiCad ESP32/STM32 motor-control carrier board with FreeRTOS firmware.",
            resources: [
              { title: "KiCad Official Getting Started", url: "https://docs.kicad.org/", type: "Docs" },
              { title: "FreeRTOS Mastering Guide (Free PDF)", url: "https://www.freertos.org/Documentation/00-Overview", type: "Book" }
            ]
          },
          {
            id: "m-research-oss",
            title: "Paper Implementation & Open-Source Mastery",
            level: "master",
            summary: "Read new arXiv papers, reproduce results in code, and contribute to major ecosystems.",
            whyItMatters: "Builds an undeniable public reputation that attracts top employers, investors, and collaborators.",
            topics: [
              "Reading robotics/AI papers (ICRA, IROS, CoRL, NeurIPS, CVPR)",
              "Reproducing algorithms cleanly in PyTorch / C++",
              "Contributing PRs to ROS 2, LeRobot, MuJoCo, or OpenCV",
              "Writing deep technical breakdowns & open-sourcing datasets/models"
            ],
            handsOnProject: "Reproduce one recent robotics/RL paper cleanly on GitHub with benchmarks and video.",
            resources: [
              { title: "Papers With Code", url: "https://paperswithcode.com/", type: "Docs" },
              { title: "arXiv Robotics (cs.RO)", url: "https://arxiv.org/list/cs.RO/recent", type: "Paper" }
            ]
          }
        ]
      },
      {
        id: "stage-5",
        title: "5. Earning & Career Execution",
        level: "career",
        summary: "Turn your skills into real money early—without waiting years to feel 'ready'.",
        whyItMatters: "Earning even your first $50–$500 validates market demand, funds your hardware kits, and accelerates your career.",
        topics: ["Proof-of-Work Portfolio", "Freelance & Prototypes", "Internships & Hackathons", "Career & Products"],
        handsOnProject: "Ship 3 polished GitHub projects with 30-second demo reels and pitch your first clients/internships.",
        resources: [
          { title: "Earning & Portfolio Playbook (Local Doc)", url: "./docs/03-earning-and-portfolio-playbook.md", type: "Doc" }
        ],
        children: [
          {
            id: "c-portfolio",
            title: "Proof-of-Work Portfolio (GitHub + Demo Videos)",
            level: "career",
            summary: "Show working results—never just a resume list of buzzwords.",
            whyItMatters: "One 30-second video of an AI driving a car or a robot tracking objects beats 10 certificates.",
            topics: [
              "Clean GitHub repos with GIF demos, architecture diagrams & setup steps",
              "Short progress demos on LinkedIn / YouTube / X",
              "This live GitHub Pages roadmap & public learning log"
            ],
            handsOnProject: "Record a 30s side-by-side clip of your AI Car learning from Episode 1 vs Episode 500.",
            resources: [
              { title: "GitHub Pages Docs", url: "https://docs.github.com/en/pages", type: "Docs" }
            ]
          },
          {
            id: "c-early-income",
            title: "Early Income (Months 3–9)",
            level: "career",
            summary: "Monetize intermediate Python, Vision, AI Automation, and ESP32 skills right away.",
            whyItMatters: "Builds client communication skills and pays for better hardware (sensors, Jetson, 3D printer).",
            topics: [
              "Freelance Computer Vision (YOLO object counting, OCR, CCTV analytics)",
              "Python AI automation & custom RAG/document workflows for SMBs",
              "ESP32 / Arduino IoT prototypes & firmware gigs",
              "AI & Robotics Hackathons + Kaggle competitions",
              "Paid internships at AI, IoT, drone, or automation startups"
            ],
            handsOnProject: "Package 1 reusable YOLO inspection demo to show prospective freelance clients.",
            resources: [
              { title: "Kaggle Competitions", url: "https://www.kaggle.com/competitions", type: "Platform" },
              { title: "Devpost Hackathons", url: "https://devpost.com/hackathons", type: "Platform" }
            ]
          },
          {
            id: "c-career-scale",
            title: "High-Income Career & Products (Year 1+)",
            level: "career",
            summary: "Target specialized engineering roles or build niche AI + hardware solutions.",
            whyItMatters: "Full-stack AI + Embedded + Robotics engineers sit at the top of engineering compensation.",
            topics: [
              "Roles: Robotics SWE, Computer Vision Engineer, Edge-AI / Firmware Engineer",
              "Target industries: Drones, Warehouse Automation, AgriTech, MedTech, Manufacturing QA",
              "Product path: Niche vision QA systems, smart IoT kits, developer tools, or robotics SaaS"
            ],
            handsOnProject: "Build an end-to-end niche prototype (e.g., camera-based defect counter or smart plant/farm monitor).",
            resources: [
              { title: "ROS Discourse Jobs", url: "https://discourse.openrobotics.org/c/jobs/15", type: "Platform" }
            ]
          }
        ]
      }
    ]
  },

  library: [
    // Books
    { title: "Mathematics for Machine Learning", author: "Deisenroth, Faisal, Ong", category: "Book", level: "beginner", free: true, url: "https://mml-book.github.io/", note: "Best free math foundation for AI/ML." },
    { title: "Hands-On Machine Learning with Scikit-Learn, Keras & TensorFlow", author: "Aurélien Géron", category: "Book", level: "beginner", free: false, url: "https://www.oreilly.com/library/view/hands-on-machine-learning/9781098125967/", note: "Gold standard practical ML book." },
    { title: "Dive into Deep Learning (d2l.ai)", author: "Zhang, Lipton, Li, Smola", category: "Book", level: "intermediate", free: true, url: "https://d2l.ai/", note: "Interactive PyTorch deep learning textbook." },
    { title: "Reinforcement Learning: An Introduction (2nd Ed.)", author: "Sutton & Barto", category: "Book", level: "intermediate", free: true, url: "http://incompleteideas.net/book/the-book-2nd.html", note: "The classic bible of RL—free PDF." },
    { title: "Making Embedded Systems (2nd Ed.)", author: "Elecia White", category: "Book", level: "intermediate", free: false, url: "https://www.oreilly.com/library/view/making-embedded-systems/9781098151539/", note: "Practical embedded architecture & firmware habits." },
    { title: "Modern Robotics: Mechanics, Planning, and Control", author: "Kevin Lynch & Frank Park", category: "Book", level: "advanced", free: true, url: "https://modernrobotics.northwestern.edu/", note: "Free textbook + video series on kinematics & control." },
    { title: "Probabilistic Robotics", author: "Thrun, Burgard, Fox", category: "Book", level: "advanced", free: false, url: "https://mitpress.mit.edu/9780262201629/probabilistic-robotics/", note: "Essential for Kalman Filters, localization & SLAM." },
    { title: "Mastering the FreeRTOS Real Time Kernel", author: "Richard Barry", category: "Book", level: "master", free: true, url: "https://www.freertos.org/Documentation/00-Overview", note: "Free official RTOS engineering guide." },

    // Courses
    { title: "Machine Learning Specialization", author: "Andrew Ng (DeepLearning.AI)", category: "Course", level: "beginner", free: true, url: "https://www.coursera.org/specializations/machine-learning-introduction", note: "Audit free on Coursera—clear ML intuition." },
    { title: "The Missing Semester of Your CS Education", author: "MIT", category: "Course", level: "beginner", free: true, url: "https://missing.csail.mit.edu/", note: "Linux shell, Git, debugging & command-line mastery." },
    { title: "Practical Deep Learning for Coders", author: "fast.ai", category: "Course", level: "intermediate", free: true, url: "https://course.fast.ai/", note: "Top-down, code-first deep learning." },
    { title: "Hugging Face Deep RL Course", author: "Hugging Face", category: "Course", level: "intermediate", free: true, url: "https://huggingface.co/learn/deep-rl-course/unit0/introduction", note: "Hands-on DQN, PPO, and robotics RL environments." },
    { title: "MIT 6.5940 — TinyML & Efficient Deep Learning", author: "Prof. Song Han (MIT)", category: "Course", level: "advanced", free: true, url: "https://hanlab.mit.edu/courses/2024-fall-65940", note: "Quantization, pruning & edge deployment." },
    { title: "MIT 6.8210 — Underactuated Robotics", author: "Prof. Russ Tedrake (MIT)", category: "Course", level: "advanced", free: true, url: "https://underactuated.mit.edu/", note: "Deep control theory, simulation & walking robots." },

    // YouTube Channels
    { title: "3Blue1Brown", author: "Grant Sanderson", category: "YouTube", level: "beginner", free: true, url: "https://www.youtube.com/@3blue1brown", note: "Unmatched visual intuition for linear algebra & neural nets." },
    { title: "Andrej Karpathy", author: "Andrej Karpathy", category: "YouTube", level: "intermediate", free: true, url: "https://www.youtube.com/@AndrejKarpathy", note: "Build backprop & GPT from scratch in Python." },
    { title: "Articulated Robotics", author: "Josh Newans", category: "YouTube", level: "advanced", free: true, url: "https://www.youtube.com/@ArticulatedRobotics", note: "Best practical ROS 2 + real robot build tutorials." },
    { title: "Cyrill Stachniss", author: "University of Bonn", category: "YouTube", level: "advanced", free: true, url: "https://www.youtube.com/@CyrillStachniss", note: "Gold-standard lectures on SLAM, Kalman filters & perception." },
    { title: "Phil's Lab", author: "Philip Salmony", category: "YouTube", level: "master", free: true, url: "https://www.youtube.com/@PhilsLab", note: "STM32, KiCad PCB design, DSP & real embedded engineering." },

    // Docs & Tools
    { title: "LearnCpp.com", author: "Community", category: "Site", level: "beginner", free: true, url: "https://www.learncpp.com/", note: "Best structured free modern C++ guide." },
    { title: "Seeing Theory (Brown University)", author: "Brown Univ.", category: "Site", level: "beginner", free: true, url: "https://seeing-theory.brown.edu/", note: "Interactive visual intuition for probability & statistics." },
    { title: "Kaggle Learn Micro-Courses", author: "Kaggle", category: "Site", level: "beginner", free: true, url: "https://www.kaggle.com/learn", note: "Free bite-sized Python, ML & Computer Vision practice." },
    { title: "Jay Alammar's Visual ML Blog", author: "Jay Alammar", category: "Site", level: "intermediate", free: true, url: "https://jalammar.github.io/", note: "Illustrated guides to Transformers, CNNs & Attention." },
    { title: "Chris Olah's Blog", author: "Christopher Olah", category: "Site", level: "intermediate", free: true, url: "https://colah.github.io/", note: "Classic visual intuition for neural networks & LSTMs." },
    { title: "Distill.pub", author: "ML Research Community", category: "Site", level: "intermediate", free: true, url: "https://distill.pub/", note: "Interactive, visual machine learning research articles." },
    { title: "Lil'Log (Lilian Weng)", author: "Lilian Weng", category: "Site", level: "advanced", free: true, url: "https://lilianweng.github.io/", note: "Deep technical writeups on RL, Agents, Diffusion & Robotics." },
    { title: "OpenAI Spinning Up in Deep RL", author: "OpenAI", category: "Site", level: "intermediate", free: true, url: "https://spinningup.openai.com/", note: "Clear free guide + clean code for Deep RL algorithms." },
    { title: "Hugging Face Learn", author: "Hugging Face", category: "Site", level: "intermediate", free: true, url: "https://huggingface.co/learn", note: "Free interactive courses on Deep RL, Vision, Agents & Robotics." },
    { title: "Random Nerd Tutorials (ESP32)", author: "Rui & Sara Santos", category: "Site", level: "intermediate", free: true, url: "https://randomnerdtutorials.com/projects-esp32/", note: "Clear wiring diagrams & code for every ESP32 sensor." },
    { title: "Automatic Addison", author: "Addison Sears-Collins", category: "Site", level: "advanced", free: true, url: "https://automaticaddison.com/", note: "Practical step-by-step ROS 2, Nav2 & SLAM tutorials." },
    { title: "PyTorch Official Docs & Tutorials", author: "PyTorch", category: "Reference", level: "intermediate", free: true, url: "https://pytorch.org/tutorials/", note: "Primary reference for GPU training & RL." },
    { title: "ROS 2 Jazzy Documentation", author: "Open Robotics", category: "Reference", level: "advanced", free: true, url: "https://docs.ros.org/en/jazzy/", note: "Official ROS 2 tutorials & API docs." },

    // GitHub Repositories
    { title: "AtsushiSakai/PythonRobotics", author: "GitHub Repo", category: "GitHub Repo", level: "beginner", free: true, url: "https://github.com/AtsushiSakai/PythonRobotics", note: "Pure Python algorithms for A*, RRT*, SLAM, EKF, PID & MPC." },
    { title: "karpathy/micrograd", author: "GitHub Repo", category: "GitHub Repo", level: "beginner", free: true, url: "https://github.com/karpathy/micrograd", note: "Tiny autograd engine in ~100 lines of Python to master backprop." },
    { title: "karpathy/nanoGPT", author: "GitHub Repo", category: "GitHub Repo", level: "intermediate", free: true, url: "https://github.com/karpathy/nanoGPT", note: "Minimal, readable Transformer/GPT implementation in PyTorch." },
    { title: "DLR-RM/stable-baselines3", author: "GitHub Repo", category: "GitHub Repo", level: "intermediate", free: true, url: "https://github.com/DLR-RM/stable-baselines3", note: "Clean, reliable PyTorch RL algorithms (DQN, PPO, SAC)." },
    { title: "Farama-Foundation/Gymnasium", author: "GitHub Repo", category: "GitHub Repo", level: "intermediate", free: true, url: "https://github.com/Farama-Foundation/Gymnasium", note: "Standard Python API for RL environments." },
    { title: "ultralytics/ultralytics", author: "GitHub Repo", category: "GitHub Repo", level: "intermediate", free: true, url: "https://github.com/ultralytics/ultralytics", note: "Fast YOLO object detection, segmentation & pose tracking." },
    { title: "espressif/esp-idf", author: "GitHub Repo", category: "GitHub Repo", level: "intermediate", free: true, url: "https://github.com/espressif/esp-idf", note: "Official C/C++ embedded framework for ESP32 chips." },
    { title: "google-deepmind/mujoco", author: "GitHub Repo", category: "GitHub Repo", level: "advanced", free: true, url: "https://github.com/google-deepmind/mujoco", note: "Fast open-source 3D physics engine for robotics & RL." },
    { title: "ros2/ros2", author: "GitHub Repo", category: "GitHub Repo", level: "advanced", free: true, url: "https://github.com/ros2/ros2", note: "Official Robot Operating System 2 core repository." },
    { title: "huggingface/lerobot", author: "GitHub Repo", category: "GitHub Repo", level: "master", free: true, url: "https://github.com/huggingface/lerobot", note: "Modern open-source library for real-world robot imitation learning." },
    { title: "kiloreux/awesome-robotics", author: "GitHub Repo", category: "GitHub Repo", level: "beginner", free: true, url: "https://github.com/kiloreux/awesome-robotics", note: "Curated index of robotics libraries, datasets & tools." },
    { title: "nhivp/Awesome-Embedded", author: "GitHub Repo", category: "GitHub Repo", level: "beginner", free: true, url: "https://github.com/nhivp/Awesome-Embedded", note: "Curated list of embedded systems, RTOS & MCU resources." },

    // Free Research Pages & Labs
    { title: "arXiv Robotics (cs.RO)", author: "arXiv Preprints", category: "Research", level: "advanced", free: true, url: "https://arxiv.org/list/cs.RO/recent", note: "Daily free robotics preprints directly from global labs." },
    { title: "arXiv Machine Learning (cs.LG)", author: "arXiv Preprints", category: "Research", level: "advanced", free: true, url: "https://arxiv.org/list/cs.LG/recent", note: "Latest free machine learning research papers." },
    { title: "arXiv Computer Vision (cs.CV)", author: "arXiv Preprints", category: "Research", level: "advanced", free: true, url: "https://arxiv.org/list/cs.CV/recent", note: "Latest free computer vision & perception papers." },
    { title: "Hugging Face Daily Papers", author: "Hugging Face", category: "Research", level: "intermediate", free: true, url: "https://huggingface.co/papers", note: "Curated trending AI & robotics papers with community notes." },
    { title: "OpenReview", author: "OpenReview.net", category: "Research", level: "master", free: true, url: "https://openreview.net/", note: "Free peer-reviewed papers & reviews for ICLR, CoRL & NeurIPS." },
    { title: "Google DeepMind Research", author: "Google DeepMind", category: "Research", level: "advanced", free: true, url: "https://deepmind.google/research/", note: "Cutting-edge RL, MuJoCo & Robotics research articles." },
    { title: "UC Berkeley BAIR Blog", author: "UC Berkeley", category: "Research", level: "advanced", free: true, url: "https://bair.berkeley.edu/blog/", note: "Accessible research blog from a top global RL & robotics lab." },
    { title: "Stanford AI Lab (SAIL) Blog", author: "Stanford University", category: "Research", level: "advanced", free: true, url: "https://ai.stanford.edu/blog/", note: "Robotics manipulation, vision & foundation model research." },
    { title: "MIT CSAIL Research", author: "MIT", category: "Research", level: "advanced", free: true, url: "https://www.csail.mit.edu/research", note: "AI, autonomy & robotics breakthroughs from MIT." },
    { title: "ETH Zurich Robotic Systems Lab (RSL)", author: "ETH Zurich", category: "Research", level: "master", free: true, url: "https://rsl.ethz.ch/", note: "World-leading legged locomotion & field robotics research." }
  ]
};
