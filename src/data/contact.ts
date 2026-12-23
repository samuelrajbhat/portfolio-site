import type { LucideIcon } from "lucide-react"

interface ContactLink {
  name: string
  value: string
  href: string
  icon: LucideIcon
}

export const contactLinks: ContactLink[] = []
