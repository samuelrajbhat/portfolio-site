import { useParams, Link, Navigate } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowLeft, Calendar, Clock } from "lucide-react"
import { blogPosts } from "@/data/blogs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import PageTransition from "@/components/layout/PageTransition"

function renderMarkdown(content: string) {
  const lines = content.split("\n")
  const elements: React.ReactNode[] = []
  let key = 0

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]

    if (line.startsWith("## ")) {
      elements.push(
        <h2
          key={key++}
          className="mb-4 mt-10 text-2xl font-bold text-foreground first:mt-0"
        >
          {line.replace("## ", "")}
        </h2>
      )
    } else if (line.startsWith("### ")) {
      elements.push(
        <h3
          key={key++}
          className="mb-3 mt-8 text-xl font-semibold text-foreground"
        >
          {line.replace("### ", "")}
        </h3>
      )
    } else if (line.startsWith("- **")) {
      const match = line.match(/^- \*\*(.+?)\*\*:?\s*(.*)$/)
      if (match) {
        elements.push(
          <li key={key++} className="mb-2 ml-4 text-muted-foreground">
            <strong className="text-foreground">{match[1]}</strong>
            {match[2] ? `: ${match[2]}` : ""}
          </li>
        )
      }
    } else if (line.startsWith("- ")) {
      elements.push(
        <li key={key++} className="mb-2 ml-4 text-muted-foreground list-disc">
          {renderInlineFormatting(line.replace("- ", ""))}
        </li>
      )
    } else if (/^\d+\.\s/.test(line)) {
      elements.push(
        <li
          key={key++}
          className="mb-2 ml-4 text-muted-foreground list-decimal"
        >
          {renderInlineFormatting(line.replace(/^\d+\.\s/, ""))}
        </li>
      )
    } else if (line.trim() === "") {
      elements.push(<div key={key++} className="h-3" />)
    } else {
      elements.push(
        <p key={key++} className="mb-4 leading-relaxed text-muted-foreground">
          {renderInlineFormatting(line)}
        </p>
      )
    }
  }

  return elements
}

function renderInlineFormatting(text: string): React.ReactNode {
  // Handle inline code
  const parts = text.split(/(`[^`]+`)/)
  return parts.map((part, i) => {
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={i}
          className="rounded bg-accent px-1.5 py-0.5 text-sm font-mono text-violet-400"
        >
          {part.slice(1, -1)}
        </code>
      )
    }
    // Handle bold
    const boldParts = part.split(/(\*\*[^*]+\*\*)/)
    return boldParts.map((bp, j) => {
      if (bp.startsWith("**") && bp.endsWith("**")) {
        return (
          <strong key={`${i}-${j}`} className="text-foreground font-semibold">
            {bp.slice(2, -2)}
          </strong>
        )
      }
      return bp
    })
  })
}

export default function BlogDetail() {
  const { slug } = useParams<{ slug: string }>()
  const post = blogPosts.find((p) => p.slug === slug)

  if (!post) {
    return <Navigate to={blogPosts.length ? "/blog" : "/"} replace />
  }

  return (
    <PageTransition>
      <article className="min-h-screen pt-28 pb-24">
        <div className="mx-auto max-w-3xl px-6">
          {/* Back button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Button variant="ghost" size="sm" asChild className="mb-8">
              <Link to="/blog">
                <ArrowLeft className="h-4 w-4" />
                Back to Blog
              </Link>
            </Button>
          </motion.div>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {/* Tags */}
            <div className="mb-4 flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="text-xs font-normal"
                >
                  {tag}
                </Badge>
              ))}
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {post.title}
            </h1>

            {/* Meta */}
            <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                {new Date(post.date).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                {post.readingTime}
              </span>
            </div>
          </motion.div>

          {/* Cover Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-8 overflow-hidden rounded-2xl"
          >
            <img
              src={post.coverImage}
              alt={post.title}
              className="h-64 w-full object-cover sm:h-80"
            />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="prose-custom mt-10"
          >
            {renderMarkdown(post.content)}
          </motion.div>

          {/* Bottom navigation */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-16 border-t border-border pt-8"
          >
            <Button variant="outline" asChild>
              <Link to="/blog">
                <ArrowLeft className="h-4 w-4" />
                Back to all posts
              </Link>
            </Button>
          </motion.div>
        </div>
      </article>
    </PageTransition>
  )
}
