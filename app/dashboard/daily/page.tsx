"use client"

import { DashboardNav } from "@/components/dashboard/dashboard-nav"
import { DailyOutfitCard } from "@/components/generator/daily-outfit-card"
import { Button } from "@/components/ui/button"
import { RefreshCw, Calendar } from "lucide-react"
import { useState, useEffect } from "react"
import type { OutfitRecommendation } from "@/lib/recommendation-engine"

export default function DailyOutfitPage() {
  const [dailyOutfit, setDailyOutfit] = useState<OutfitRecommendation | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const fetchDailyOutfit = async () => {
    setIsLoading(true)
    try {
      const response = await fetch("/api/recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "daily",
          season: "primavera",
          weather: { temp: 22, condition: "soleado" },
        }),
      })

      const data = await response.json()
      console.log("[v0] Daily outfit received:", data.recommendation)
      setDailyOutfit(data.recommendation)
    } catch (error) {
      console.error("[v0] Error fetching daily outfit:", error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchDailyOutfit()
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav />

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
                <Calendar className="w-8 h-8 text-primary" />
                Outfit del Día
              </h1>
              <p className="text-muted-foreground">Generado especialmente para ti basado en el clima y tus planes</p>
            </div>
            <Button variant="outline" className="gap-2 bg-transparent" onClick={fetchDailyOutfit} disabled={isLoading}>
              <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
              Generar Nuevo
            </Button>
          </div>

          {/* Daily Outfit */}
          <DailyOutfitCard outfit={dailyOutfit} isLoading={isLoading} />
        </div>
      </main>
    </div>
  )
}
