export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  shortDesc: string;
  problem: string;
  solution: string;
  contribution: string;
  techStack: string[];
  features: string[];
  challenges: string;
  status: string;
  githubUrl: string;
  liveUrl?: string;
  previewImage: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface TimelineItem {
  period: string;
  title: string;
  institutionOrCompany: string;
  location: string;
  description: string;
  type: 'education' | 'experience';
}

export const portfolioData = {
  personal: {
    name: "Rudra Patel",
    title: "Software Developer · India",
    location: "India",
    tagline: "I build software that solves real problems.",
    subTagline: "Interested in software engineering, AI and building useful digital products for a better tomorrow.",
    email: "prpatel614@gmail.com",
    github: "https://github.com/RudraPatel-19",
    linkedin: "https://www.linkedin.com/in/rudra-patel19/",
    portraitUrl: "/assets/aistudio/WhatsApp_Image_2026-07-19_at_11.25.41_AM_45b6c751.jpeg",
  },
  projects: [
    {
      id: "safeher",
      number: "01",
      title: "SafeHer",
      category: "AI · WOMEN'S SAFETY · MOBILE APPLICATION",
      shortDesc: "An AI-assisted women's safety platform for India, with offline emergency support and smart route navigation.",
      problem: "Women travelling in remote or unfamiliar areas often encounter connectivity drop-outs and delayed emergency response times when facing threats.",
      solution: "An offline-first safety platform designed to connect emergency assistance, trusted contacts and community response when conventional connectivity becomes unreliable.",
      contribution: "Designed the architecture, implemented offline SOS beacon protocols, and integrated localized emergency contacts with smart routing algorithms.",
      techStack: ["React Native", "TypeScript", "Node.js", "Firebase", "Machine Learning", "GeoJSON"],
      features: [
        "Emergency SOS interface with instant 3-second hold trigger",
        "Safe route navigation avoiding poorly lit or isolated zones",
        "Offline emergency coordination via cached mesh/SMS protocols",
        "Trusted contacts automated broadcast with live GPS coordinates"
      ],
      challenges: "Ensuring reliable message delivery and location caching during complete cellular network blackouts or underground transit.",
      status: "Functional prototype tested in simulated offline environments.",
      githubUrl: "https://github.com/RudraPatel-19/SafeHer",
      liveUrl: "https://github.com/RudraPatel-19/SafeHer",
      previewImage: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "smarthealth",
      number: "02",
      title: "SmartHealth",
      category: "AI · HEALTHCARE · FULL-STACK DEVELOPMENT",
      shortDesc: "AI-driven health centre management system for PHCs and CHCs, with intelligent inventory tracking.",
      problem: "Primary Health Centres (PHCs) and Community Health Centres (CHCs) frequently face supply chain bottlenecks and medicine stockouts due to manual tracking.",
      solution: "A digital management system exploring how intelligent forecasting and coordinated inventory workflows can improve healthcare centre operations.",
      contribution: "Built the full-stack dashboard, inventory management modules, and integrated time-series forecasting for pharmaceutical demand.",
      techStack: ["React", "Node.js", "Express", "MongoDB", "Python", "Tailwind CSS"],
      features: [
        "Healthcare administrative dashboard with live metrics",
        "Automated medicine inventory tracking & low-stock alerts",
        "Patient record management with strict privacy controls",
        "AI-driven demand forecasting based on seasonal health trends"
      ],
      challenges: "Balancing lightweight resource consumption for rural deployment with robust forecasting accuracy.",
      status: "Deployed in developer preview environment with synthetic hospital datasets.",
      githubUrl: "https://github.com/RudraPatel-19/SmartHealth",
      liveUrl: "https://github.com/RudraPatel-19/SmartHealth",
      previewImage: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "disaster-rescue",
      number: "03",
      title: "Disaster Rescue Management",
      category: "IOT · MAPPING · EMERGENCY SYSTEMS",
      shortDesc: "A technology-driven rescue coordination system for natural disasters.",
      problem: "During natural disasters, fragmented communication between field rescue units and central command centers delays response triage and resource allocation.",
      solution: "A technology-driven rescue coordination concept bringing survivor location information, field teams and incident priorities into one operational view.",
      contribution: "Engineered the real-time mapping interface, priority sorting algorithms, and resource dispatch state machine.",
      techStack: ["React", "Leaflet.js", "Node.js", "WebSockets", "IoT Sensor Feeds"],
      features: [
        "Live incident map with interactive pin clustering",
        "Rescue team tracking & optimal path dispatch",
        "Survivor detection signal logs and triage status",
        "Unified resource coordination command deck"
      ],
      challenges: "Handling concurrent telemetry feeds and intermittent packet drops from field IoT sensors.",
      status: "Conceptual operational prototype with simulated IoT telemetry.",
      githubUrl: "https://github.com/RudraPatel-19/Disaster-Rescue-Management",
      liveUrl: "https://github.com/RudraPatel-19/Disaster-Rescue-Management",
      previewImage: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80"
    }
  ] as Project[],
  skills: [
    {
      title: "PROGRAMMING",
      skills: ["Java", "Python", "JavaScript", "TypeScript"]
    },
    {
      title: "FRONTEND",
      skills: ["React", "Next.js", "HTML", "CSS", "Tailwind CSS"]
    },
    {
      title: "BACKEND",
      skills: ["Node.js", "REST APIs", "Express"]
    },
    {
      title: "DATABASE",
      skills: ["MySQL", "MongoDB", "Firebase"]
    },
    {
      title: "TOOLS",
      skills: ["Git", "GitHub", "Cursor", "Linux"]
    },
    {
      title: "AI & INTELLIGENT SYSTEMS",
      skills: ["Machine Learning fundamentals", "AI integration", "Intelligent application development"]
    }
  ] as SkillCategory[],
  timeline: [
    {
      period: "2023 — 2027 (Expected)",
      title: "B.Tech in Computer Engineering",
      institutionOrCompany: "LDRP Institute of Technology and Research / Kadi Sarva Vishwavidyalaya",
      location: "Gandhinagar, Gujarat, India",
      description: "Pursuing coursework in data structures, algorithms, database management, software engineering principles, and intelligent systems.",
      type: "education"
    },
    {
      period: "2025 — Present",
      title: "Full-Stack & AI Systems Developer",
      institutionOrCompany: "Independent & Hackathon Projects",
      location: "India",
      description: "Building production-grade web applications, safety utilities, and AI-assisted tools focusing on utility and clean architecture.",
      type: "experience"
    },
    {
      period: "2024 — 2025",
      title: "Software Development Contributor",
      institutionOrCompany: "Open Source & Collaborative Initiatives",
      location: "Remote / India",
      description: "Contributed to community web tools, optimized backend query performance, and collaborated on responsive UI component libraries.",
      type: "experience"
    }
  ] as TimelineItem[]
};
