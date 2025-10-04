import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link href="/" className="text-xl sm:text-2xl font-serif tracking-tight">
            Crown Bath
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm text-foreground/70 hover:text-foreground transition-colors">
              Home
            </Link>
            <Link href="/products" className="text-sm text-foreground/70 hover:text-foreground transition-colors">
              Products
            </Link>
            <Link href="/contact" className="text-sm text-foreground/70 hover:text-foreground transition-colors">
              Contact
            </Link>
          </nav>

          <Link href="/contact">
            <Button variant="outline" size="sm" className="text-xs sm:text-sm bg-transparent">
              Get in Touch
            </Button>
          </Link>
        </div>
      </div>
    </header>
  )
}
