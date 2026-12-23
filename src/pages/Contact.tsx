import { motion } from "framer-motion"
import { Navigate } from "react-router-dom"
import SectionHeading from "@/components/layout/SectionHeading"
import PageTransition from "@/components/layout/PageTransition"
import { contactLinks } from "@/data/contact"

export default function Contact() {
  if (!contactLinks.length) return <Navigate to="/" replace />

  return (
    <PageTransition>
      <section className="min-h-screen pt-32 pb-24">
        <div className="mx-auto max-w-lg px-6">
          <SectionHeading title="Get In Touch" />
          <div className="space-y-6">
            {contactLinks.map((link, index) => (
              <motion.a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ x: 4 }}
                className="group flex items-center gap-4"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-pink-600 text-white">
                  <link.icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold text-foreground">{link.name}</h3>
                  <p className="break-words text-sm text-muted-foreground transition-colors group-hover:text-violet-400">
                    {link.value}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
