export interface Project {
  id: string
  title: string
  description: string
  longDescription: string
  techStack: string[]
  githubUrl: string
  liveUrl?: string
  image: string
  featured: boolean
}

export const projects: Project[] = [
  {
    id: "ai-chatbot",
    title: "AI-Powered Chatbot Platform",
    description:
      "A full-stack conversational AI platform with RAG capabilities, built using LangChain and FastAPI with a React frontend.",
    longDescription:
      "Built a production-grade conversational AI platform that leverages Retrieval-Augmented Generation (RAG) to provide accurate, context-aware responses. Features include document ingestion, vector search, conversation memory, and a beautiful chat interface.",
    techStack: ["React", "TypeScript", "FastAPI", "LangChain", "PostgreSQL", "Docker"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
    featured: true,
  },
  {
    id: "ecommerce-platform",
    title: "Modern E-Commerce Platform",
    description:
      "A scalable e-commerce platform with real-time inventory, payment processing, and an admin dashboard.",
    longDescription:
      "Developed a comprehensive e-commerce solution featuring product catalog management, shopping cart, Stripe payment integration, order tracking, and a real-time admin dashboard with analytics.",
    techStack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Stripe", "TailwindCSS"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
    featured: true,
  },
  {
    id: "task-management",
    title: "Collaborative Task Manager",
    description:
      "A real-time collaborative task management app with drag-and-drop boards, team workspaces, and notifications.",
    longDescription:
      "Created a Trello-inspired task management application with real-time collaboration using WebSockets. Features include drag-and-drop task boards, team workspaces, file attachments, and email notifications.",
    techStack: ["React", "TypeScript", "Node.js", "Socket.io", "MongoDB", "TailwindCSS"],
    githubUrl: "https://github.com",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop",
    featured: true,
  },
  {
    id: "ml-dashboard",
    title: "ML Model Monitoring Dashboard",
    description:
      "A dashboard for monitoring machine learning model performance, drift detection, and automated retraining triggers.",
    longDescription:
      "Built a comprehensive ML operations dashboard that tracks model performance metrics, detects data drift, visualizes prediction distributions, and triggers automated retraining pipelines when performance degrades.",
    techStack: ["React", "Python", "FastAPI", "Scikit-learn", "Docker", "Grafana"],
    githubUrl: "https://github.com",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
    featured: false,
  },
  {
    id: "devops-pipeline",
    title: "CI/CD Pipeline Orchestrator",
    description:
      "An automated CI/CD pipeline tool with multi-environment deployments, rollback support, and Slack notifications.",
    longDescription:
      "Designed and implemented a CI/CD orchestration tool that automates build, test, and deployment workflows across multiple environments. Includes automatic rollback on failure, Slack integration, and deployment analytics.",
    techStack: ["Python", "Docker", "GitHub Actions", "AWS", "Terraform"],
    githubUrl: "https://github.com",
    image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=600&h=400&fit=crop",
    featured: false,
  },
  {
    id: "portfolio-website",
    title: "Personal Portfolio Website",
    description:
      "A stunning, animated portfolio website built with React, TypeScript, Framer Motion, and TailwindCSS.",
    longDescription:
      "Designed and developed this very portfolio website featuring smooth animations, dark mode, glassmorphism effects, and a blog system. Built with performance and accessibility in mind.",
    techStack: ["React", "TypeScript", "TailwindCSS", "Framer Motion", "Vite"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
    featured: false,
  },
]
