import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Palette } from "lucide-react"

export function ColorimetrySection() {
  const colorSeasons = [
    { name: "Primavera", description: "Colores cálidos y brillantes", active: false },
    { name: "Verano", description: "Colores fríos y suaves", active: false },
    { name: "Otoño", description: "Colores cálidos y terrosos", active: false },
    { name: "Invierno", description: "Colores fríos e intensos", active: true },
  ]

  const favoriteColors = [
    { name: "Azul Profundo", hex: "#1e3a8a", category: "Principal" },
    { name: "Borgoña", hex: "#7c2d12", category: "Acento" },
    { name: "Verde Bosque", hex: "#14532d", category: "Principal" },
    { name: "Beige Cálido", hex: "#d4a574", category: "Neutral" },
    { name: "Gris Carbón", hex: "#374151", category: "Neutral" },
    { name: "Blanco Puro", hex: "#ffffff", category: "Base" },
    { name: "Negro Intenso", hex: "#000000", category: "Base" },
    { name: "Plata", hex: "#94a3b8", category: "Acento" },
  ]

  const avoidColors = [
    { name: "Naranja Brillante", hex: "#f97316" },
    { name: "Amarillo Pastel", hex: "#fef08a" },
    { name: "Rosa Chicle", hex: "#f9a8d4" },
    { name: "Verde Lima", hex: "#84cc16" },
  ]

  return (
    <div className="space-y-6">
      {/* Current Season */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Tu Tipo de Colorimetría</CardTitle>
              <CardDescription>Basado en tu tono de piel, ojos y cabello</CardDescription>
            </div>
            <Palette className="w-8 h-8 text-primary" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {colorSeasons.map((season) => (
              <div
                key={season.name}
                className={`p-4 rounded-lg border-2 text-center transition-all cursor-pointer ${
                  season.active ? "border-primary bg-primary/5" : "border-border hover:border-muted-foreground"
                }`}
              >
                <h3 className="font-semibold mb-1">{season.name}</h3>
                <p className="text-xs text-muted-foreground">{season.description}</p>
                {season.active && (
                  <Badge className="mt-2" variant="default">
                    Actual
                  </Badge>
                )}
              </div>
            ))}
          </div>
          <Button variant="outline" className="w-full mt-4 bg-transparent">
            Hacer Test de Colorimetría Nuevamente
          </Button>
        </CardContent>
      </Card>

      {/* Favorite Colors */}
      <Card>
        <CardHeader>
          <CardTitle>Colores que Te Favorecen</CardTitle>
          <CardDescription>Estos colores resaltan tu belleza natural</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {favoriteColors.map((color) => (
              <div key={color.hex} className="space-y-2">
                <div
                  className="w-full h-24 rounded-lg border-2 border-border shadow-sm"
                  style={{ backgroundColor: color.hex }}
                />
                <div>
                  <p className="text-sm font-medium">{color.name}</p>
                  <Badge variant="outline" className="text-xs">
                    {color.category}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Colors to Avoid */}
      <Card>
        <CardHeader>
          <CardTitle>Colores a Evitar</CardTitle>
          <CardDescription>Estos colores pueden no favorecerte tanto</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {avoidColors.map((color) => (
              <div key={color.hex} className="space-y-2">
                <div
                  className="w-full h-20 rounded-lg border-2 border-border opacity-60"
                  style={{ backgroundColor: color.hex }}
                />
                <p className="text-sm font-medium">{color.name}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
