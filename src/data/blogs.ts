export interface BlogPost {
  slug: string
  title: string
  description: string
  content: string
  date: string
  readingTime: string
  coverImage: string
  tags: string[]
}

export const blogPosts: BlogPost[] = []
