import {
  Code2,
  Layout,
  Server,
  Database,
  Cloud,
  Brain,
  Briefcase,
  Clock,
  Layers,
  Star
} from 'lucide-react';
import { ExperienceItem, ProjectItem, SkillCategory, StatItem, NavLink } from './types';

export const NAV_LINKS: NavLink[] = [
  { name: 'Home', href: '#hero' },
  { name: 'Experience', href: '#experience' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    company: "Fuzen.io",
    role: "Software Developer",
    location: "Nashik, India",
    duration: "Aug 2024 - Present",
    description: [
      "Designed and deployed a Retrieval-Augmented Generation (RAG) agent with dual-agent architecture, enabling contextual memory across user chats and documents.",
      "Contributed to an LLM-powered app builder platform generating apps from natural language, enhancing backend performance.",
      "Led end-to-end development of a CRM & Project Management platform for solar businesses with role-based access control and analytics.",
      "Developed 10+ automation blocks for a workflow builder integrating Twilio, WhatsApp, Google Sheets, and AWS.",
      "Spearheaded UI/UX revamp by migrating legacy UI to Tailwind CSS."
    ],
    tech: ["React.js", "Node.js", "Ruby on Rails", "MongoDB", "PostgreSQL", "OpenAI API", "AWS"]
  },
  {
    company: "YBI Foundation",
    role: "Data Scientist (Intern)",
    location: "Remote",
    duration: "May 2024 - Sep 2024",
    description: [
      "Built a retail sales forecasting model using historical product data, improving prediction accuracy by 35%.",
      "Created interactive dashboards to visualize sales trends and quarterly progress for data-driven decision making."
    ],
    tech: ["Python", "Machine Learning", "Data Visualization", "Forecasting"]
  }
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    title: "MAILTACT",
    category: "Email Automation",
    description: "An email automation software allowing users to create, schedule, and send campaigns. Integrated Google, Outlook, SMTP and IMAP for reliable delivery.",
    longDescription: "MAILTACT is a comprehensive email marketing platform designed to simplify campaign management. It solves the problem of scattered email tools by unifying creation, scheduling, and analytics. Built with a robust Node.js backend and a reactive React frontend, it ensures high deliverability through multiple provider integrations.",
    features: [
      "Drag-and-drop email builder",
      "Automated campaign scheduling",
      "Real-time analytics dashboard",
      "Multi-provider support (Gmail, Outlook, SMTP)",
      "Contact list management with segmentation"
    ],
    tech: ["Node.js", "React.js", "Ruby on Rails", "MongoDB", "SMTP/IMAP"],
    links: {},
    status: "In Development",
    image: "mailtact.png",
    gallery: []
  },
  {
    title: "Clinic ERP System",
    category: "Healthcare",
    description: "Multi-tenant healthcare management platform. Streamlines patient records, appointments, and prescriptions with role-based access control.",
    longDescription: "A secure and scalable ERP solution tailored for clinics. It digitizes the entire patient journey from appointment booking to prescription generation. The system emphasizes data privacy and role-based security, ensuring that sensitive medical records are accessible only to authorized personnel.",
    features: [
      "Multi-tenant architecture for multiple clinics",
      "Role-based access control (Admin, Doctor, Receptionist)",
      "Digital prescription generation",
      "Appointment scheduling and reminders",
      "Patient history and record management"
    ],
    tech: ["React", "Node.js", "MongoDB", "JWT", "Tailwind CSS"],
    links: { demo: "https://cliniprac.binarylabs.site/" },
    image: "Clinic1.png",
    gallery: [
      "clinic2.png",
      "clinic3.png"
    ]
  },
  {
    title: "Volt CRM",
    category: "Business Tool",
    description: "Powerful CRM for solar businesses. Manages leads, site surveys, permits, and customer interactions with automated workflows.",
    longDescription: "Volt CRM is a specialized tool for the solar industry, designed to manage the complex lifecycle of solar installations. From lead acquisition to final permit approval, it tracks every step. The platform integrates with Google Maps for site surveys and uses automated workflows to reduce manual data entry.",
    features: [
      "Lead tracking and pipeline management",
      "Automated workflow triggers",
      "Google Maps integration for site surveys",
      "Document management for permits",
      "Mobile-friendly field interface"
    ],
    tech: ["React", "Node.js", "MongoDB", "JWT", "GCP"],
    links: { demo: "https://volt.binarylabs.site/crm" },
    image: "volt1.png",
    gallery: [
      "volt2.png",
      "volt3.png",
      "volt4.png"
    ]
  },
  {
    title: "FundFixr",
    category: "AI Matchmaking",
    description: "AI-powered matchmaking platform connecting investors with startups using a recommendation engine with custom algorithms.",
    longDescription: "FundFixr bridges the gap between innovative startups and potential investors. Using advanced machine learning algorithms, it analyzes startup profiles and investor preferences to suggest high-compatibility matches. The platform also provides tools for pitch deck hosting and direct communication.",
    features: [
      "AI-driven matchmaking algorithm",
      "Startup and Investor profile verification",
      "Secure messaging system",
      "Pitch deck hosting and analytics",
      "Investment trend insights"
    ],
    tech: ["Ruby on Rails", "React", "AI/ML", "PostgreSQL"],
    links: {},
    image: "fund1.png",
    gallery: [
      "fund2.png",
    ]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Languages",
    icon: Code2,
    skills: ["JavaScript", "TypeScript", "Python", "Ruby"]
  },
  {
    title: "Frontend",
    icon: Layout,
    skills: ["React.js", "Next.js", "Tailwind CSS", "Framer Motion", "HTML/CSS"]
  },
  {
    title: "Backend",
    icon: Server,
    skills: ["Node.js", "Express.js", "Ruby on Rails", "tRPC", "REST APIs"]
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["MongoDB", "PostgreSQL"]
  },
  {
    title: "DevOps & Cloud",
    icon: Cloud,
    skills: ["Git", "Docker", "GCP", "AWS", "Vercel"]
  },
  {
    title: "Concepts",
    icon: Brain,
    skills: ["Microservices", "MVC", "JWT", "DSA", "OOPS", "AI/ML Integration"]
  }
];

export const STATS_DATA: StatItem[] = [
  { label: "Projects Completed", value: "15+", icon: Briefcase },
  { label: "Years Experience", value: "2+", icon: Clock },
  { label: "Tech Stack", value: "12+", icon: Layers },
  { label: "Commitment", value: "100%", icon: Star },
];

export const PERSONAL_INFO = {
  name: "Adil Shaikh",
  role: "Software Developer",
  tagline: "Building AI-powered applications and scalable web solutions.",
  email: "adilsk0219@gmail.com",
  phone: "+91-8605745168",
  location: "Nashik, India",
  github: "https://github.com/adilshaikh19",
  linkedin: "https://www.linkedin.com/in/adil-shaikh19",
  portfolio: "adilshaikh.netlify.app"
};