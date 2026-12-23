import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { blogPosts } from "@/data/blogs"
import { contactLinks } from "@/data/contact"

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-svh flex-1 items-center justify-center overflow-hidden px-6 py-28 only:min-h-0"
    >
      {/* Background gradient orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-80 w-80 rounded-full bg-violet-600/20 blur-[120px]" />
        <div className="absolute -right-40 top-1/3 h-80 w-80 rounded-full bg-pink-600/15 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-blue-600/15 blur-[120px]" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative mx-auto max-w-5xl text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
        >
          Hi, I'm <span className="gradient-text">Samuel</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-4 text-xl font-medium text-muted-foreground sm:text-2xl md:text-3xl"
        >
          Software Engineer
        </motion.p>

        {(blogPosts.length > 0 || contactLinks.length > 0) && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
          >
            {blogPosts.length > 0 && (
              <Button variant="gradient" size="lg" asChild>
                <Link to="/blog">
                  View Blog
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            )}
            {contactLinks.length > 0 && (
              <Button variant={blogPosts.length ? "outline" : "gradient"} size="lg" asChild>
                <Link to="/contact">Contact Me</Link>
              </Button>
            )}
          </motion.div>
        )}
      </div>
    </section>
  )
}
