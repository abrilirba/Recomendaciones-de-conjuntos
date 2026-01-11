"use client"

import { DashboardNav } from "@/components/dashboard/dashboard-nav"
import { OutfitGeneratorForm } from "@/components/generator/outfit-generator-form"
import { GeneratedOutfits } from "@/components/generator/generated-outfits"
import { useState } from "react"
import type { OutfitRecommendation } from "@/lib/recommendation-engine"

export default function GeneratorPage() {
  const [recommendations, setRecommendations] = useState<OutfitRecommendation[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const handleGenerate = async (filters: {
    occasion?: string
    season?: string
    weather?: string
    formality?: number
    colors?: string[]
    style?: string
  }) => {
    setIsLoading(true)
    try {
      const response = await fetch("/api/recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "custom",
          occasion: filters.occasion,
          season: filters.season,
          weather: filters.weather,
        }),
      })

      const data = await response.json()
      console.log("[v0] Recommendations received:", data.recommendations?.length || 0)
      setRecommendations(data.recommendations || [])
    } catch (error) {
      console.error("[v0] Error fetching recommendations:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav />

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold mb-2">Generador de Outfits</h1>
            <p className="text-muted-foreground">Crea combinaciones perfectas basadas en tu estilo y la ocasión</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left Column - Form */}
            <div className="lg:col-span-1">
              <OutfitGeneratorForm onGenerate={handleGenerate} isGenerating={isLoading} />
            </div>

            {/* Right Column - Results */}
            <div className="lg:col-span-2">
              <GeneratedOutfits recommendations={recommendations} isLoading={isLoading} />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
