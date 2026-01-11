import { RegisterForm } from "@/components/auth/register-form"
import Link from "next/link"
import { Sparkles } from "lucide-react"

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary text-primary-foreground p-12 flex-col justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-6 h-6" />
          <span className="text-xl font-semibold">StyleMatch</span>
        </div>

        <div className="space-y-6">
          <h1 className="text-4xl font-bold leading-tight text-balance">Comienza tu transformación de estilo</h1>
          <p className="text-lg opacity-90 leading-relaxed text-pretty">
          Descubre cómo vestir de una forma que realmente te represente. Nuestro sistema inteligente te acompaña con recomendaciones personalizadas pensadas para ti.
          </p>

          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-primary-foreground/20 flex items-center justify-center text-sm">
                ✓
              </div>
              <span>Análisis de colorimetría que resalta lo mejor de ti</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-primary-foreground/20 flex items-center justify-center text-sm">
                ✓
              </div>
              <span>Recomendaciones de outfits adaptadas a tu estilo</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-primary-foreground/20 flex items-center justify-center text-sm">
                ✓
              </div>
              <span>Tienda integrada y lookbook personal</span>
            </div>
          </div>
        </div>

        <div className="text-sm opacity-80">© 2025 StyleMatch. Todos los derechos reservados. ♥ Creado por Abril A</div>
      </div>

      {/* Right Side - Register Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center space-y-2">
            <div className="lg:hidden flex items-center justify-center gap-2 mb-8">
              <Sparkles className="w-6 h-6 text-primary" />
              <span className="text-xl font-semibold">StyleMatch</span>
            </div>
            <h2 className="text-3xl font-bold">Crea tu cuenta</h2>
            <p className="text-muted-foreground">Completa el formulario para comenzar</p>
          </div>

          <RegisterForm />

          <p className="text-center text-sm text-muted-foreground">
            ¿Ya tienes una cuenta?{" "}
            <Link href="/login" className="text-primary hover:underline font-medium">
              Inicia sesión aquí
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
