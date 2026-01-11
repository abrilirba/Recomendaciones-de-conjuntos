import { DashboardNav } from "@/components/dashboard/dashboard-nav"
import { LookbookGrid } from "@/components/lookbook/lookbook-grid"
import { LookbookCollections } from "@/components/lookbook/lookbook-collections"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

export default function LookbookPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardNav />

      <main className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Mi Lookbook</h1>
              <p className="text-muted-foreground">Todos tus outfits favoritos organizados en un solo lugar</p>
            </div>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Nueva Colección
            </Button>
          </div>

          {/* Collections */}
          <LookbookCollections />

          {/* Saved Outfits */}
          <LookbookGrid />
        </div>
      </main>
    </div>
  )
}
