import { DashboardNav } from "@/components/dashboard/dashboard-nav"
import { ShopFilters } from "@/components/shop/shop-filters"
import { ProductGrid } from "@/components/shop/product-grid"
import { getSupabaseServerClient } from "@/lib/supabase/server"
import { getUser } from "@/lib/auth/auth-actions"

export default async function ShopPage() {
  const supabase = await getSupabaseServerClient()
  const user = await getUser()

  // Fetch all products
  const { data: products } = await supabase.from("products").select("*").order("created_at", { ascending: false })

  // Fetch user's colorimetry if logged in
  let colorimetry = null
  if (user) {
    const { data } = await supabase.from("colorimetry_analysis").select("*").eq("user_id", user.id).single()
    colorimetry = data
  }

  // Fetch user's favorites if logged in
  let favorites: string[] = []
  if (user) {
    const { data } = await supabase.from("favorites").select("product_id").eq("user_id", user.id)
    favorites = data?.map((f) => f.product_id) || []
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav />

      <main className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold mb-2">Tienda</h1>
            <p className="text-muted-foreground">
              Descubre prendas seleccionadas que combinan con tu paleta de colores
            </p>
          </div>

          <div className="grid lg:grid-cols-4 gap-6">
            {/* Filters Sidebar */}
            <div className="lg:col-span-1">
              <ShopFilters />
            </div>

            {/* Products Grid */}
            <div className="lg:col-span-3">
              <ProductGrid
                products={products || []}
                colorimetry={colorimetry}
                favorites={favorites}
                userId={user?.id}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
