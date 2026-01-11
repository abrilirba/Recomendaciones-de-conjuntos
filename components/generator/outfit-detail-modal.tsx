"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, Share2, ShoppingBag, Check } from "lucide-react"
import Image from "next/image"
import { Separator } from "@/components/ui/separator"
import type { OutfitRecommendation } from "@/lib/recommendation-engine"

interface OutfitDetailModalProps {
  outfit: OutfitRecommendation
  onClose: () => void
}

export function OutfitDetailModal({ outfit, onClose }: OutfitDetailModalProps) {
  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Outfit Recomendado</DialogTitle>
          <DialogDescription>Basado en tu colorimetría y preferencias de estilo</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Match and Tags */}
          <div className="flex items-center gap-2">
            <Badge className="bg-primary text-primary-foreground">{outfit.score}% Match</Badge>
            <Badge variant="outline">{outfit.occasion}</Badge>
            <Badge variant="outline">Colorimetría: {outfit.colorimetryMatch}%</Badge>
            <Badge variant="outline">Estilo: {outfit.styleMatch}%</Badge>
          </div>

          {/* Main Image */}
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-muted">
            <Image
              src={outfit.items[0]?.imageUrl || "/placeholder.svg"}
              alt="Outfit preview"
              fill
              className="object-cover"
            />
          </div>

          {/* Why This Works */}
          <div className="bg-muted/50 rounded-lg p-4 space-y-2">
            <h3 className="font-semibold flex items-center gap-2">
              <Check className="w-5 h-5 text-primary" />
              Por qué este outfit funciona para ti
            </h3>
            <ul className="space-y-1 text-sm text-muted-foreground ml-7">
              {outfit.reasons.map((reason, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  {reason}
                </li>
              ))}
            </ul>
          </div>

          <Separator />

          {/* Items List */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Prendas del Outfit</h3>
            <div className="space-y-3">
              {outfit.items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 p-3 border border-border rounded-lg hover:bg-accent transition-colors"
                >
                  <div className="relative w-20 h-20 rounded-md overflow-hidden bg-muted shrink-0">
                    <Image src={item.imageUrl || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-muted-foreground">{item.category}</p>
                    {item.brand && <p className="text-xs text-muted-foreground mt-0.5">{item.brand}</p>}
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">${item.price.toLocaleString()} MXN</p>
                    <Button size="sm" variant="outline" className="mt-1 bg-transparent">
                      <ShoppingBag className="w-3 h-3 mr-1" />
                      Agregar
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Actions */}
          <div className="flex items-center justify-between pt-2">
            <div>
              <p className="text-sm text-muted-foreground">Precio total del outfit</p>
              <p className="text-2xl font-bold">${outfit.totalPrice.toLocaleString()} MXN</p>
            </div>

            <div className="flex items-center gap-2">
              <Button size="icon" variant="outline">
                <Heart className="w-4 h-4" />
              </Button>
              <Button size="icon" variant="outline">
                <Share2 className="w-4 h-4" />
              </Button>
              <Button size="lg">
                <ShoppingBag className="w-4 h-4 mr-2" />
                Comprar Todo el Outfit
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
