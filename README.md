# ⚙️ Ankit Jha — Autonomous Systems & Robotics Portfolio

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-black?style=for-the-badge&logo=three.js&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-black?style=for-the-badge&logo=framer&logoColor=blue)

> **"Engineering reliable autonomous systems by bridging software intelligence with mechanical capability."**

### 📌 Repository Description

Ankitjhaportolio — Interactive Engineering Portfolio featuring dual-mode 3D WebGL environments, dynamic UI layouts, and 10+ hardware/software project showcases built with React 18, Vite, TypeScript, Three.js & Tailwind CSS.

---

### 🌌 Overview

This repository contains the source code for my interactive engineering portfolio. It is designed to provide a clean, responsive, and immersive web experience to highlight the hardware, embedded systems, and software platforms I have developed. Built with a modern React and Vite stack, the application leverages 3D WebGL elements and fluid, algorithmic animations to present technical data, project architectures, and academic achievements in a highly professional, dual-theme format.

**Live site:** https://portfolio-website-seven-drab-76.vercel.app/

---

### ⚡ Core Features

- **🌐 3D Interactive WebGL Canvases:** Embedded Three.js / React Three Fiber environments featuring interactive robotic components and technical data nodes that track cursor telemetry.
- **🌗 Dual-Theme Architecture:** Seamless algorithmic switching between Sci-Fi Dark Mode (deep space technical aesthetic) and Clinical Light Mode (clean research lab aesthetic).
- **📁 10+ Engineering Project Showcases:**
  - **Forge:** Autonomous local AI agent for secure codebase editing (standalone executable, local LLMs).
  - **CodeChat:** Privacy-focused secure AI chat ecosystem for team codebases.
  - **Aerogaurd:** Tactical space intelligence system transforming orbital telemetry for disaster management.
  - **Ecogaurd:** AI-driven smart city predictive pollution platform.
  - **NeuroMentor:** EEG-based student mental health monitoring headset & companion software.
  - **Precision Kinematic HMI:** Low-latency Python/MediaPipe index-finger tracking for ROS2 robotic arms.
  - **AI Enabled Aeroponics Tower:** Fully automated, AI-monitored closed-loop botanical growth system.
  - **AI Fall Detector:** Real-time emergency response device utilizing haptic and audio-cues.
  - **Competitive Robotics Architecture:** Custom rovers (soccer, racing, sumo) featuring strict forward-only line-following algorithms.
  - **LiteWing ESP32 Drone Platform:** Custom drone hardware and firmware architecture utilized for instructional workshops.
- **📜 Verified Academic & Professional CV:** Detailed breakdown of B.E. Automation & Robotics standing at VESIT (CGPA 9.32), technical skills matrix, and elite internship history (PathX, Hydralite PVT Ltd, Acceluss Robotics).
- **🏆 Competition Achievements Highlights:** 4th Place at ROC 2025 (IIT Delhi), 2nd Place at VES HackIt, and 2nd Place at HackAiThon.
- **🎛️ Dynamic Expandable UI:** Fluid `<motion.layout>` cards that seamlessly expand from thumbnails into comprehensive technical breakdowns.

---

### 🛠️ Tech Stack

- **Framework:** React 19 + Vite + TanStack Start
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **3D Graphics:** Three.js, React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`)
- **Animations:** Framer Motion, Lenis (Smooth Scrolling)
- **Forms & Logic:** React Hook Form, Zod, Supabase
- **Icons:** Lucide React / React Icons

---

### 🚀 Quickstart & Local Setup

```bash
# 1. Clone the repository
git clone https://github.com/AnkitJha04/My-Portfolio-Website.git

# 2. Navigate to project folder
cd ankitjhaportfolio

# 3. Install dependencies
npm install
# or: bun install

# 4. Set up environment variables
cp .env.example .env
# Edit .env with your Supabase URL, publishable key, and SMTP app password

# 5. Start local development server
npm run dev
```

### ☁️ Deploy on Vercel

1. Push this repo to GitHub (keep `.env` out of git — it is listed in `.gitignore`).
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Keep the framework preset as **TanStack Start** (do not set it to Other / null).
4. Add these environment variables in the Vercel project settings (**Production** + **Preview**), then **redeploy**:

| Name                            | Value                                   |
| ------------------------------- | --------------------------------------- |
| `SUPABASE_URL`                  | your project URL                        |
| `SUPABASE_PUBLISHABLE_KEY`      | your publishable key                    |
| `VITE_SUPABASE_URL`             | same as `SUPABASE_URL`                  |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | same as `SUPABASE_PUBLISHABLE_KEY`      |
| `SMTP_HOST`                     | `smtp.gmail.com`                        |
| `SMTP_PORT`                     | `465` (use `587` locally if you prefer) |
| `SMTP_USER`                     | `ankitjha2707@gmail.com`                |
| `SMTP_PASS`                     | Google App Password for that mailbox    |
| `MAIL_FROM`                     | `ankitjha2707@gmail.com`                |
| `MAIL_TO`                       | `ankitjha2707@gmail.com`                |

5. Deploy. Nitro detects Vercel and emits the serverless output automatically.
