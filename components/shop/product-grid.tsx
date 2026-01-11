"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, ShoppingBag } from "lucide-react"
import Image from "next/image"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"
import { toggleFavorite } from "@/lib/db/favorites-actions"
import { addToCart } from "@/lib/db/cart-actions"

interface ProductGridProps {
  products: any[]
  colorimetry: any
  favorites: string[]
  userId?: string
}

export function ProductGrid({ products, colorimetry, favorites: initialFavorites, userId }: ProductGridProps) {
  const { toast } = useToast()
  const [favorites, setFavorites] = useState<string[]>(initialFavorites)
  const [loadingFavorite, setLoadingFavorite] = useState<string | null>(null)

  const handleToggleFavorite = async (productId: string) => {
    if (!userId) {
      toast({
        title: "Inicia sesión",
        description: "Debes iniciar sesión para agregar favoritos",
        variant: "destructive",
      })
      return
    }

    setLoadingFavorite(productId)
    const result = await toggleFavorite(userId, productId)

    if (result.error) {
      toast({
        title: "Error",
        description: result.error,
        variant: "destructive",
      })
    } else {
      setFavorites((prev) => (result.isFavorite ? [...prev, productId] : prev.filter((id) => id !== productId)))
      toast({
        title: result.isFavorite ? "Agregado a favoritos" : "Eliminado de favoritos",
      })
    }
    setLoadingFavorite(null)
  }

  const handleAddToCart = async (product: any) => {
    if (!userId) {
      toast({
        title: "Inicia sesión",
        description: "Debes iniciar sesión para agregar al carrito",
        variant: "destructive",
      })
      return
    }

    const result = await addToCart({
      userId,
      productId: product.id,
      selectedSize: product.sizes[0],
      selectedColor: product.colors[0],
      quantity: 1,
    })

    if (result.error) {
      toast({
        title: "Error",
        description: result.error,
        variant: "destructive",
      })
    } else {
      toast({
        title: "Agregado al carrito",
        description: `${product.name} se agregó a tu carrito`,
      })
    }
  }

  const isInPalette = (productColors: string[], userPalette: any) => {
    if (!userPalette) return false
    const allColors = [...(userPalette.primary || []), ...(userPalette.neutral || []), ...(userPalette.accent || [])]
    return productColors.some((color) =>
      allColors.some(
        (paletteColor: string) =>
          color.toLowerCase().includes(paletteColor.toLowerCase()) ||
          paletteColor.toLowerCase().includes(color.toLowerCase()),
      ),
    )
  }

  return (
    <div className="space-y-6">
      {/* Results Header */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">Mostrando {products.length} productos</p>
      </div>

      {/* Products Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => {
          const inPalette = isInPalette(product.colors, colorimetry?.color_palette)
          const isFavorite = favorites.includes(product.id)

          return (
            <Card key={product.id} className="group overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative aspect-[3/4] bg-muted overflow-hidden">
                <Image
                  src={product.image_url || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {inPalette && (
                  <div className="absolute top-2 left-2">
                    <Badge className="bg-primary text-primary-foreground">Tu Paleta</Badge>
                  </div>
                )}
                <button
                  onClick={() => handleToggleFavorite(product.id)}
                  disabled={loadingFavorite === product.id}
                  className="absolute top-2 right-2 w-8 h-8 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Heart className={`w-4 h-4 ${isFavorite ? "fill-red-500 text-red-500" : ""}`} />
                </button>
              </div>
              <CardContent className="p-4 space-y-3">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">{product.category}</p>
                  <h3 className="font-semibold line-clamp-2">{product.name}</h3>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold">${product.price.toLocaleString()}</span>
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <Button size="sm" className="flex-1 gap-2" onClick={() => handleAddToCart(product)}>
                    <ShoppingBag className="w-4 h-4" />
                    Agregar
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
