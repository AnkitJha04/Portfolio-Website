# Ankit Jha Portfolio

create a website for my portfolio from scratch with only reffering to the uploaded prompt as following :-

**Role & Objective:**
You are an award-winning UI/UX Designer, Senior Full-Stack Engineer, React Architect, and Three.js Specialist. Your objective is to architect and develop an EXTREMELY PROFESSIONAL, elite-tier portfolio website for a Robotics and Autonomous Systems Engineer.

This website must rival the digital experiences of Apple, SpaceX, Boston Dynamics, and OpenAI. It is NOT a standard student portfolio; it is a premium showcase for a high-level builder and researcher.

**Reference Material:**
Strictly follow the design system, layout, and visual hierarchy presented in the reference file `image_adcf15.jpg`. The aesthetic is "Cyber-Futuristic, Immersive, and Engineering-Focused."

**Technology Stack:**

- **Core:** Next.js 14+ (App Router), React 18, TypeScript.
- **Styling:** Tailwind CSS (with custom utility classes for glassmorphism).
- **Animation:** Framer Motion (page transitions, micro-interactions), GSAP (complex scroll sequences), Lenis (smooth scrolling).
- **3D Environment:** Three.js, React Three Fiber (R3F), `@react-three/drei`.
- **Forms & Logic:** React Hook Form, Zod, EmailJS.
- **Icons & Typography:** React Icons, Google Fonts (Space Grotesk for headings, Inter for body).
- **Deployment:** Vercel optimized (include `next.config.mjs` optimized for images and WebGL).
**Visual Identity & Theming:**

- **Dual Theme Support:** Implement a seamless, animated toggle between Dark and Light modes. User preference must persist.
- **Dark Theme (Default):** Deep space background (`#0A0F1F`), glass panels (`#111827` with low opacity), neon accents (`#3B82F6` and `#7C3AED`), and stark white typography.
- **Light Theme:** Clean white background (`#FFFFFF`), subtle technical grid overlays, off-white panels (`#F7F9FC`), and sharp blue accents (`#2563EB`).
- **UI Components:** Utilize heavy glassmorphism, glowing geometric lines, sharp tech-inspired edges, custom particle cursors, and magnetic button hover effects.
**Asset & Media Directives (Logo, 3D, Images):**

- **Logo:** Create a sleek, CSS/SVG-based dynamic logo. It should feature a minimalist geometric "A" and "J" intertwined with a digital circuit or robotic joint motif.
- **3D Assets:** Use `@react-three/drei` to render 3D elements. For the hero section, implement a floating, rotating highly-detailed robotic arm or drone (use Drei's `useGLTF` pointing to a premium free model URL, or build a complex generative geometric core using Three.js primitives if a model is unavailable). Include post-processing (Bloom, Chromatic Aberration).
- **Images:** Where project images are required, use Unsplash source URLs with specific technical keywords (e.g., `[https://source.unsplash.com/random/800x600/?robotics,circuit,drone](https://source.unsplash.com/random/800x600/?robotics,circuit,drone)`). Include comments in the code with exact Midjourney prompts for the user to generate their own assets later (e.g., *"Prompt: Cinematic macro photography of a glowing ESP32 circuit board, neon blue traces, dark lab background, 8k, Unreal Engine 5"*).
**Global Data Configuration (`data/portfolio.ts`):**
Create a central data file using this exact information:

- **Name:** ANKIT JHA
- **Tagline:** Automation & Robotics Engineer | Autonomous Systems Architect
- **Bio:** "I build the future. I am an Automation & Robotics Engineering student (VESIT, Graduating May 2027) specializing in the intersection of autonomous systems, embedded AI, and advanced kinematics. From architecting custom PCB hardware and drone flight controllers to developing large-scale machine learning models for perception and control, I build end-to-end intelligent systems that solve real-world problems."
- **Contact Info:**

- Phone: +91 9867029717
- Email: ankitjha2707@gmail.com
- GitHub: [https://github.com/AnkitJha04](https://github.com/AnkitJha04)
- LinkedIn: [https://www.linkedin.com/in/ankitjha2707/](https://www.linkedin.com/in/ankitjha2707/)
- Location: Navi Mumbai, Maharashtra, India
**Page Specifications:**

**1. Hero / Home Section**

- **Environment:** Full-screen R3F Canvas with a floating digital grid, glowing particle system, and a central interactive 3D model (Robotic Arm/Drone).
- **Overlay:** Massive, bold typography: "ANKIT JHA". Subtitles with a mechanical typing effect.
- **Stats Bar:** "9.32 CGPA | 1.5+ Years Experience | 02 Papers in Progress | 50+ Projects".
- **Navigation:** Floating, glassmorphic bottom or side dock.
**2. About & Interactive Resume Page**

- **Overview:** A highly interactive, readable page that doubles as a digital CV. Include a "Download PDF Resume" button (triggering a print/download function).
- **Skills Matrix (Categorized):**

- *Hardware:* KiCAD, ESP32, STM32, FPGA, Verilog, Embedded C, Raspberry Pi, 3D Printing, Laser Cutting.
- *Software:* Python, C/C++, C#, ROS2, Dart, MATLAB, GNU Octave, Docker.
- *AI/ML:* OpenCV, MediaPipe, Local LLMs (Ollama), Deep Learning, NLP, TensorFlow.
- *Design/CAD:* Fusion360, AutoCAD, Blender 3D, Onshape, FreeCAD.
- **Education:** B.E. at VESIT. Highlight roles: First Year CR, Technical Officer & Graphics Co-ordinator at ISA VESIT, Hackathon Hardware Committee.
**3. Experience (Scroll-Linked Timeline)**

- **PathX:** Founding Hardware Intern (Summer 2024). Architected end-to-end drone infrastructure for logistics/defense. Built backend evaluation pipelines using FastAPI and Docker.
- **Prosmart Concepts:** Hardware R&D Intern (7 Months). Led development of a medical-grade Light Therapy device integrating quad-band LEDs and ultrasonic sensors.
- **Acceluss Robotics:** Robotics Software Intern (2024). Engineered dual-software cobot control interfaces (Jog, Blockly, Script) and a 3D workspace teleoperation system using single-camera fingertip tracking.
- **Independent Consultant:** (Present). Delivering custom AI, computer vision, and embedded systems solutions for global clients.
**4. Featured Systems (Projects Page)**

- *Implement these as massive, expansive cards with hover-video or 3D tilt effects.*
- **LiteWing ESP32 Autonomous Drone:** Custom UAV with bespoke KiCad PCB layout. Programmed using custom-built flight control firmware entirely from scratch.
- **Forge - Local AI Artificer:** Autonomous coding agent for offline codebase refactoring. Built as a secure, standalone executable utilizing local LLMs.
- **Neuro-Cognitive Tracking System:** EEG-based platform tracking mental focus. Integrates AI audio transcription and a multitasking intelligent voice assistant.
- **AgriVision Automation:** Automated farming assistant utilizing deep learning to track crop health, freshness, and diseases in real-time.
- **Precision Kinematic HMI:** Low-latency human-machine interface for tracking index fingers using Python and MediaPipe for ROS2 robotic arm integration.
- **ROC 2025 Kinematics Engine:** C# physics engine generating real-time torque heatmaps and reachability analysis for multi-link robotic arms.
**5. Research & Achievements Page**

- **Papers:** "Triphibious Robotics" (Multi-domain Mobility & Control) and "EEG-Based Mental Analysis" (Human-Machine Interaction & Signal Processing).
- **Awards Grid:**

- 4th Place - ROC 2025 National Robotics Hackathon (IIT Delhi).
- Top 50 National Finalist (out of 300+) - KJ Somaiya Hackathon.
- 2nd Place - HackAiThon (AQI Prediction Engine).
- 2nd Place - VES Hack It (Intercollege Hackathon).
- Finalist - Invictus Hackathon (AstroView Space & Climate Engine).
**6. Contact Page**

- **Layout:** A stunning glassmorphic split-screen. Left side: 3D interactive globe marking Navi Mumbai. Right side: The contact form.
- **Functionality:** Form fields (Name, Email, Subject, Message) connected to EmailJS.
- **Information:** Neatly display the Phone, Email, GitHub, and LinkedIn links with animated hover states.
**Execution & Output Directives:**

- **NO PLACEHOLDERS:** Do not generate "Lorem Ipsum". Use the exact data provided.
- **COMPLETE CODEBASE:** Generate the full project structure. Include `package.json`, layout files, routing (`app/page.tsx`, etc.), components, utilities, and configuration files.
- **MODULARITY:** Break down the code into highly reusable components (`/components/ui`, `/components/sections`, `/components/3d`).
- **QUALITY:** The code must be clean, typed, and production-ready. Do not truncate files. Take as many output tokens as necessary to deliver a flawless, deployable Next.js application.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://ankitjhaportfolio.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/fd210e58-590d-4ee9-9d20-0b5e2b8e6ddf).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
