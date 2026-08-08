export const profile = {
  name: "ANKIT JHA",
  firstName: "ANKIT",
  lastName: "JHA",
  tagline: "Automation & Robotics Engineer | Autonomous Systems Architect",
  roles: [
    "Automation & Robotics Engineer",
    "Autonomous Systems Architect",
    "Embedded AI Developer",
    "Hardware & PCB Designer",
  ],
  bio: "I build the future. I am an Automation & Robotics Engineering student (VESIT, Graduating May 2027) specializing in the intersection of autonomous systems, embedded AI, and advanced kinematics. From architecting custom PCB hardware and drone flight controllers to developing large-scale machine learning models for perception and control, I build end-to-end intelligent systems that solve real-world problems.",
  contact: {
    phone: "+91 9867029717",
    email: "ankitjha2707@gmail.com",
    github: "https://github.com/AnkitJha04",
    linkedin: "https://www.linkedin.com/in/ankitjha2707/",
    location: "Navi Mumbai, Maharashtra, India",
  },
} as const;

export const stats = [
  { value: "9.32", label: "CGPA" },
  { value: "1.5+", label: "Years Experience" },
  { value: "02", label: "Papers in Progress" },
  { value: "50+", label: "Projects" },
] as const;

export const skillMatrix = [
  {
    category: "Hardware",
    code: "HW",
    items: [
      "KiCAD",
      "ESP32",
      "STM32",
      "FPGA",
      "Verilog",
      "Embedded C",
      "Raspberry Pi",
      "3D Printing",
      "Laser Cutting",
    ],
  },
  {
    category: "Software",
    code: "SW",
    items: ["Python", "C/C++", "C#", "ROS2", "Dart", "MATLAB", "GNU Octave", "Docker"],
  },
  {
    category: "AI / ML",
    code: "AI",
    items: [
      "OpenCV",
      "MediaPipe",
      "Local LLMs (Ollama)",
      "Deep Learning",
      "NLP",
      "TensorFlow",
    ],
  },
  {
    category: "Design / CAD",
    code: "CAD",
    items: ["Fusion360", "AutoCAD", "Blender 3D", "Onshape", "FreeCAD"],
  },
] as const;

export const education = {
  degree: "B.E. Automation & Robotics Engineering",
  institution: "Vivekanand Education Society's Institute of Technology (VESIT)",
  period: "Graduating May 2027",
  cgpa: "9.32 CGPA",
  roles: [
    "First Year Class Representative",
    "Technical Officer — ISA VESIT",
    "Graphics Co-ordinator — ISA VESIT",
    "Hackathon Hardware Committee",
  ],
} as const;

export type ExperienceEntry = {
  company: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

export const experience: ExperienceEntry[] = [
  {
    company: "PathX",
    role: "Founding Hardware Intern",
    period: "Summer 2024",
    summary:
      "Architected end-to-end drone infrastructure for logistics and defense applications.",
    highlights: [
      "Architected end-to-end drone infrastructure for logistics and defense.",
      "Built backend evaluation pipelines using FastAPI and Docker.",
      "Owned hardware selection, bring-up and airframe validation as founding hardware hire.",
    ],
    stack: ["Drones", "FastAPI", "Docker", "Flight Hardware"],
  },
  {
    company: "Prosmart Concepts",
    role: "Hardware R&D Intern",
    period: "7 Months",
    summary:
      "Led development of a medical-grade Light Therapy device from concept to validation.",
    highlights: [
      "Led development of a medical-grade Light Therapy device.",
      "Integrated quad-band LED arrays with precise driver control.",
      "Implemented ultrasonic sensing for distance-safe dosage control.",
    ],
    stack: ["Embedded C", "PCB Design", "Sensors", "Medical Devices"],
  },
  {
    company: "Acceluss Robotics",
    role: "Robotics Software Intern",
    period: "2024",
    summary:
      "Engineered dual-software cobot control interfaces and camera-based teleoperation.",
    highlights: [
      "Engineered dual-software cobot control interfaces (Jog, Blockly, Script).",
      "Built a 3D workspace teleoperation system using single-camera fingertip tracking.",
      "Bridged perception output to real-time manipulator control.",
    ],
    stack: ["Robotics", "Computer Vision", "Cobots", "Teleoperation"],
  },
  {
    company: "Independent Consultant",
    role: "AI, Vision & Embedded Systems",
    period: "Present",
    summary:
      "Delivering custom AI, computer vision, and embedded systems solutions for global clients.",
    highlights: [
      "Custom AI and computer vision deployments for global clients.",
      "Embedded systems design from schematic to firmware.",
      "End-to-end delivery: research, prototype, production hand-off.",
    ],
    stack: ["AI", "Computer Vision", "Embedded", "Consulting"],
  },
];

export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  /**
   * Midjourney prompt to generate a bespoke asset for this system.
   */
  midjourneyPrompt: string;
  image: string;
};

export const projects: Project[] = [
  {
    id: "litewing",
    title: "LiteWing ESP32 Autonomous Drone",
    category: "Aerial Autonomy",
    description:
      "Custom UAV with a bespoke KiCad PCB layout, programmed using custom-built flight control firmware written entirely from scratch.",
    tags: ["ESP32", "KiCAD", "Flight Firmware", "Control Theory"],
    // Prompt: Cinematic macro photography of a custom ESP32 drone flight controller PCB, neon blue traces, carbon fibre airframe, dark lab background, 8k, Unreal Engine 5
    midjourneyPrompt:
      "Cinematic macro photography of a custom ESP32 drone flight controller PCB, neon blue traces, carbon fibre airframe, dark lab background, 8k, Unreal Engine 5",
    image: "https://source.unsplash.com/random/1200x800/?drone,circuit",
  },
  {
    id: "forge",
    title: "Forge — Local AI Artificer",
    category: "Autonomous Agents",
    description:
      "Autonomous coding agent for offline codebase refactoring, built as a secure, standalone executable utilizing local LLMs.",
    tags: ["Local LLMs", "Ollama", "Python", "Developer Tools"],
    // Prompt: Dark futuristic terminal interface forging code, molten blue light, holographic UI panels, cinematic, 8k, Unreal Engine 5
    midjourneyPrompt:
      "Dark futuristic terminal interface forging code, molten blue light, holographic UI panels, cinematic, 8k, Unreal Engine 5",
    image: "https://source.unsplash.com/random/1200x800/?code,server",
  },
  {
    id: "neuro",
    title: "Neuro-Cognitive Tracking System",
    category: "Human-Machine Interface",
    description:
      "EEG-based platform tracking mental focus, integrating AI audio transcription and a multitasking intelligent voice assistant.",
    tags: ["EEG", "Signal Processing", "NLP", "Voice AI"],
    // Prompt: Cinematic shot of an EEG headset with glowing neural signal visualisation, deep space blue lab, volumetric light, 8k, Unreal Engine 5
    midjourneyPrompt:
      "Cinematic shot of an EEG headset with glowing neural signal visualisation, deep space blue lab, volumetric light, 8k, Unreal Engine 5",
    image: "https://source.unsplash.com/random/1200x800/?brain,neuroscience",
  },
  {
    id: "agrivision",
    title: "AgriVision Automation",
    category: "Applied Deep Learning",
    description:
      "Automated farming assistant utilizing deep learning to track crop health, freshness, and diseases in real-time.",
    tags: ["TensorFlow", "OpenCV", "Edge AI", "Agritech"],
    // Prompt: Autonomous agricultural robot scanning crops with laser grid, dusk lighting, cinematic realism, 8k, Unreal Engine 5
    midjourneyPrompt:
      "Autonomous agricultural robot scanning crops with laser grid, dusk lighting, cinematic realism, 8k, Unreal Engine 5",
    image: "https://source.unsplash.com/random/1200x800/?agriculture,technology",
  },
  {
    id: "kinematic-hmi",
    title: "Precision Kinematic HMI",
    category: "Perception & Control",
    description:
      "Low-latency human-machine interface tracking index fingers using Python and MediaPipe for ROS2 robotic arm integration.",
    tags: ["MediaPipe", "ROS2", "Python", "Teleoperation"],
    // Prompt: Human hand controlling a robotic arm through glowing motion-tracking skeleton overlay, dark studio, neon blue, 8k, Unreal Engine 5
    midjourneyPrompt:
      "Human hand controlling a robotic arm through glowing motion-tracking skeleton overlay, dark studio, neon blue, 8k, Unreal Engine 5",
    image: "https://source.unsplash.com/random/1200x800/?robot,hand",
  },
  {
    id: "roc-kinematics",
    title: "ROC 2025 Kinematics Engine",
    category: "Simulation",
    description:
      "C# physics engine generating real-time torque heatmaps and reachability analysis for multi-link robotic arms.",
    tags: ["C#", "Kinematics", "Simulation", "Heatmaps"],
    // Prompt: Technical 3D visualisation of a robotic arm reachability heatmap, violet and blue gradient volumetric cloud, dark grid floor, 8k
    midjourneyPrompt:
      "Technical 3D visualisation of a robotic arm reachability heatmap, violet and blue gradient volumetric cloud, dark grid floor, 8k",
    image: "https://source.unsplash.com/random/1200x800/?robotics,industrial",
  },
];

export const papers = [
  {
    title: "Triphibious Robotics",
    field: "Multi-domain Mobility & Control",
    status: "In Progress",
    abstract:
      "Locomotion and control architecture for a platform operating across land, water and air domains with unified state estimation.",
  },
  {
    title: "EEG-Based Mental Analysis",
    field: "Human-Machine Interaction & Signal Processing",
    status: "In Progress",
    abstract:
      "Focus and cognitive-load classification from EEG signals, applied to adaptive human-machine interfaces.",
  },
] as const;

export const awards = [
  {
    place: "4th Place",
    title: "ROC 2025 National Robotics Hackathon",
    detail: "IIT Delhi",
  },
  {
    place: "Top 50",
    title: "KJ Somaiya Hackathon",
    detail: "National Finalist out of 300+ teams",
  },
  {
    place: "2nd Place",
    title: "HackAiThon",
    detail: "AQI Prediction Engine",
  },
  {
    place: "2nd Place",
    title: "VES Hack It",
    detail: "Intercollege Hackathon",
  },
  {
    place: "Finalist",
    title: "Invictus Hackathon",
    detail: "AstroView Space & Climate Engine",
  },
] as const;

export const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/experience", label: "Experience" },
  { to: "/projects", label: "Systems" },
  { to: "/research", label: "Research" },
  { to: "/contact", label: "Contact" },
] as const;