import { LoginForm } from "@/components/auth/login-form"
import Link from "next/link"
import { Sparkles } from "lucide-react"

export default function LoginPage() {
  return (
    <div className="min-h-screen flex">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary text-primary-foreground p-12 flex-col justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-6 h-6" />
          <span className="text-xl font-semibold">StyleMatch</span>
        </div>

        <div className="space-y-6">
          <h1 className="text-4xl font-bold leading-tight text-balance">Descubre tu estilo perfecto con IA</h1>
          <p className="text-lg opacity-90 leading-relaxed text-pretty">
            Recomendaciones personalizadas de moda basadas en tu colorimetría, preferencias y ocasión.
          </p>
        </div>

        <div className="text-sm opacity-80">© 2025 StyleMatch. Todos los derechos reservados.</div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center space-y-2">
            <div className="lg:hidden flex items-center justify-center gap-2 mb-8">
              <Sparkles className="w-6 h-6 text-primary" />
              <span className="text-xl font-semibold">StyleMatch</span>
            </div>
            <h2 className="text-3xl font-bold">Bienvenido de nuevo</h2>
            <p className="text-muted-foreground">Ingresa tus credenciales para continuar</p>
          </div>

          <LoginForm />

          <p className="text-center text-sm text-muted-foreground">
            ¿No tienes una cuenta?{" "}
            <Link href="/register" className="text-primary hover:underline font-medium">
              Regístrate aquí
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
