"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, Share2, ShoppingBag, Eye, Sparkles } from "lucide-react"
import Image from "next/image"
import { useState } from "react"
import { OutfitDetailModal } from "./outfit-detail-modal"
import type { OutfitRecommendation } from "@/lib/recommendation-engine"

interface GeneratedOutfitsProps {
  recommendations: OutfitRecommendation[]
  isLoading: boolean
}

export function GeneratedOutfits({ recommendations, isLoading }: GeneratedOutfitsProps) {
  const [selectedOutfit, setSelectedOutfit] = useState<OutfitRecommendation | null>(null)

  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <Sparkles className="w-12 h-12 animate-spin text-primary mb-4" />
          <p className="text-lg font-medium">Generando tus outfits perfectos...</p>
          <p className="text-sm text-muted-foreground">Analizando tu colorimetría y preferencias</p>
        </CardContent>
      </Card>
    )
  }

  if (recommendations.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
            <Sparkles className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold mb-2">Genera tu primer outfit</h3>
          <p className="text-sm text-muted-foreground max-w-md">
            Usa el formulario de la izquierda para personalizar tus preferencias y generar combinaciones perfectas para
            ti
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Outfits Generados</CardTitle>
            <Badge variant="secondary">{recommendations.length} resultados</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {recommendations.map((outfit, index) => (
              <div
                key={index}
                className="border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="grid md:grid-cols-3 gap-4 p-4">
                  {/* Image - First item's image as outfit preview */}
                  <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-muted">
                    <Image
                      src={outfit.items[0]?.imageUrl || "/placeholder.svg"}
                      alt="Outfit preview"
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-2 left-2">
                      <Badge className="bg-primary text-primary-foreground">{outfit.score}% Match</Badge>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="md:col-span-2 space-y-4">
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Outfit {index + 1}</h3>
                      <div className="space-y-1">
                        {outfit.reasons.map((reason, idx) => (
                          <p key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                            <span className="text-primary">•</span>
                            {reason}
                          </p>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant="outline">{outfit.occasion}</Badge>
                      <Badge variant="outline">Colorimetría: {outfit.colorimetryMatch}%</Badge>
                      <Badge variant="outline">Estilo: {outfit.styleMatch}%</Badge>
                      <Badge variant="outline">{outfit.items.length} prendas</Badge>
                    </div>

                    {/* Items Preview */}
                    <div className="grid grid-cols-4 gap-2">
                      {outfit.items.map((item) => (
                        <div key={item.id} className="space-y-1">
                          <div className="aspect-square relative rounded-md overflow-hidden bg-muted border border-border">
                            <Image
                              src={item.imageUrl || "/placeholder.svg"}
                              alt={item.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <p className="text-xs text-muted-foreground truncate">{item.category}</p>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t">
                      <div>
                        <p className="text-sm text-muted-foreground">Precio total</p>
                        <p className="text-xl font-bold">${outfit.totalPrice.toLocaleString()} MXN</p>
                      </div>

                      <div className="flex items-center gap-2">
                        <Button size="icon" variant="outline">
                          <Heart className="w-4 h-4" />
                        </Button>
                        <Button size="icon" variant="outline">
                          <Share2 className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" onClick={() => setSelectedOutfit(outfit)}>
                          <Eye className="w-4 h-4 mr-2" />
                          Ver Detalles
                        </Button>
                        <Button>
                          <ShoppingBag className="w-4 h-4 mr-2" />
                          Comprar
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {selectedOutfit && <OutfitDetailModal outfit={selectedOutfit} onClose={() => setSelectedOutfit(null)} />}
    </>
  )
}
