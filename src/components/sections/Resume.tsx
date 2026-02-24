import { motion } from "framer-motion"
import { Download, Briefcase, GraduationCap, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import SectionHeading from "@/components/layout/SectionHeading"

const experience = [
  {
    title: "Senior Software Engineer",
    company: "Tech Company",
    period: "2023 - Present",
    description:
      "Leading frontend architecture and building AI-powered features for a SaaS platform serving 100K+ users.",
  },
  {
    title: "Software Engineer",
    company: "Startup Inc.",
    period: "2021 - 2023",
    description:
      "Built and maintained full-stack web applications using React, Node.js, and PostgreSQL. Implemented CI/CD pipelines.",
  },
  {
    title: "Junior Developer",
    company: "Agency Co.",
    period: "2020 - 2021",
    description:
      "Developed responsive web applications and contributed to open-source projects. Focused on React and TypeScript.",
  },
]

const education = [
  {
    degree: "B.S. Computer Science",
    school: "University of Technology",
    period: "2016 - 2020",
    description: "Focused on Software Engineering and Artificial Intelligence. Graduated with honors.",
  },
]

export default function Resume() {
  return (
    <section id="resume" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          title="Experience & Education"
          subtitle="My professional journey and academic background"
        />

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Experience */}
          <div>
            <div className="mb-6 flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-violet-400" />
              <h3 className="text-xl font-semibold">Experience</h3>
            </div>
            <div className="space-y-6">
              {experience.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative border-l-2 border-border pl-6"
                >
                  <div className="absolute -left-[7px] top-1 h-3 w-3 rounded-full border-2 border-violet-500 bg-background" />
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    {item.period}
                  </div>
                  <h4 className="mt-1 font-semibold text-foreground">
                    {item.title}
                  </h4>
                  <p className="text-sm text-violet-400">{item.company}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <div className="mb-6 flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-violet-400" />
              <h3 className="text-xl font-semibold">Education</h3>
            </div>
            <div className="space-y-6">
              {education.map((item, index) => (
                <motion.div
                  key={item.degree}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative border-l-2 border-border pl-6"
                >
                  <div className="absolute -left-[7px] top-1 h-3 w-3 rounded-full border-2 border-violet-500 bg-background" />
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    {item.period}
                  </div>
                  <h4 className="mt-1 font-semibold text-foreground">
                    {item.degree}
                  </h4>
                  <p className="text-sm text-violet-400">{item.school}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Download Resume Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-10"
            >
              <Button variant="gradient" size="lg" asChild>
                <a
                  href="https://drive.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
