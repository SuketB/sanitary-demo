import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border mt-16 sm:mt-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12">
          <div>
            <h3 className="text-xl font-serif mb-4">Crown Bath</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Premium sanitaryware solutions for luxury wellness experiences.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-medium mb-4">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Home
              </Link>
              <Link href="/products" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Products
              </Link>
              <Link href="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Contact
              </Link>
            </nav>
          </div>

          <div>
            <h4 className="text-sm font-medium mb-4">Contact</h4>
            <p className="text-sm text-muted-foreground">Ready to transform your space? Get in touch with us today.</p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Crown Bath. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
