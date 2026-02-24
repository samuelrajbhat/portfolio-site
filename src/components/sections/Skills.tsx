import { motion } from "framer-motion"
import {
  Code2,
  Database,
  Cloud,
  Brain,
  Globe,
  FileCode2,
  Layers,
  Palette,
  Terminal,
  Server,
  Container,
  GitBranch,
  Workflow,
  Cpu,
  Bot,
  Zap,
  Braces,
  Boxes,
} from "lucide-react"
import { skills, skillCategories, type Skill } from "@/data/skills"
import SectionHeading from "@/components/layout/SectionHeading"

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  react: Globe,
  typescript: FileCode2,
  nextjs: Layers,
  tailwind: Palette,
  javascript: Braces,
  python: Code2,
  fastapi: Zap,
  groovy: Code2,
  postgresql: Database,
  api: Server,
  docker: Container,
  git: GitBranch,
  cicd: Workflow,
  aws: Cloud,
  langchain: Bot,
  ml: Brain,
  openai: Cpu,
  rag: Boxes,
}

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  frontend: Globe,
  backend: Server,
  devops: Cloud,
  ai: Brain,
}

function SkillCard({ skill, index }: { skill: Skill; index: number }) {
  const Icon = iconMap[skill.icon] || Code2

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="group relative overflow-hidden rounded-xl border border-border/50 bg-card/50 p-4 backdrop-blur-sm transition-all duration-300 hover:border-violet-500/30 hover:shadow-lg hover:shadow-violet-500/5"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500/10 to-pink-500/10 text-violet-400 transition-colors group-hover:from-violet-500/20 group-hover:to-pink-500/20">
          <Icon className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-foreground">{skill.name}</p>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-accent">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${skill.level}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 + index * 0.05, ease: "easeOut" }}
              className="h-full rounded-full bg-gradient-to-r from-violet-500 to-pink-500"
            />
          </div>
        </div>
        <span className="text-xs font-medium text-muted-foreground">{skill.level}%</span>
      </div>
    </motion.div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          title="Skills & Expertise"
          subtitle="Technologies and tools I work with to build modern applications"
        />

        <div className="space-y-12">
          {skillCategories.map((category) => {
            const categorySkills = skills.filter(
              (s) => s.category === category.key
            )
            const CategoryIcon = categoryIcons[category.key] || Code2

            return (
              <motion.div
                key={category.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5 }}
              >
                <div className="mb-4 flex items-center gap-2">
                  <CategoryIcon className="h-5 w-5 text-violet-400" />
                  <h3 className="text-lg font-semibold text-foreground">
                    {category.label}
                  </h3>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {categorySkills.map((skill, index) => (
                    <SkillCard key={skill.name} skill={skill} index={index} />
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
