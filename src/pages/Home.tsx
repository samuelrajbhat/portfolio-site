import Hero from "@/components/sections/Hero"
import Skills from "@/components/sections/Skills"
import Projects from "@/components/sections/Projects"
import Resume from "@/components/sections/Resume"
import PageTransition from "@/components/layout/PageTransition"

export default function Home() {
  return (
    <PageTransition>
      <Hero />
      <Skills />
      <Projects />
      <Resume />
    </PageTransition>
  )
}
