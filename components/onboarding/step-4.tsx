"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface Step4Props {
  data: any
  onNext: (data: any) => void
  onBack: () => void
}

export function OnboardingStep4({ data, onNext, onBack }: Step4Props) {
  const occasionOptions = ["Trabajo", "Casual", "Formal", "Fiesta", "Deporte", "Playa", "Viaje", "Cita"]

  const [selectedOccasions, setSelectedOccasions] = useState<string[]>(data.occasions || [])

  const toggleOccasion = (occasion: string) => {
    setSelectedOccasions((prev) => (prev.includes(occasion) ? prev.filter((o) => o !== occasion) : [...prev, occasion]))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onNext({ occasions: selectedOccasions })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Ocasiones Frecuentes</CardTitle>
        <CardDescription>¿Para qué ocasiones necesitas outfits con más frecuencia?</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-3">
            <Label>Ocasiones</Label>
            <div className="flex flex-wrap gap-2">
              {occasionOptions.map((occasion) => (
                <Badge
                  key={occasion}
                  variant={selectedOccasions.includes(occasion) ? "default" : "outline"}
                  className="cursor-pointer px-4 py-2 text-sm"
                  onClick={() => toggleOccasion(occasion)}
                >
                  {occasion}
                </Badge>
              ))}
            </div>
          </div>

          <div className="bg-muted/50 rounded-lg p-4 space-y-2">
            <h3 className="font-semibold text-sm">¡Casi listo!</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Con esta información podremos crear recomendaciones personalizadas perfectas para ti. Siempre puedes
              actualizar tus preferencias desde tu perfil.
            </p>
          </div>

          <div className="flex gap-2">
            <Button type="button" variant="outline" onClick={onBack} className="flex-1 bg-transparent">
              Atrás
            </Button>
            <Button type="submit" className="flex-1" disabled={selectedOccasions.length === 0}>
              Finalizar
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
