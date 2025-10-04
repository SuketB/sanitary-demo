import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductGallery } from "@/components/product-gallery"
import { notFound } from "next/navigation"

const categoryData = {
  steam: {
    title: "Steam Generator/Room",
    description:
      "Experience the therapeutic benefits of steam with our premium steam room systems. Perfect for relaxation and wellness.",
  },
  jacuzzi: {
    title: "Jacuzzi",
    description:
      "Indulge in hydrotherapy with our luxurious jacuzzi collection. Designed for comfort and therapeutic benefits.",
  },
  spa: {
    title: "Spa",
    description:
      "Create your personal spa retreat with our comprehensive spa solutions. Luxury and relaxation combined.",
  },
  sauna: {
    title: "Sauna Heater/Room",
    description:
      "Traditional and modern sauna systems for the ultimate wellness experience. Heat therapy at its finest.",
  },
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category: categorySlug } = await params
  const category = categoryData[categorySlug as keyof typeof categoryData]

  if (!category) {
    notFound()
  }

  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-24 sm:pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12 sm:mb-16">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif tracking-tight mb-4">{category.title}</h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
              {category.description}
            </p>
          </div>

          <ProductGallery category={categorySlug} />
        </div>
      </div>
      <Footer />
    </main>
  )
}
