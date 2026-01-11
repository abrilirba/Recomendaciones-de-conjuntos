import { redirect } from "next/navigation"
import { DashboardNav } from "@/components/dashboard/dashboard-nav"
import { OutfitRecommendations } from "@/components/dashboard/outfit-recommendations"
import { QuickActions } from "@/components/dashboard/quick-actions"
import { ColorimetryCard } from "@/components/dashboard/colorimetry-card"
import { RecentOutfits } from "@/components/dashboard/recent-outfits"
import { getUser, getUserProfile } from "@/lib/auth/auth-actions"
import { getSupabaseServerClient } from "@/lib/supabase/server"

export default async function DashboardPage() {
  const user = await getUser()

  if (!user) {
    redirect("/login")
  }

  const profile = await getUserProfile(user.id)
  const supabase = await getSupabaseServerClient()

  // Fetch user's colorimetry analysis
  const { data: colorimetry } = await supabase.from("colorimetry_analysis").select("*").eq("user_id", user.id).single()

  // Fetch recent outfits
  const { data: outfits } = await supabase
    .from("outfits")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(3)

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav />

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Welcome Section */}
        <div>
          <h1 className="text-3xl font-bold mb-2">Bienvenido de vuelta, {profile?.full_name || "Usuario"}</h1>
          <p className="text-muted-foreground">Aquí están tus recomendaciones personalizadas para hoy</p>
        </div>

        {/* Quick Actions */}
        <QuickActions />

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Outfit Recommendations */}
          <div className="lg:col-span-2 space-y-6">
            <OutfitRecommendations colorimetry={colorimetry} />
            <RecentOutfits outfits={outfits || []} />
          </div>

          {/* Right Column - Profile & Stats */}
          <div className="space-y-6">
            <ColorimetryCard colorimetry={colorimetry} />
          </div>
        </div>
      </main>
    </div>
  )
}
