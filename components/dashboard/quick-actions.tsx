import { Card } from "@/components/ui/card"
import { Sparkles, Shirt, ShoppingBag, Calendar } from "lucide-react"
import Link from "next/link"

export function QuickActions() {
  const actions = [
    {
      title: "Generar Outfit",
      description: "Crea un nuevo look",
      icon: Shirt,
      href: "/dashboard/generator",
      color: "bg-primary/10 text-primary",
    },
    {
      title: "IA Instantánea",
      description: "Recomendación rápida",
      icon: Sparkles,
      href: "/dashboard/generator?quick=true",
      color: "bg-primary/10 text-primary",
    },
    {
      title: "Explorar Tienda",
      description: "Ver nuevos productos",
      icon: ShoppingBag,
      href: "/dashboard/shop",
      color: "bg-primary/10 text-primary",
    },
    {
      title: "Outfit del Día",
      description: "Para hoy",
      icon: Calendar,
      href: "/dashboard/daily",
      color: "bg-primary/10 text-primary",
    },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {actions.map((action) => {
        const Icon = action.icon
        return (
          <Link key={action.title} href={action.href}>
            <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex flex-col items-start gap-3">
                <div className={`w-10 h-10 rounded-lg ${action.color} flex items-center justify-center`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">{action.title}</h3>
                  <p className="text-xs text-muted-foreground">{action.description}</p>
                </div>
              </div>
            </Card>
          </Link>
        )
      })}
    </div>
  )
}
