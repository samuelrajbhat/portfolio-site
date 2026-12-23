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

export const projects: Project[] = []
