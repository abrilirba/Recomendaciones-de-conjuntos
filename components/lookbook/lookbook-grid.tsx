"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, Share2, Trash2, MoreVertical } from "lucide-react"
import Image from "next/image"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useToast } from "@/hooks/use-toast"

export function LookbookGrid() {
  const { toast } = useToast()
  const [outfits, setOutfits] = useState([
    {
      id: 1,
      name: "Elegancia Profesional",
      collection: "Trabajo",
      date: "15 Ene 2025",
      image: "/placeholder.svg?key=lookbook1",
      items: 4,
    },
    {
      id: 2,
      name: "Casual Sofisticado",
      collection: "Casual",
      date: "12 Ene 2025",
      image: "/placeholder.svg?key=lookbook2",
      items: 4,
    },
    {
      id: 3,
      name: "Noche Especial",
      collection: "Eventos",
      date: "8 Ene 2025",
      image: "/placeholder.svg?key=lookbook3",
      items: 4,
    },
    {
      id: 4,
      name: "Look Casual Primaveral",
      collection: "Casual",
      date: "5 Ene 2025",
      image: "/placeholder.svg?key=lookbook4",
      items: 4,
    },
    {
      id: 5,
      name: "Business Chic",
      collection: "Trabajo",
      date: "3 Ene 2025",
      image: "/placeholder.svg?key=lookbook5",
      items: 3,
    },
    {
      id: 6,
      name: "Weekend Vibes",
      collection: "Casual",
      date: "1 Ene 2025",
      image: "/placeholder.svg?key=lookbook6",
      items: 3,
    },
  ])

  const handleDelete = (id: number, name: string) => {
    setOutfits(outfits.filter((o) => o.id !== id))
    toast({
      title: "Outfit eliminado",
      description: `${name} se eliminó de tu lookbook`,
    })
  }

  const handleShare = (name: string) => {
    toast({
      title: "Compartir outfit",
      description: `Compartiendo ${name}...`,
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Mis Outfits Guardados</h2>
        <p className="text-sm text-muted-foreground">{outfits.length} outfits</p>
      </div>

      <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
        {outfits.map((outfit) => (
          <Card key={outfit.id} className="group overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative aspect-[3/4] bg-muted">
              <Image
                src={outfit.image || "/placeholder.svg"}
                alt={outfit.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />

              {/* Hover Actions */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <Button size="icon" variant="secondary" className="h-10 w-10">
                  <Heart className="w-5 h-5 fill-red-500 text-red-500" />
                </Button>
                <Button size="icon" variant="secondary" className="h-10 w-10" onClick={() => handleShare(outfit.name)}>
                  <Share2 className="w-5 h-5" />
                </Button>
              </div>

              {/* Menu */}
              <div className="absolute top-2 right-2">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button size="icon" variant="secondary" className="h-8 w-8">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>Editar</DropdownMenuItem>
                    <DropdownMenuItem>Mover a colección</DropdownMenuItem>
                    <DropdownMenuItem>Duplicar</DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive" onClick={() => handleDelete(outfit.id, outfit.name)}>
                      <Trash2 className="w-4 h-4 mr-2" />
                      Eliminar
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>

            <CardContent className="p-4 space-y-2">
              <h3 className="font-semibold line-clamp-1">{outfit.name}</h3>
              <div className="flex items-center justify-between text-sm">
                <Badge variant="outline">{outfit.collection}</Badge>
                <span className="text-muted-foreground">{outfit.items} prendas</span>
              </div>
              <p className="text-xs text-muted-foreground">{outfit.date}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
