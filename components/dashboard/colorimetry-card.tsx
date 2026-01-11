import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Palette } from "lucide-react"
import Link from "next/link"

export function ColorimetryCard() {
  const colors = [
    { name: "Azul Profundo", hex: "#1e3a8a" },
    { name: "Borgoña", hex: "#7c2d12" },
    { name: "Verde Bosque", hex: "#14532d" },
    { name: "Beige Cálido", hex: "#d4a574" },
  ]

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Tu Paleta de Colores</CardTitle>
          <Palette className="w-5 h-5 text-primary" />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Tipo de Colorimetría</span>
            <Badge>Invierno Profundo</Badge>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-medium">Colores que te favorecen</p>
          <div className="grid grid-cols-2 gap-2">
            {colors.map((color) => (
              <div key={color.hex} className="space-y-1">
                <div className="w-full h-12 rounded-md border border-border" style={{ backgroundColor: color.hex }} />
                <p className="text-xs text-muted-foreground">{color.name}</p>
              </div>
            ))}
          </div>
        </div>

        <Button variant="outline" className="w-full bg-transparent" asChild>
          <Link href="/dashboard/profile?tab=colorimetry">Ver Paleta Completa</Link>
        </Button>
      </CardContent>
    </Card>
  )
}
