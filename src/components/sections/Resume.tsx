import { motion } from "framer-motion"
import { Download, Briefcase, GraduationCap, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import SectionHeading from "@/components/layout/SectionHeading"
import { education, experience, resumeUrl } from "@/data/resume"

const sections = [
  { title: "Experience", icon: Briefcase, entries: experience },
  { title: "Education", icon: GraduationCap, entries: education },
].filter(({ entries }) => entries.length > 0)

export default function Resume() {
  if (!sections.length && !resumeUrl) return null

  return (
    <section id="resume" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading title={sections.map(({ title }) => title).join(" & ") || "Resume"} />

        <div className="grid gap-12 lg:grid-flow-col lg:auto-cols-fr">
          {sections.map(({ title, icon: Icon, entries }) => (
            <div key={title}>
              {sections.length > 1 && (
                <div className="mb-6 flex items-center gap-2">
                  <Icon className="h-5 w-5 text-violet-400" />
                  <h3 className="text-xl font-semibold">{title}</h3>
                </div>
              )}
              <div className="space-y-6">
                {entries.map((item, index) => (
                  <motion.div
                    key={`${item.organization}-${item.title}-${item.period}`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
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
                    <p className="text-sm text-violet-400">{item.organization}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {resumeUrl && (
          <div className="mt-10 text-center">
            <Button variant="gradient" size="lg" asChild>
              <a href={resumeUrl} target="_blank" rel="noopener noreferrer">
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
