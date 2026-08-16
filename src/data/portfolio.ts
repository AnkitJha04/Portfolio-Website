import litewingImg from "@/assets/litewing.jpg";
import mcuImg from "@/assets/workshop-mcu.jpg";
import forgeImg from "@/assets/forge.jpg";
import neuroImg from "@/assets/neuro.jpg";
import agrivisionImg from "@/assets/agrivision.jpg";
import hmiImg from "@/assets/hmi.jpg";
import kinematicsImg from "@/assets/kinematics.jpg";
import codechatImg from "@/assets/codechat.jpg";
import astroviewImg from "@/assets/astroview.jpg";
import ecoguardImg from "@/assets/ecoguard.jpg";
import falldetectorImg from "@/assets/falldetector.jpg";

export const profile = {
  name: "ANKIT JHA",
  firstName: "ANKIT",
  lastName: "JHA",
  tagline: "Automation & Robotics Engineer | Autonomous Systems Architect",
  roles: [
    "Automation & Robotics Engineer",
    "Building Autonomous Systems",
    "Architecting the Future",
  ],
  bio: "As an Automation & Robotics Engineering student, my work is driven by the challenge of translating digital intelligence into physical execution. I specialize in full-stack hardware and software development, engineering everything from custom PCBs and low-latency kinematic controls to deploying localized large language models. My mission is to build the autonomous tools and resilient systems that will drive the next generation of technological progress.",
  contact: {
    phone: "+91 9867029717",
    email: "ankitjha2707@gmail.com",
    academicEmail: "2023.ankitkumar.jha@ves.ac.in",
    github: "https://github.com/AnkitJha04",
    linkedin: "https://www.linkedin.com/in/ankitjha2707/",
    fiverr: "https://www.fiverr.com/s/8zbbZy4",
    cults3d: "https://cults3d.com/@ankitjha",
    location: "Navi Mumbai, Maharashtra, India",
  },
} as const;

export const stats = [
  { value: "9.32", label: "Current CGPA" },
  { value: "4", label: "Internships" },
  { value: "02", label: "Papers in Progress" },
  { value: "10+", label: "Systems Built" },
] as const;

export const skillMatrix = [
  {
    category: "Hardware",
    code: "HW",
    items: [
      "KiCAD",
      "ESP32",
      "STM32",
      "Embedded C",
      "Raspberry Pi",
      "3D Printing",
      "Laser Cutting",
    ],
  },
  {
    category: "Software",
    code: "SW",
    items: ["Python", "C/C++", "Dart", "MATLAB", "Docker"],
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
  major: "Automation & Robotics Engineering",
  minor: "Artificial Intelligence & Machine Learning (AIML)",
  institution: "Vivekanand Education Society's Institute of Technology (VESIT)",
  period: "Graduating May 2027",
  cgpa: "9.32 CGPA",
  semesters: [
    { term: "Sem 1", sgpi: 9.45 },
    { term: "Sem 2", sgpi: 8.59 },
    { term: "Sem 3", sgpi: 9.8 },
    { term: "Sem 4", sgpi: 9.52 },
    { term: "Sem 5", sgpi: 9.05 },
    { term: "Sem 6", sgpi: 9.5 },
  ],
  timeline: [
    {
      title: "B.E. Automation and Robotics",
      place: "VESIT, Mumbai",
      period: "Graduating May 2027",
      detail: "Major in Automation & Robotics with a minor in AIML. Current CGPA 9.32 across six completed semesters.",
    },
    {
      title: "Higher Secondary (12th), CBSE",
      place: "Apeejay School, Nerul",
      period: "Class XII",
      detail: "80% aggregate.",
    },
    {
      title: "Secondary (10th), ICSE",
      place: "Ryan International School, Nerul",
      period: "Class X",
      detail: "85% aggregate.",
    },
  ],
  leadership: [
    "Class Representative — 1 year",
    "ISA Student Council — Graphics Coordinator, 1 year",
    "ISA Student Council — Jr. Technical Head, 1 year",
  ],
} as const;

export type ExperienceLink = {
  label: string;
  href: string;
};

export type ExperienceEntry = {
  id: string;
  company: string;
  role: string;
  period: string;
  oneLiner: string;
  detail: string;
  stack: string[];
  links?: ExperienceLink[];
};

export const experience: ExperienceEntry[] = [
  {
    id: "pathx",
    company: "PathX",
    role: "Founding Hardware Intern",
    period: "Jun 2026 – Present",
    oneLiner: "Architecting end-to-end hardware infrastructure.",
    detail:
      "Architecting end-to-end hardware infrastructure and foundational systems as the founding hardware hire.",
    stack: ["Hardware Architecture", "Systems Bring-up"],
  },
  {
    id: "hydralite",
    company: "Hydralite PVT Ltd",
    role: "Electronics MedTech Project Intern",
    period: "Dec 2025 – Jun 2026",
    oneLiner: "Hardware solutions for medical applications.",
    detail:
      "Engineered advanced hardware solutions for medical applications.",
    stack: ["Embedded", "PCB Design", "Sensors", "MedTech"],
  },
  {
    id: "acceluss",
    company: "Acceluss Robotics",
    role: "Robotics Software Intern",
    period: "Aug 2025 – Jan 2026",
    oneLiner: "Robotic arm control via vision, telemetry and kinematics.",
    detail:
      "Developed precise robotic arm control software utilizing single-camera computer vision, api calling, telemetry, and intricate kinematics.",
    stack: ["Computer Vision", "Kinematics", "Telemetry", "Robotics"],
  },
  {
    id: "younity",
    company: "Younity.in",
    role: "Business Strategy Intern",
    period: "Aug 2024 – Sep 2024",
    oneLiner: "Business development strategy execution.",
    detail: "Executed business development strategies; earned CSR Certificate.",
    stack: ["Strategy", "Business Development"],
  },
  {
    id: "freelance-hardware",
    company: "Cults3D / Fiverr",
    role: "PCB Design & 3D CAD Freelancer",
    period: "Ongoing",
    oneLiner: "Custom PCB layouts and production-ready 3D CAD models for global clients.",
    detail:
      "Freelancing on Cults3D and Fiverr — delivering KiCAD PCB designs (schematic capture, layout, DRC) and 3D CAD models in Fusion 360 and Onshape for enclosures, mechanical parts, and printable assets.",
    stack: ["KiCAD", "Fusion 360", "Onshape", "PCB Design", "3D CAD"],
    links: [
      { label: "Fiverr", href: profile.contact.fiverr },
      { label: "Cults3D", href: profile.contact.cults3d },
    ],
  },
  {
    id: "freelance",
    company: "Freelance / Fiverr",
    role: "Autonomous & AI Solutions",
    period: "Ongoing",
    oneLiner: "Custom autonomous and AI solutions for global clients.",
    detail:
      "Actively delivering custom autonomous and AI solutions for global clients, from research and prototyping through to hand-off.",
    stack: ["AI", "Computer Vision", "Embedded"],
    links: [{ label: "Fiverr", href: profile.contact.fiverr }],
  },
];

export type Project = {
  id: string;
  title: string;
  group: "Software Systems" | "Hardware & Embedded";
  oneLiner: string;
  detail: string;
  tags: string[];
  image: string;
};

export const projects: Project[] = [
  {
    id: "forge",
    title: "Forge",
    group: "Software Systems",
    oneLiner: "Autonomous local agent for secure codebase editing.",
    detail:
      "Inspired by Cursor, Forge is a highly secure code editing agent. Engineered as a strict standalone build with no virtual environment (venv) overhead, featuring a custom logo. It utilizes fully offline local LLMs configured to guarantee full, comprehensive responses (eliminating single-character generation bugs) for ultimate data privacy.",
    tags: ["Local LLMs", "Ollama", "Python", "Developer Tools"],
    image: forgeImg,
  },
  {
    id: "codechat",
    title: "CodeChat",
    group: "Software Systems",
    oneLiner: "Secure AI chat model ecosystem for team codebases.",
    detail:
      "A privacy-focused system tailored for engineering teams to securely explain, query, and collaborate on complex codebases locally.",
    tags: ["Local LLMs", "Privacy", "Developer Tools"],
    image: codechatImg,
  },
  {
    id: "astroview",
    title: "Aerogaurd",
    group: "Software Systems",
    oneLiner: "Tactical space intelligence and climate telemetry system.",
    detail:
      "Transforms raw orbital telemetry into actionable insights for disaster management, precision agriculture, and public education.",
    tags: ["Telemetry", "Data Visualisation", "Python"],
    image: astroviewImg,
  },
  {
    id: "ecoguard",
    title: "Ecogaurd",
    group: "Software Systems",
    oneLiner: "AI-driven smart city predictive pollution platform.",
    detail:
      "Predicts air pollution 12 hours in advance based on environmental conditions. Automatically triggers preventative actions like traffic rerouting and dust suppression.",
    tags: ["Machine Learning", "Smart City", "Forecasting"],
    image: ecoguardImg,
  },
  {
    id: "kinematic-hmi",
    title: "Precision Kinematic HMI",
    group: "Hardware & Embedded",
    oneLiner: "Real-time human-machine interface for robotic tracking.",
    detail:
      "Engineered strictly with Python and MediaPipe for low-latency index-finger tracking, entirely bypassing web-based alternatives for direct robotic arm integration.",
    tags: ["MediaPipe", "Python", "Teleoperation"],
    image: hmiImg,
  },
  {
    id: "aeroponics",
    title: "AI Enabled Aeroponics Tower",
    group: "Hardware & Embedded",
    oneLiner: "Fully automated, AI-monitored botanical growth tower.",
    detail:
      "Closed-loop system that autonomously grows, maintains, and harvests plants, utilizing AI for real-time health monitoring.",
    tags: ["AI", "Automation", "Agritech"],
    image: agrivisionImg,
  },
  {
    id: "neuromentor",
    title: "NeuroMentor",
    group: "Hardware & Embedded",
    oneLiner: "EEG-based student mental health and focus tracking.",
    detail:
      "Hardware headset monitoring cognitive focus via EEG, accompanied by a study support app.",
    tags: ["EEG", "Signal Processing", "Embedded"],
    image: neuroImg,
  },
  {
    id: "fall-detector",
    title: "AI Fall Detector",
    group: "Hardware & Embedded",
    oneLiner: "Haptic and audio-cue enabled emergency response device.",
    detail:
      "Detects falls, alerts medical services, and uniquely provides real-time haptic feedback and audio cues to keep the patient conscious until help arrives.",
    tags: ["Sensor Fusion", "Embedded", "Healthcare"],
    image: falldetectorImg,
  },
  {
    id: "rovers",
    title: "Competitive Robotics & Rovers",
    group: "Hardware & Embedded",
    oneLiner: "Custom rovers for soccer, racing, and sumo.",
    detail:
      "Engineered diverse rover architectures. Includes a highly optimized line-follower utilizing strict forward-only correction algorithms (excluding reverse movement entirely) for maximum track efficiency.",
    tags: ["Control Algorithms", "Mechatronics", "Competition"],
    image: kinematicsImg,
  },
];

export type Initiative = {
  id: string;
  title: string;
  oneLiner: string;
  detail: string;
  tags: string[];
  image: string;
};

export const initiatives: Initiative[] = [
  {
    id: "litewing-workshop",
    title: "LiteWing ESP32 Drone Workshop",
    oneLiner:
      "Led hands-on workshops instructing students on building and custom-programming drones from scratch.",
    detail:
      "Guided students through the complete hardware assembly and programmed the flight controllers entirely from scratch, avoiding pre-existing firmware to ensure deep foundational understanding.",
    tags: ["ESP32", "Flight Control", "Teaching"],
    image: litewingImg,
  },
  {
    id: "microcontrollers",
    title: "Microcontrollers",
    oneLiner: "Workshops on microcontroller programming and integration.",
    detail:
      "Conducted extensive in-college and external workshops on microcontroller programming and integration.",
    tags: ["Microcontrollers", "Arduino IDE", "Teaching"],
    image: mcuImg,
  },
  {
    id: "computer-vision",
    title: "Computer Vision",
    oneLiner: "Fundamental and advanced computer vision techniques.",
    detail:
      "Taught fundamental and advanced CV techniques utilizing Python, OpenCV, and MediaPipe.",
    tags: ["Python", "OpenCV", "MediaPipe"],
    image: hmiImg,
  },
  {
    id: "robotic-arms",
    title: "Robotic Arms",
    oneLiner: "Kinematics, assembly and control of robotic manipulators.",
    detail:
      "Instructed on kinematics, assembly, and control software for robotic manipulators.",
    tags: ["Kinematics", "Manipulators", "Teaching"],
    image: kinematicsImg,
  },
];

export const papers = [
  {
    title: "EEG-Based Mental Health Monitoring",
    field: "Neuro-Cognitive Human-Machine Interfaces",
    status: "Ongoing",
    abstract:
      "Ongoing paper on neuro-cognitive human-machine interfaces, using EEG signals to monitor focus and mental state.",
  },
  {
    title: "Triphibious Robot",
    field: "Multi-domain Mobility & Control",
    status: "Ongoing",
    abstract:
      "Ongoing paper detailing a unified robotic architecture capable of seamless traversal across air, land, and water surfaces.",
  },
] as const;

export const persona = {
  technicalCore: [
    "C Programming",
    "Python",
    "PCB Designing",
    "3D Modelling",
    "Sensor Fusion & Real-Time Control",
  ],
  tools: [
    "KiCad",
    "Blender",
    "Inventor",
    "Fusion360",
    "Arduino IDE",
    "OpenCV",
    "MediaPipe",
  ],
  softStrengths: [
    "Highly adaptive",
    "Patient problem-solver",
    "Technically eager to learn",
  ],
  weaknesses: [
    "Extreme perfectionist.",
    "Can experience dips in momentum if the working environment lacks inspiration or technical rigor.",
  ],
} as const;

export const awards = [
  {
    place: "4th Place",
    title: "ROC 2025 National Robotics Hackathon",
    detail: "IIT Delhi — Top Winner category.",
  },
  {
    place: "2nd Place",
    title: "Ves HackIt 2025",
    detail: "Intercollege hackathon.",
  },
  {
    place: "2nd Place",
    title: "HackAiThon 2026",
    detail: "Intracollege AI hackathon.",
  },
  {
    place: "And many more",
    title: "Other hackathons & competitions",
    detail: "Additional finalist and shortlisted entries across college and national events.",
  },
] as const;

export const coverLetter = `Dear Hiring Team,

I am Ankit Jha, an Automation & Robotics Engineering student at VESIT (graduating May 2027), currently working as a founding hardware intern at PathX. My work sits at the boundary between software intelligence and mechanical capability: custom PCB hardware and embedded C on one side, computer vision and local AI models on the other.

Across internships at PathX, Hydralite and Acceluss Robotics I have taken systems from schematic to working prototype — drone infrastructure, medical electronics with real-time control, and robotic arm control driven by single-camera vision and kinematics. Alongside that I build my own systems: a from-scratch ESP32 flight controller, an EEG focus-tracking headset, and offline AI agents for secure codebase work.

I care about complete, working systems rather than isolated demos, and I am looking for roles and research environments with genuine technical rigor where I can keep building at that level.

Thank you for your time and consideration.

Ankit Jha
Navi Mumbai, India`;

export const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/education", label: "Education" },
  { to: "/experience", label: "Experience" },
  { to: "/projects", label: "Projects" },
  { to: "/research", label: "Research" },
  { to: "/initiatives", label: "Initiatives" },
  { to: "/persona", label: "Persona" },
  { to: "/contact", label: "Contact" },
] as const;
