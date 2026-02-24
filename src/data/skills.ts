export interface Skill {
  name: string
  icon: string
  level: number // 0-100
  category: "frontend" | "backend" | "devops" | "ai"
}

export const skills: Skill[] = [
  // Frontend
  { name: "React", icon: "react", level: 95, category: "frontend" },
  { name: "TypeScript", icon: "typescript", level: 92, category: "frontend" },
  { name: "Next.js", icon: "nextjs", level: 88, category: "frontend" },
  { name: "TailwindCSS", icon: "tailwind", level: 90, category: "frontend" },
  { name: "JavaScript", icon: "javascript", level: 95, category: "frontend" },

  // Backend
  { name: "Python", icon: "python", level: 90, category: "backend" },
  { name: "Java", icon: "python", level: 88, category: "backend" },
  { name: "Groovy", icon: "groovy", level: 88, category: "backend" },
  
  { name: "FastAPI", icon: "fastapi", level: 85, category: "backend" },
  { name: "Django", icon: "fastapi", level: 85, category: "backend" },
  
  { name: "PostgreSQL", icon: "postgresql", level: 82, category: "backend" },
  { name: "REST APIs", icon: "api", level: 90, category: "backend" },

  // DevOps
  { name: "Docker", icon: "docker", level: 80, category: "devops" },
  { name: "Git", icon: "git", level: 92, category: "devops" },
  { name: "CI/CD", icon: "cicd", level: 78, category: "devops" },
  { name: "AWS", icon: "aws", level: 75, category: "devops" },

  // AI/ML
  { name: "LangChain", icon: "langchain", level: 82, category: "ai" },
  { name: "Machine Learning", icon: "ml", level: 78, category: "ai" },
  { name: "OpenAI API", icon: "openai", level: 85, category: "ai" },
  { name: "RAG Systems", icon: "rag", level: 80, category: "ai" },
]

export const skillCategories = [
  { key: "frontend" as const, label: "Frontend" },
  { key: "backend" as const, label: "Backend" },
  { key: "devops" as const, label: "DevOps" },
  { key: "ai" as const, label: "AI / ML" },
]
