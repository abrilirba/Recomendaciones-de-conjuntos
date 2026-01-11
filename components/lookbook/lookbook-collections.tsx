"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Folder } from "lucide-react"

export function LookbookCollections() {
  const collections = [
    { id: 1, name: "Todos", count: 24, active: true },
    { id: 2, name: "Trabajo", count: 8, active: false },
    { id: 3, name: "Casual", count: 10, active: false },
    { id: 4, name: "Eventos", count: 4, active: false },
    { id: 5, name: "Verano 2025", count: 6, active: false },
  ]

  return (
    <div className="flex gap-3 overflow-x-auto pb-2">
      {collections.map((collection) => (
        <Card
          key={collection.id}
          className={`shrink-0 cursor-pointer transition-all hover:shadow-md ${
            collection.active ? "border-primary bg-primary/5" : ""
          }`}
        >
          <CardContent className="p-4 flex items-center gap-3">
            <Folder className={`w-5 h-5 ${collection.active ? "text-primary" : "text-muted-foreground"}`} />
            <div>
              <p className="font-medium">{collection.name}</p>
              <p className="text-xs text-muted-foreground">{collection.count} outfits</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
