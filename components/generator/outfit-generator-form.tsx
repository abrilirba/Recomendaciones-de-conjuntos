"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Wand2 } from "lucide-react"
import { Slider } from "@/components/ui/slider"

interface OutfitGeneratorFormProps {
  onGenerate: (filters: {
    occasion?: string
    season?: string
    weather?: string
    formality?: number
    colors?: string[]
    style?: string
  }) => Promise<void>
  isGenerating: boolean
}

export function OutfitGeneratorForm({ onGenerate, isGenerating }: OutfitGeneratorFormProps) {
  const [formData, setFormData] = useState({
    occasion: "",
    season: "",
    weather: "",
    formality: 5,
    colors: [] as string[],
    style: "",
  })

  const colorOptions = [
    { name: "Azul", value: "blue" },
    { name: "Negro", value: "black" },
    { name: "Blanco", value: "white" },
    { name: "Gris", value: "gray" },
    { name: "Beige", value: "beige" },
    { name: "Marrón", value: "brown" },
    { name: "Verde", value: "green" },
    { name: "Rojo", value: "red" },
  ]

  const toggleColor = (color: string) => {
    setFormData((prev) => ({
      ...prev,
      colors: prev.colors.includes(color) ? prev.colors.filter((c) => c !== color) : [...prev.colors, color],
    }))
  }

  const handleGenerate = () => {
    onGenerate(formData)
  }

  const handleQuickGenerate = () => {
    onGenerate({
      occasion: "casual",
      season: "primavera",
      weather: "warm",
    })
  }

  return (
    <Card className="sticky top-20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wand2 className="w-5 h-5" />
          Personaliza tu Outfit
        </CardTitle>
        <CardDescription>Configura tus preferencias para generar el look perfecto</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Quick Generate */}
        <Button onClick={handleQuickGenerate} className="w-full gap-2" variant="secondary" disabled={isGenerating}>
          <Sparkles className="w-4 h-4" />
          Generar con IA Rápida
        </Button>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-card px-2 text-muted-foreground">O personaliza</span>
          </div>
        </div>

        {/* Occasion */}
        <div className="space-y-2">
          <Label htmlFor="occasion">Ocasión</Label>
          <Select value={formData.occasion} onValueChange={(value) => setFormData({ ...formData, occasion: value })}>
            <SelectTrigger id="occasion">
              <SelectValue placeholder="Selecciona una ocasión" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="trabajo">Trabajo</SelectItem>
              <SelectItem value="casual">Casual</SelectItem>
              <SelectItem value="formal">Evento Formal</SelectItem>
              <SelectItem value="fiesta">Fiesta</SelectItem>
              <SelectItem value="deporte">Deportivo</SelectItem>
              <SelectItem value="playa">Playa</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Season */}
        <div className="space-y-2">
          <Label htmlFor="season">Temporada</Label>
          <Select value={formData.season} onValueChange={(value) => setFormData({ ...formData, season: value })}>
            <SelectTrigger id="season">
              <SelectValue placeholder="Selecciona una temporada" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="primavera">Primavera</SelectItem>
              <SelectItem value="verano">Verano</SelectItem>
              <SelectItem value="otoño">Otoño</SelectItem>
              <SelectItem value="invierno">Invierno</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Weather */}
        <div className="space-y-2">
          <Label htmlFor="weather">Clima</Label>
          <Select value={formData.weather} onValueChange={(value) => setFormData({ ...formData, weather: value })}>
            <SelectTrigger id="weather">
              <SelectValue placeholder="Selecciona el clima" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="hot">Calor (25°C+)</SelectItem>
              <SelectItem value="warm">Templado (15-25°C)</SelectItem>
              <SelectItem value="cool">Fresco (10-15°C)</SelectItem>
              <SelectItem value="cold">Frío (-10°C)</SelectItem>
              <SelectItem value="rainy">Lluvioso</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Formality Slider */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label>Nivel de Formalidad</Label>
            <span className="text-sm text-muted-foreground">{formData.formality}/10</span>
          </div>
          <Slider
            value={[formData.formality]}
            onValueChange={(value) => setFormData({ ...formData, formality: value[0] })}
            max={10}
            min={1}
            step={1}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Casual</span>
            <span>Formal</span>
          </div>
        </div>

        {/* Colors */}
        <div className="space-y-2">
          <Label>Colores Preferidos (Opcional)</Label>
          <div className="flex flex-wrap gap-2">
            {colorOptions.map((color) => (
              <Badge
                key={color.value}
                variant={formData.colors.includes(color.value) ? "default" : "outline"}
                className="cursor-pointer"
                onClick={() => toggleColor(color.value)}
              >
                {color.name}
              </Badge>
            ))}
          </div>
        </div>

        {/* Style */}
        <div className="space-y-2">
          <Label htmlFor="style">Estilo</Label>
          <Select value={formData.style} onValueChange={(value) => setFormData({ ...formData, style: value })}>
            <SelectTrigger id="style">
              <SelectValue placeholder="Selecciona un estilo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="casual">Casual</SelectItem>
              <SelectItem value="elegante">Elegante</SelectItem>
              <SelectItem value="deportivo">Deportivo</SelectItem>
              <SelectItem value="bohemio">Bohemio</SelectItem>
              <SelectItem value="clasico">Clásico</SelectItem>
              <SelectItem value="minimalista">Minimalista</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Generate Button */}
        <Button onClick={handleGenerate} className="w-full gap-2" disabled={isGenerating}>
          {isGenerating ? (
            <>
              <Sparkles className="w-4 h-4 animate-spin" />
              Generando...
            </>
          ) : (
            <>
              <Wand2 className="w-4 h-4" />
              Generar Outfits
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  )
}
