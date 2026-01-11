import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export function RecentOutfits() {
  const outfits = [
    { id: 1, name: "Look Casual", date: "Hace 2 días", image: "/casual-outfit.png" },
    { id: 2, name: "Business", date: "Hace 5 días", image: "/business-outfit.jpg" },
    { id: 3, name: "Weekend", date: "Hace 1 semana", image: "/weekend-outfit.jpg" },
    { id: 4, name: "Elegante", date: "Hace 2 semanas", image: "/elegant-outfit.jpg" },
  ]

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Outfits Recientes</CardTitle>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/dashboard/lookbook" className="gap-1">
            Ver Todos <ArrowRight className="w-4 h-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-4 gap-4">
          {outfits.map((outfit) => (
            <div key={outfit.id} className="space-y-2">
              <div className="aspect-square relative rounded-lg overflow-hidden border border-border hover:shadow-md transition-shadow cursor-pointer">
                <Image src={outfit.image || "/placeholder.svg"} alt={outfit.name} fill className="object-cover" />
              </div>
              <div>
                <p className="text-sm font-medium">{outfit.name}</p>
                <p className="text-xs text-muted-foreground">{outfit.date}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
