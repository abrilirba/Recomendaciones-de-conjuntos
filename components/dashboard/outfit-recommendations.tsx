import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, Share2 } from "lucide-react"
import Image from "next/image"

export function OutfitRecommendations() {
  const recommendations = [
    {
      id: 1,
      name: "Casual Elegante",
      occasion: "Oficina",
      season: "Primavera",
      items: 3,
      match: 95,
      image: "/elegant-casual-outfit.jpg",
    },
    {
      id: 2,
      name: "Noche Especial",
      occasion: "Cena",
      season: "Todo el año",
      items: 4,
      match: 92,
      image: "/elegant-dinner-outfit.png",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recomendaciones para Ti</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-2 gap-4">
          {recommendations.map((outfit) => (
            <div
              key={outfit.id}
              className="group relative rounded-lg overflow-hidden border border-border hover:shadow-lg transition-shadow"
            >
              <div className="aspect-[3/4] relative bg-muted">
                <Image src={outfit.image || "/placeholder.svg"} alt={outfit.name} fill className="object-cover" />
                <div className="absolute top-2 right-2 flex gap-2">
                  <Button size="icon" variant="secondary" className="h-8 w-8 rounded-full">
                    <Heart className="h-4 w-4" />
                  </Button>
                  <Button size="icon" variant="secondary" className="h-8 w-8 rounded-full">
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
                <div className="absolute top-2 left-2">
                  <Badge className="bg-primary text-primary-foreground">{outfit.match}% Match</Badge>
                </div>
              </div>
              <div className="p-4 space-y-2">
                <h3 className="font-semibold">{outfit.name}</h3>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Badge variant="outline">{outfit.occasion}</Badge>
                  <Badge variant="outline">{outfit.season}</Badge>
                </div>
                <p className="text-sm text-muted-foreground">{outfit.items} prendas</p>
                <Button className="w-full">Ver Detalles</Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
