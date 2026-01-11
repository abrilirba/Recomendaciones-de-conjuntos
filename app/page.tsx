import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sparkles, Shirt, ShoppingBag, Heart } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Header */}
      <header className="border-b border-border/40 backdrop-blur-sm sticky top-0 z-50 bg-background/80">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-primary" />
            <span className="text-xl font-semibold">StyleMatch</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Características
            </Link>
            <Link
              href="#how-it-works"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Cómo Funciona
            </Link>
            <Link href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Planes
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild>
              <Link href="/login">Iniciar Sesión</Link>
            </Button>
            <Button asChild>
              <Link href="/register">Registrarse</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm">
            <Sparkles className="w-4 h-4" />
            <span>Recomendaciones personalizadas</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-balance">
            Descubre Tu Estilo Perfecto con <span className="text-primary">Colorimetría</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
            Obtén recomendaciones de outfits personalizados basados en tu colorimetría personal, preferencias de estilo
            y ocasión. Luce increíble todos los días.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" asChild className="w-full sm:w-auto">
              <Link href="/register">Comenzar Gratis</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="w-full sm:w-auto bg-transparent">
              <Link href="#how-it-works">Ver Demo</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-4 py-20 bg-muted/30 -mx-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Todo lo que Necesitas para Verte Increíble
          </h2>
          <p className="text-muted-foreground text-center mb-12 text-balance">
            Herramientas profesionales de estilismo al alcance de tu mano
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-card border border-border rounded-xl p-6 space-y-4 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Análisis de Colorimetría</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Descubre tu paleta de colores ideal basada en tu tono de piel, ojos y cabello para resaltar tu belleza
                natural.
              </p>
            </div>

            <div className="bg-card border border-border rounded-xl p-6 space-y-4 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Shirt className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Generador de Outfits</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Crea combinaciones perfectas según la ocasión, clima y tu estilo personal con nuestro algoritmo
                inteligente.
              </p>
            </div>

            <div className="bg-card border border-border rounded-xl p-6 space-y-4 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Tienda Integrada</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Compra directamente las prendas recomendadas de nuestro catálogo seleccionado de marcas de calidad.
              </p>
            </div>

            <div className="bg-card border border-border rounded-xl p-6 space-y-4 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Heart className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Lookbook Personal</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Guarda tus outfits favoritos y crea colecciones para diferentes ocasiones y temporadas.
              </p>
            </div>

            <div className="bg-card border border-border rounded-xl p-6 space-y-4 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Asesoría Profesional</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Conéctate con asesores de imagen profesionales para consultas personalizadas cuando lo necesites.
              </p>
            </div>

            <div className="bg-card border border-border rounded-xl p-6 space-y-4 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Shirt className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Tu Armario Virtual</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Organiza digitalmente tu guardarropa y descubre nuevas combinaciones con lo que ya tienes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Así de Fácil es Empezar</h2>
          <p className="text-muted-foreground text-center mb-12">En solo 3 pasos estarás luciendo increíble</p>

          <div className="space-y-8">
            <div className="flex gap-6 items-start">
              <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold shrink-0">
                1
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Crea tu Perfil</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Completa un breve cuestionario sobre tu estilo, preferencias y características físicas. Nuestro
                  sistema analizará tu colorimetría.
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold shrink-0">
                2
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Recibe Recomendaciones</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Obtén sugerencias de outfits personalizados para cada ocasión. Filtra por evento, clima, temporada y
                  más.
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold shrink-0">
                3
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Luce Espectacular</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Compra las prendas que te gusten o úsalas de inspiración. Guarda tus favoritos en tu lookbook
                  personal.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto bg-primary text-primary-foreground rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Comienza Tu Transformación de Estilo Hoy</h2>
          <p className="text-lg mb-8 opacity-90 text-pretty">
            Únete a miles de usuarios que ya descubrieron su mejor versión
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/register">Crear Cuenta Gratis</Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 mt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              <span className="font-semibold">StyleMatch</span>
            </div>
            <p className="text-sm text-muted-foreground">© 2025 StyleMatch. Todos los derechos reservados.</p>
            <p className="text-sm text-muted-foreground">♥ Creado por Abril A</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
