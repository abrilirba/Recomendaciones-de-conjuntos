"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"

export function StylePreferences() {
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)

  const styleCategories = [
    { id: "casual", name: "Casual", selected: true },
    { id: "elegant", name: "Elegante", selected: true },
    { id: "sporty", name: "Deportivo", selected: false },
    { id: "boho", name: "Bohemio", selected: false },
    { id: "classic", name: "Clásico", selected: true },
    { id: "trendy", name: "Moderno", selected: true },
    { id: "minimalist", name: "Minimalista", selected: false },
    { id: "romantic", name: "Romántico", selected: false },
  ]

  const occasions = [
    { id: "work", name: "Trabajo", selected: true },
    { id: "casual", name: "Casual", selected: true },
    { id: "formal", name: "Formal", selected: true },
    { id: "party", name: "Fiesta", selected: false },
    { id: "sport", name: "Deporte", selected: false },
    { id: "beach", name: "Playa", selected: false },
  ]

  const [styles, setStyles] = useState(styleCategories)
  const [selectedOccasions, setSelectedOccasions] = useState(occasions)

  const toggleStyle = (id: string) => {
    setStyles(styles.map((s) => (s.id === id ? { ...s, selected: !s.selected } : s)))
  }

  const toggleOccasion = (id: string) => {
    setSelectedOccasions(selectedOccasions.map((o) => (o.id === id ? { ...o, selected: !o.selected } : o)))
  }

  const handleSave = () => {
    setIsLoading(true)
    setTimeout(() => {
      toast({
        title: "Preferencias guardadas",
        description: "Tus preferencias de estilo han sido actualizadas.",
      })
      setIsLoading(false)
    }, 1000)
  }

  return (
    <div className="space-y-6">
      {/* Style Preferences */}
      <Card>
        <CardHeader>
          <CardTitle>Estilos que Te Gustan</CardTitle>
          <CardDescription>Selecciona los estilos que más te representan</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {styles.map((style) => (
              <Badge
                key={style.id}
                variant={style.selected ? "default" : "outline"}
                className="cursor-pointer px-4 py-2 text-sm"
                onClick={() => toggleStyle(style.id)}
              >
                {style.name}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Occasions */}
      <Card>
        <CardHeader>
          <CardTitle>Ocasiones Frecuentes</CardTitle>
          <CardDescription>¿Para qué ocasiones necesitas outfits con más frecuencia?</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {selectedOccasions.map((occasion) => (
              <Badge
                key={occasion.id}
                variant={occasion.selected ? "default" : "outline"}
                className="cursor-pointer px-4 py-2 text-sm"
                onClick={() => toggleOccasion(occasion.id)}
              >
                {occasion.name}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Body Type & Preferences */}
      <Card>
        <CardHeader>
          <CardTitle>Preferencias Adicionales</CardTitle>
          <CardDescription>Información que nos ayuda a personalizar mejor tus recomendaciones</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <h4 className="text-sm font-medium">Tipo de Cuerpo</h4>
            <div className="flex flex-wrap gap-2">
              {["Triángulo", "Triángulo Invertido", "Rectángulo", "Reloj de Arena", "Óvalo"].map((type) => (
                <Badge key={type} variant="outline" className="cursor-pointer px-4 py-2">
                  {type}
                </Badge>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-medium">Preferencias de Ajuste</h4>
            <div className="flex flex-wrap gap-2">
              {["Ajustado", "Regular", "Holgado", "Oversized"].map((fit) => (
                <Badge key={fit} variant="outline" className="cursor-pointer px-4 py-2">
                  {fit}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-2">
        <Button variant="outline" disabled={isLoading}>
          Cancelar
        </Button>
        <Button onClick={handleSave} disabled={isLoading}>
          {isLoading ? "Guardando..." : "Guardar Preferencias"}
        </Button>
      </div>
    </div>
  )
}
