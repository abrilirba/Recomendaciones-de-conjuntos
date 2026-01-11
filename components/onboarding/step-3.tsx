"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface Step3Props {
  data: any
  onNext: (data: any) => void
  onBack: () => void
}

export function OnboardingStep3({ data, onNext, onBack }: Step3Props) {
  const styleOptions = ["Casual", "Elegante", "Deportivo", "Bohemio", "Clásico", "Moderno", "Minimalista", "Romántico"]

  const [selectedStyles, setSelectedStyles] = useState<string[]>(data.stylePreferences || [])

  const toggleStyle = (style: string) => {
    setSelectedStyles((prev) => (prev.includes(style) ? prev.filter((s) => s !== style) : [...prev, style]))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onNext({ stylePreferences: selectedStyles })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Preferencias de Estilo</CardTitle>
        <CardDescription>Selecciona los estilos que más te representan (puedes elegir varios)</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-3">
            <Label>Estilos Favoritos</Label>
            <div className="flex flex-wrap gap-2">
              {styleOptions.map((style) => (
                <Badge
                  key={style}
                  variant={selectedStyles.includes(style) ? "default" : "outline"}
                  className="cursor-pointer px-4 py-2 text-sm"
                  onClick={() => toggleStyle(style)}
                >
                  {style}
                </Badge>
              ))}
            </div>
          </div>

          <div className="flex gap-2">
            <Button type="button" variant="outline" onClick={onBack} className="flex-1 bg-transparent">
              Atrás
            </Button>
            <Button type="submit" className="flex-1" disabled={selectedStyles.length === 0}>
              Continuar
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
