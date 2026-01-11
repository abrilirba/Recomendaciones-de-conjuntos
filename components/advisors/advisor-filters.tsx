"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { useState } from "react"

export function AdvisorFilters() {
  const [priceRange, setPriceRange] = useState([0, 5000])

  const specialties = [
    { id: "colorimetry", name: "Colorimetría", count: 12 },
    { id: "personal-style", name: "Estilo Personal", count: 18 },
    { id: "wardrobe", name: "Armario Cápsula", count: 8 },
    { id: "shopping", name: "Personal Shopper", count: 15 },
    { id: "events", name: "Eventos Especiales", count: 10 },
  ]

  const languages = [
    { id: "spanish", name: "Español" },
    { id: "english", name: "Inglés" },
    { id: "portuguese", name: "Portugués" },
  ]

  return (
    <Card className="sticky top-20">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Filtros</CardTitle>
          <Button variant="ghost" size="sm">
            Limpiar
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Verified Badge */}
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Checkbox id="verified" defaultChecked />
            <label
              htmlFor="verified"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Solo asesores verificados
            </label>
          </div>
        </div>

        <Separator />

        {/* Specialties */}
        <div className="space-y-3">
          <Label>Especialidades</Label>
          <div className="space-y-2">
            {specialties.map((specialty) => (
              <div key={specialty.id} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Checkbox id={specialty.id} />
                  <label
                    htmlFor={specialty.id}
                    className="text-sm cursor-pointer leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    {specialty.name}
                  </label>
                </div>
                <span className="text-xs text-muted-foreground">{specialty.count}</span>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Price Range */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label>Precio por Sesión</Label>
            <span className="text-sm text-muted-foreground">
              ${priceRange[0]} - ${priceRange[1]}
            </span>
          </div>
          <Slider value={priceRange} onValueChange={setPriceRange} max={5000} min={0} step={100} className="w-full" />
        </div>

        <Separator />

        {/* Languages */}
        <div className="space-y-3">
          <Label>Idiomas</Label>
          <div className="space-y-2">
            {languages.map((language) => (
              <div key={language.id} className="flex items-center space-x-2">
                <Checkbox id={language.id} />
                <label
                  htmlFor={language.id}
                  className="text-sm cursor-pointer leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  {language.name}
                </label>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Availability */}
        <div className="space-y-3">
          <Label>Disponibilidad</Label>
          <div className="flex flex-wrap gap-2">
            {["Hoy", "Esta Semana", "Este Mes"].map((option) => (
              <Badge
                key={option}
                variant="outline"
                className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
              >
                {option}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
