import { contactLinks } from "@/data/contact"

export default function Footer() {
  return (
    <footer className="relative border-t border-border/50 bg-background/80 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-6">
        {contactLinks.length > 0 && (
          <div className="flex items-center gap-4">
            {contactLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/50 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                aria-label={link.name}
              >
                <link.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        )}
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Samuel. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
