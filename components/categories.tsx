import Link from "next/link"
import { Card } from "@/components/ui/card"

const categories = [
  {
    id: "steam",
    title: "Steam Generator/Room",
    description: "Premium steam systems for ultimate relaxation",
    image: "/placeholder.svg?height=400&width=600",
  },
  {
    id: "jacuzzi",
    title: "Jacuzzi",
    description: "Therapeutic hydrotherapy solutions",
    image: "/placeholder.svg?height=400&width=600",
  },
  {
    id: "spa",
    title: "Spa",
    description: "Complete spa experiences for your home",
    image: "/placeholder.svg?height=400&width=600",
  },
  {
    id: "sauna",
    title: "Sauna Heater/Room",
    description: "Traditional and infrared sauna systems",
    image: "/placeholder.svg?height=400&width=600",
  },
]

export function Categories() {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-7xl">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-center mb-12 sm:mb-16">Our Collections</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {categories.map((category) => (
            <Link key={category.id} href={`/products/${category.id}`}>
              <Card className="group overflow-hidden border-border hover:border-foreground/20 hover:shadow-lg transition-all duration-300 cursor-pointer">
                <div className="aspect-[3/2] overflow-hidden bg-muted">
                  <img
                    src={category.image || "/placeholder.svg"}
                    alt={category.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 sm:p-8">
                  <h3 className="text-xl sm:text-2xl font-serif mb-2 group-hover:text-foreground transition-colors">
                    {category.title}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground">{category.description}</p>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
