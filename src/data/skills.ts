export interface Skill {
  name: string
  icon: string
  level: number // 0-100
  category: "frontend" | "backend" | "devops" | "ai"
}

export const skills: Skill[] = []

export const skillCategories = [
  { key: "frontend" as const, label: "Frontend" },
  { key: "backend" as const, label: "Backend" },
  { key: "devops" as const, label: "DevOps" },
  { key: "ai" as const, label: "AI / ML" },
]
