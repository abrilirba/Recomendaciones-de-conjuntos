"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface Step2Props {
  data: any
  onNext: (data: any) => void
  onBack: () => void
}

export function OnboardingStep2({ data, onNext, onBack }: Step2Props) {
  const [formData, setFormData] = useState({
    skinTone: data.skinTone || "",
    hairColor: data.hairColor || "",
    eyeColor: data.eyeColor || "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onNext(formData)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Análisis de Colorimetría</CardTitle>
        <CardDescription>Estas características nos ayudan a determinar tu paleta de colores ideal</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-3">
            <Label>Tono de Piel</Label>
            <RadioGroup
              value={formData.skinTone}
              onValueChange={(value) => setFormData({ ...formData, skinTone: value })}
            >
              {["Muy claro", "Claro", "Medio", "Moreno", "Oscuro"].map((tone) => (
                <div
                  key={tone}
                  className="flex items-center space-x-2 border rounded-lg p-3 hover:bg-accent cursor-pointer"
                >
                  <RadioGroupItem value={tone.toLowerCase()} id={`skin-${tone}`} />
                  <Label htmlFor={`skin-${tone}`} className="flex-1 cursor-pointer">
                    {tone}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          <div className="space-y-3">
            <Label>Color de Cabello</Label>
            <RadioGroup
              value={formData.hairColor}
              onValueChange={(value) => setFormData({ ...formData, hairColor: value })}
            >
              {["Rubio", "Castaño claro", "Castaño oscuro", "Negro", "Rojo", "Gris/Blanco"].map((color) => (
                <div
                  key={color}
                  className="flex items-center space-x-2 border rounded-lg p-3 hover:bg-accent cursor-pointer"
                >
                  <RadioGroupItem value={color.toLowerCase()} id={`hair-${color}`} />
                  <Label htmlFor={`hair-${color}`} className="flex-1 cursor-pointer">
                    {color}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          <div className="space-y-3">
            <Label>Color de Ojos</Label>
            <RadioGroup
              value={formData.eyeColor}
              onValueChange={(value) => setFormData({ ...formData, eyeColor: value })}
            >
              {["Azul", "Verde", "Miel", "Café", "Negro"].map((color) => (
                <div
                  key={color}
                  className="flex items-center space-x-2 border rounded-lg p-3 hover:bg-accent cursor-pointer"
                >
                  <RadioGroupItem value={color.toLowerCase()} id={`eye-${color}`} />
                  <Label htmlFor={`eye-${color}`} className="flex-1 cursor-pointer">
                    {color}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          <div className="flex gap-2">
            <Button type="button" variant="outline" onClick={onBack} className="flex-1 bg-transparent">
              Atrás
            </Button>
            <Button
              type="submit"
              className="flex-1"
              disabled={!formData.skinTone || !formData.hairColor || !formData.eyeColor}
            >
              Continuar
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
