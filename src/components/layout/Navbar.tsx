import { useState, useEffect } from "react"
import { Link, useLocation } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Sun, Moon, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { blogPosts } from "@/data/blogs"
import { contactLinks } from "@/data/contact"
import { resumeUrl } from "@/data/resume"
import { useTheme } from "@/lib/theme-context"
import { cn } from "@/lib/utils"

const navLinks = [
  { name: "Home", href: "/" },
  ...(blogPosts.length ? [{ name: "Blog", href: "/blog" }] : []),
  ...(contactLinks.length ? [{ name: "Contact", href: "/contact" }] : []),
]
const hasMenu = navLinks.length > 1 || !!resumeUrl

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const menu = hasMenu && (
    <>
      {navLinks.map((link) => (
        <Link
          key={link.name}
          to={link.href}
          onClick={() => setIsMobileOpen(false)}
          aria-current={location.pathname === link.href ? "page" : undefined}
          className={cn(
            "block rounded-lg px-4 py-3 text-sm font-medium transition-colors md:py-2",
            location.pathname === link.href
              ? "bg-accent text-foreground"
              : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
          )}
        >
          {link.name}
        </Link>
      ))}
      {resumeUrl && (
        <Button variant="gradient" size="sm" asChild>
          <a href={resumeUrl} target="_blank" rel="noopener noreferrer">
            <FileText className="h-4 w-4" />
            Resume
          </a>
        </Button>
      )}
    </>
  )

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled
          ? "py-3 dark:glass glass-light shadow-lg"
          : "py-5 bg-transparent"
      )}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6">
        <Link to="/" onClick={() => setIsMobileOpen(false)} aria-label="Home">
          <motion.span
            whileHover={{ scale: 1.05 }}
            className="text-xl font-bold tracking-tight"
          >
            <span className="gradient-text">&lt;Samuel /&gt;</span>
          </motion.span>
        </Link>
        <div className="flex items-center gap-2">
          {hasMenu && <div className="hidden items-center gap-1 md:flex">{menu}</div>}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="rounded-full"
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={theme}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {theme === "dark" ? (
                  <Sun className="h-4 w-4" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
              </motion.span>
            </AnimatePresence>
          </Button>
          {hasMenu && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              aria-label="Toggle navigation"
              aria-expanded={isMobileOpen}
              className="rounded-full md:hidden"
            >
              {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          )}
        </div>
      </nav>

      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden md:hidden"
          >
            <div className="mx-6 mt-4 flex flex-col gap-2 rounded-2xl p-4 dark:glass glass-light">
              {menu}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
