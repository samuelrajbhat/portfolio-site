import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { Calendar, Clock, ArrowRight } from "lucide-react"
import { blogPosts, type BlogPost } from "@/data/blogs"
import { Badge } from "@/components/ui/badge"
import SectionHeading from "@/components/layout/SectionHeading"
import PageTransition from "@/components/layout/PageTransition"

function BlogCard({ post, index }: { post: BlogPost; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link to={`/blog/${post.slug}`} className="group block">
        <div className="overflow-hidden rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm transition-all duration-500 hover:border-violet-500/30 hover:shadow-2xl hover:shadow-violet-500/5">
          {/* Cover Image */}
          <div className="relative h-48 overflow-hidden sm:h-56">
            <img
              src={post.coverImage}
              alt={post.title}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Tags */}
            <div className="mb-3 flex flex-wrap gap-1.5">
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

            <h3 className="text-xl font-semibold text-foreground transition-colors group-hover:text-violet-400">
              {post.title}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-2">
              {post.description}
            </p>

            {/* Meta */}
            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {new Date(post.date).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {post.readingTime}
                </span>
              </div>
              <span className="flex items-center gap-1 text-xs font-medium text-violet-400 opacity-0 transition-opacity group-hover:opacity-100">
                Read more
                <ArrowRight className="h-3 w-3" />
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export default function BlogList() {
  return (
    <PageTransition>
      <section className="min-h-screen pt-32 pb-24">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            title="Blog"
            subtitle="Thoughts, tutorials, and insights on software engineering, AI, and technology"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {blogPosts.map((post, index) => (
              <BlogCard key={post.slug} post={post} index={index} />
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
