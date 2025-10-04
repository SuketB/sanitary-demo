"use client"

import { Card } from "@/components/ui/card"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"

const products = {
  steam: [
    { id: 1, image: "/placeholder.svg?height=500&width=500" },
    { id: 2, image: "/placeholder.svg?height=500&width=500" },
    { id: 3, image: "/placeholder.svg?height=500&width=500" },
    { id: 4, image: "/placeholder.svg?height=500&width=500" },
    { id: 5, image: "/placeholder.svg?height=500&width=500" },
    { id: 6, image: "/placeholder.svg?height=500&width=500" },
  ],
  jacuzzi: [
    { id: 1, image: "/placeholder.svg?height=500&width=500" },
    { id: 2, image: "/placeholder.svg?height=500&width=500" },
    { id: 3, image: "/placeholder.svg?height=500&width=500" },
    { id: 4, image: "/placeholder.svg?height=500&width=500" },
    { id: 5, image: "/placeholder.svg?height=500&width=500" },
    { id: 6, image: "/placeholder.svg?height=500&width=500" },
  ],
  spa: [
    { id: 1, image: "/placeholder.svg?height=500&width=500" },
    { id: 2, image: "/placeholder.svg?height=500&width=500" },
    { id: 3, image: "/placeholder.svg?height=500&width=500" },
    { id: 4, image: "/placeholder.svg?height=500&width=500" },
    { id: 5, image: "/placeholder.svg?height=500&width=500" },
    { id: 6, image: "/placeholder.svg?height=500&width=500" },
  ],
  sauna: [
    { id: 1, image: "/placeholder.svg?height=500&width=500" },
    { id: 2, image: "/placeholder.svg?height=500&width=500" },
    { id: 3, image: "/placeholder.svg?height=500&width=500" },
    { id: 4, image: "/placeholder.svg?height=500&width=500" },
    { id: 5, image: "/placeholder.svg?height=500&width=500" },
    { id: 6, image: "/placeholder.svg?height=500&width=500" },
  ],
}

export function ProductGallery({ category }: { category: string }) {
  const categoryProducts = products[category as keyof typeof products] || []

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
      {categoryProducts.map((product) => (
        <Dialog key={product.id}>
          <DialogTrigger asChild>
            <Card className="group overflow-hidden cursor-pointer hover:border-secondary transition-all duration-300">
              <div className="aspect-square overflow-hidden bg-muted">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={`Product ${product.id}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
            </Card>
          </DialogTrigger>
          <DialogContent className="max-w-4xl p-0 overflow-hidden">
            <div className="aspect-square w-full bg-muted">
              <img
                src={product.image || "/placeholder.svg"}
                alt={`Product ${product.id}`}
                className="w-full h-full object-contain"
              />
            </div>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  )
}
