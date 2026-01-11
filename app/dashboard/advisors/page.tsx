import { DashboardNav } from "@/components/dashboard/dashboard-nav"
import { AdvisorsList } from "@/components/advisors/advisors-list"
import { AdvisorFilters } from "@/components/advisors/advisor-filters"
import { getSupabaseServerClient } from "@/lib/supabase/server"

export default async function AdvisorsPage() {
  const supabase = await getSupabaseServerClient()

  // Fetch all advisors
  const { data: advisors } = await supabase
    .from("advisors")
    .select("*")
    .eq("is_available", true)
    .order("rating", { ascending: false })

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav />

      <main className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold mb-2">Asesores de Imagen</h1>
            <p className="text-muted-foreground">
              Conecta con profesionales certificados para consultas personalizadas
            </p>
          </div>

          <div className="grid lg:grid-cols-4 gap-6">
            {/* Filters */}
            <div className="lg:col-span-1">
              <AdvisorFilters />
            </div>

            {/* Advisors List */}
            <div className="lg:col-span-3">
              <AdvisorsList advisors={advisors || []} />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
