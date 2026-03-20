export interface Project {
  slug: string;
  title: string;
  tagline: string;
  category: "web" | "mobile" | "desktop" | "others";
  role: string;
  date: string;
  tools: string[];
  madeWith: string[];
  thumbnail: string;
  images: string[];
  description: string;
  contributions: string[];
}

// Placeholder projects — replace with your real data
export const projects: Project[] = [
  {
    slug: "tup-parkwise",
    title: "TUP ParkWise: Parking Monitoring System",
    tagline: "Parking Monitoring System",
    category: "web",
    role: "Full-stack Developer",
    date: "2024",
    tools: ["React", "Tailwind CSS", "Node.js"],
    madeWith: ["React", "Tailwind CSS", "Node.js", "PostgreSQL"],
    thumbnail: "/projects/parkwise-thumb.png",
    images: ["/projects/parkwise-thumb.png"],
    description:
      "TUP ParkWise is a parking monitoring system designed for the Technological University of the Philippines (TUP). It enables real-time monitoring of parking availability, helping students and staff quickly find open spots. The system enhances campus parking convenience and efficiency.",
    contributions: [
      "Designed and implemented a responsive and user-friendly interface for the campus parking monitoring system.",
      "Collaborated with campus administration and IT to ensure parking data accuracy and real-time updates.",
      "Built RESTful APIs and backend services to handle live parking data and historical analytics.",
    ],
  },
  {
    slug: "currency-recognition",
    title: "Currency Recognition and Conversion System",
    tagline: "Currency Recognition and Conversion System",
    category: "web",
    role: "ML Engineer",
    date: "2024",
    tools: ["Python", "TensorFlow", "Flask"],
    madeWith: ["Python", "TensorFlow", "Flask", "OpenCV"],
    thumbnail: "/projects/currency-thumb.png",
    images: ["/projects/currency-thumb.png"],
    description:
      "A machine learning-powered system that recognizes currency denominations from images and performs real-time conversion between multiple currencies.",
    contributions: [
      "Trained a convolutional neural network for accurate currency denomination recognition.",
      "Integrated real-time exchange rate APIs for live currency conversion.",
      "Built a Flask web interface for image upload and instant results.",
    ],
  },
  {
    slug: "roxas-attendance",
    title: "Manuel A. Roxas Attendance System",
    tagline: "Automated Attendance System",
    category: "web",
    role: "Lead Developer",
    date: "2023",
    tools: ["React", "Node.js", "MongoDB"],
    madeWith: ["React", "Node.js", "MongoDB", "Python"],
    thumbnail: "/projects/roxas-thumb.png",
    images: ["/projects/roxas-thumb.png"],
    description:
      "MAPHR SKI Checker is an ID-powered automated system developed for Manuel A. Roxas High School. It leverages Google AI Studio and a custom Python backend to deliver intelligent tracking and data-driven insights for student attendance.",
    contributions: [
      "Designed and developed the complete end-to-end ID-based system from requirements gathering to deployment.",
      "Integrated the Gemini AI API and built the analytics engine, improving data-driven insights for school administration.",
      "Implemented custom AI prompt engineering strategies to ensure student-specific, context-aware, and relevant results.",
    ],
  },
  {
    slug: "gradeease-ai",
    title: "GradeEase Personal AI",
    tagline: "AI-Powered Personal Assistant",
    category: "desktop",
    role: "Developer",
    date: "2024",
    tools: ["Python", "PyQt5"],
    madeWith: ["Python", "PyQt5", "OpenAI API"],
    thumbnail: "/projects/gradeease-thumb.png",
    images: ["/projects/gradeease-thumb.png"],
    description:
      "GradeEase is a desktop AI assistant designed to help students manage grades, track academic performance, and get personalized study recommendations.",
    contributions: [
      "Built a responsive desktop GUI using PyQt5.",
      "Integrated OpenAI API for personalized academic assistance.",
      "Designed the grade tracking and analytics module.",
    ],
  },
  {
    slug: "lida-assistant",
    title: "LIDA Personal Assistant",
    tagline: "LIDA Personal Assistant",
    category: "desktop",
    role: "Developer",
    date: "2023",
    tools: ["Python", "Electron"],
    madeWith: ["Python", "Electron", "SQLite"],
    thumbnail: "/projects/lida-thumb.png",
    images: ["/projects/lida-thumb.png"],
    description:
      "LIDA is a personal productivity assistant that helps organize tasks, manage schedules, and provide intelligent reminders.",
    contributions: [
      "Built the task management and scheduling engine.",
      "Designed the electron-based cross-platform UI.",
      "Implemented intelligent reminder and notification system.",
    ],
  },
];

export const categories = [
  { label: "All", value: "all" },
  { label: "Web", value: "web" },
  { label: "Mobile", value: "mobile" },
  { label: "Desktop", value: "desktop" },
  { label: "Others", value: "others" },
] as const;
