import { DashboardNav } from "@/components/dashboard/dashboard-nav"
import { ProfileForm } from "@/components/dashboard/profile-form"
import { ColorimetrySection } from "@/components/dashboard/colorimetry-section"
import { StylePreferences } from "@/components/dashboard/style-preferences"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardNav />

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">Mi Perfil</h1>
            <p className="text-muted-foreground">Administra tu información personal y preferencias de estilo</p>
          </div>

          <Tabs defaultValue="personal" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="personal">Información Personal</TabsTrigger>
              <TabsTrigger value="colorimetry">Colorimetría</TabsTrigger>
              <TabsTrigger value="style">Preferencias de Estilo</TabsTrigger>
            </TabsList>

            <TabsContent value="personal" className="mt-6">
              <ProfileForm />
            </TabsContent>

            <TabsContent value="colorimetry" className="mt-6">
              <ColorimetrySection />
            </TabsContent>

            <TabsContent value="style" className="mt-6">
              <StylePreferences />
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
