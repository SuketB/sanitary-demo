import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Categories } from "@/components/categories"

export default function ProductsPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-24 sm:pt-32 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-5xl text-center mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif tracking-tight mb-4">Our Products</h1>
          <p className="text-base sm:text-lg text-muted-foreground text-pretty leading-relaxed">
            Explore our complete range of luxury wellness solutions
          </p>
        </div>
        <Categories />
      </div>
      <Footer />
    </main>
  )
}
