import type { LucideIcon } from "lucide-react";
import {
  Boxes,
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Layers3,
  LockKeyhole,
  RadioTower,
  ServerCog,
  Sparkles,
  Workflow,
  Zap
} from "lucide-react";

export type Experience = {
  company: string;
  role: string;
  location: string;
  date: string;
  focus: string;
  highlights: string[];
};

export type Project = {
  title: string;
  category: "AI Infrastructure" | "Distributed Systems" | "Full Stack" | "Cloud";
  description: string;
  tech: string[];
  features: string[];
  icon: LucideIcon;
};

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" }
];

export const socials = {
  github: "https://github.com/alanmunjillini",
  linkedin: "https://www.linkedin.com/in/alanmu",
  email: "mailto:alanmu@illinois.edu",
  emailLabel: "alanmu@illinois.edu",
  resume: "/resume.pdf"
};

export const introPhrases = [
  "building reliable systems that scale",
  "designing backend platforms for real users",
  "connecting AI infrastructure with production rigor",
  "turning distributed complexity into clean interfaces"
];

export const experiences: Experience[] = [
  {
    company: "IXL Learning",
    role: "Incoming Software Engineer",
    location: "San Mateo, CA",
    date: "Starting June 2026",
    focus: "Joining product engineering to build education technology used by millions of learners.",
    highlights: ["Backend product engineering", "Learning platform scale", "Production ownership"]
  },
  {
    company: "Relativity",
    role: "Software Engineering Intern",
    location: "Chicago, IL",
    date: "Internship",
    focus: "Built and improved cloud services for secure, multi-tenant enterprise workflows.",
    highlights: [
      "Vault Service and .NET microservices",
      "Cosmos DB, Azure Kubernetes Service, and Redis caching",
      "OpenTelemetry observability, CI/CD, encryption systems, and multi-tenant reliability"
    ]
  },
  {
    company: "ZTE Corporation",
    role: "Software Engineer Intern",
    location: "Remote / Nanjing",
    date: "Internship",
    focus: "Developed LLM-powered agents and asynchronous APIs for distributed fault diagnosis.",
    highlights: [
      "LLM API agents and callback systems",
      "Asynchronous API workflows",
      "Mock API testing for distributed diagnosis pipelines"
    ]
  },
  {
    company: "Research / Datathon",
    role: "Machine Learning and Analytics",
    location: "UIUC",
    date: "Academic projects",
    focus: "Explored data-intensive systems, NLP, and applied machine learning through research-style builds.",
    highlights: ["UIUC Datathon", "Distributed analytics", "NLP and machine learning projects"]
  }
];

export const projects: Project[] = [
  {
    title: "AI Chatbot Infrastructure Platform",
    category: "AI Infrastructure",
    description: "A production-minded inference platform for authenticated, observable, streaming LLM chat.",
    tech: ["FastAPI", "Redis", "vLLM", "Prometheus", "Docker", "Kubernetes"],
    features: [
      "JWT auth",
      "Streaming responses",
      "Redis chat history",
      "Distributed locking",
      "Prometheus metrics",
      "Scalable inference backend"
    ],
    icon: BrainCircuit
  },
  {
    title: "Twitter Analytics Platform",
    category: "Distributed Systems",
    description: "Real-time analytics stack for stream ingestion, processing, and interactive dashboards.",
    tech: ["Kafka", "Spark Streaming", "AWS EKS", "gRPC", "Next.js"],
    features: ["Real-time analytics", "Microservices", "Streaming ingestion", "Autoscaling"],
    icon: RadioTower
  },
  {
    title: "RunTrack",
    category: "Cloud",
    description: "Cloud-native running analytics product with role-aware workflows and infrastructure automation.",
    tech: ["React", "Node.js", "MySQL", "Kubernetes", "Terraform"],
    features: ["Running analytics", "RBAC", "Cloud deployment", "Autoscaling"],
    icon: Zap
  },
  {
    title: "EasyShare",
    category: "Full Stack",
    description: "Dockerized file sharing and messaging service deployed through AWS Elastic Beanstalk.",
    tech: ["Node.js", "Express.js", "AWS Elastic Beanstalk", "Docker"],
    features: ["File sharing", "Messaging", "Dockerized deployment"],
    icon: GitBranch
  }
];

export const skillGroups = [
  {
    title: "Languages",
    icon: Code2,
    skills: ["TypeScript", "Python", "Java", "C++", "C#", "SQL"]
  },
  {
    title: "Backend",
    icon: ServerCog,
    skills: ["FastAPI", ".NET", "Node.js", "Express.js", "gRPC", "REST"]
  },
  {
    title: "Cloud",
    icon: Cloud,
    skills: ["AWS", "Azure", "GCP", "EKS", "AKS", "Elastic Beanstalk"]
  },
  {
    title: "DevOps",
    icon: Boxes,
    skills: ["Docker", "Kubernetes", "Terraform", "CI/CD", "OpenTelemetry", "Prometheus"]
  },
  {
    title: "AI/ML",
    icon: Sparkles,
    skills: ["LLMs", "vLLM", "NLP", "Agents", "Model serving", "ML analytics"]
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["Redis", "Kafka", "Cosmos DB", "MySQL", "Spark Streaming"]
  },
  {
    title: "Distributed Systems",
    icon: Workflow,
    skills: ["Caching", "Locking", "Streaming", "Fault diagnosis", "Multi-tenant systems"]
  }
];

export const stats = [
  { label: "Focus", value: "Backend" },
  { label: "Systems", value: "Cloud-scale" },
  { label: "Strength", value: "AI Infra" },
  { label: "Home", value: "UIUC CS" }
];

export const architectureSignals = [
  { label: "Latency-aware APIs", icon: Cpu },
  { label: "Secure multi-tenancy", icon: LockKeyhole },
  { label: "Observable services", icon: Layers3 }
];
