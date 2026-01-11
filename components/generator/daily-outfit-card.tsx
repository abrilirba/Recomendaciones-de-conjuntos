"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, Share2, ShoppingBag, Cloud, Thermometer, Sparkles } from "lucide-react"
import Image from "next/image"
import type { OutfitRecommendation } from "@/lib/recommendation-engine"

interface DailyOutfitCardProps {
  outfit: OutfitRecommendation | null
  isLoading: boolean
}

export function DailyOutfitCard({ outfit, isLoading }: DailyOutfitCardProps) {
  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <Sparkles className="w-12 h-12 animate-spin text-primary mb-4" />
          <p className="text-lg font-medium">Generando tu outfit perfecto para hoy...</p>
          <p className="text-sm text-muted-foreground">Analizando clima y preferencias</p>
        </CardContent>
      </Card>
    )
  }

  if (!outfit) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
            <Cloud className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold mb-2">No se pudo generar un outfit</h3>
          <p className="text-sm text-muted-foreground max-w-md">
            Intenta generar un nuevo outfit haciendo clic en el botón de arriba
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardContent className="p-6">
        <div className="space-y-6">
          {/* Weather Info */}
          <div className="flex items-center gap-4 p-4 bg-primary/5 rounded-lg border border-primary/20">
            <Cloud className="w-8 h-8 text-primary" />
            <div>
              <p className="font-semibold">Clima de Hoy</p>
              <p className="text-sm text-muted-foreground">Soleado • 22°C</p>
            </div>
            <Thermometer className="w-6 h-6 text-primary ml-auto" />
          </div>

          {/* Outfit Display */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Main Image */}
            <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-muted">
              <Image
                src={outfit.items[0]?.imageUrl || "/placeholder.svg"}
                alt="Outfit del día"
                fill
                className="object-cover"
              />
              <div className="absolute top-3 left-3">
                <Badge className="bg-primary text-primary-foreground text-base px-3 py-1">
                  {outfit.score}% Match Perfecto
                </Badge>
              </div>
            </div>

            {/* Details */}
            <div className="space-y-4">
              <div>
                <h2 className="text-2xl font-bold mb-2">Tu Outfit de Hoy</h2>
                <div className="space-y-1 mb-3">
                  {outfit.reasons.map((reason, idx) => (
                    <p key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="text-primary">•</span>
                      {reason}
                    </p>
                  ))}
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant="outline">{outfit.occasion}</Badge>
                  <Badge variant="outline">Colorimetría: {outfit.colorimetryMatch}%</Badge>
                  <Badge variant="outline">Estilo: {outfit.styleMatch}%</Badge>
                </div>
              </div>

              {/* Items Grid */}
              <div className="space-y-3">
                <h3 className="font-semibold">Prendas Incluidas</h3>
                {outfit.items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 p-2 border border-border rounded-lg">
                    <div className="relative w-16 h-16 rounded-md overflow-hidden bg-muted shrink-0">
                      <Image src={item.imageUrl || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{item.category}</p>
                    </div>
                    <p className="font-semibold text-sm">${item.price}</p>
                  </div>
                ))}
              </div>

              {/* Total and Actions */}
              <div className="pt-4 border-t space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Precio Total</span>
                  <span className="text-xl font-bold">${outfit.totalPrice.toLocaleString()} MXN</span>
                </div>

                <div className="flex gap-2">
                  <Button size="icon" variant="outline">
                    <Heart className="w-4 h-4" />
                  </Button>
                  <Button size="icon" variant="outline">
                    <Share2 className="w-4 h-4" />
                  </Button>
                  <Button className="flex-1 gap-2">
                    <ShoppingBag className="w-4 h-4" />
                    Comprar Outfit Completo
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
