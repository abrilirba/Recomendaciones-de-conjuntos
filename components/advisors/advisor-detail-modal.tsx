"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star, MapPin, Calendar, Video, MessageSquare, Award } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface AdvisorDetailModalProps {
  advisor: {
    id: number
    name: string
    title: string
    rating: number
    reviews: number
    sessions: number
    price: number
    location: string
    verified: boolean
    image: string
    specialties: string[]
    languages: string[]
    availability: string
    bio: string
  }
  onClose: () => void
}

export function AdvisorDetailModal({ advisor, onClose }: AdvisorDetailModalProps) {
  const testimonials = [
    {
      id: 1,
      author: "Patricia M.",
      rating: 5,
      text: "Excelente profesional. Me ayudó a descubrir mi paleta de colores y ahora me siento mucho más segura con mi estilo.",
      date: "Hace 2 semanas",
    },
    {
      id: 2,
      author: "Roberto S.",
      rating: 5,
      text: "Muy recomendable. La sesión fue muy completa y recibí consejos prácticos que pude aplicar inmediatamente.",
      date: "Hace 1 mes",
    },
    {
      id: 3,
      author: "Lucía R.",
      rating: 4,
      text: "Gran experiencia. Me gustó mucho su enfoque personalizado y profesional.",
      date: "Hace 2 meses",
    },
  ]

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start gap-4 mb-4">
            <Avatar className="w-20 h-20">
              <AvatarImage src={advisor.image || "/placeholder.svg"} alt={advisor.name} />
              <AvatarFallback>
                {advisor.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <DialogTitle className="text-2xl mb-1">{advisor.name}</DialogTitle>
                  <DialogDescription className="text-base">{advisor.title}</DialogDescription>
                </div>
                {advisor.verified && (
                  <Badge className="gap-1">
                    <Award className="w-3 h-3" />
                    Verificado
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{advisor.rating}</span>
                  <span className="text-muted-foreground">({advisor.reviews})</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span>{advisor.location}</span>
                </div>
                <Badge variant="secondary">{advisor.sessions} sesiones</Badge>
              </div>
            </div>
          </div>
        </DialogHeader>

        <Tabs defaultValue="about" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="about">Acerca de</TabsTrigger>
            <TabsTrigger value="reviews">Reseñas</TabsTrigger>
            <TabsTrigger value="availability">Disponibilidad</TabsTrigger>
          </TabsList>

          <TabsContent value="about" className="space-y-6 mt-6">
            {/* Bio */}
            <div>
              <h3 className="font-semibold mb-2">Biografía</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{advisor.bio}</p>
            </div>

            <Separator />

            {/* Specialties */}
            <div>
              <h3 className="font-semibold mb-3">Especialidades</h3>
              <div className="flex flex-wrap gap-2">
                {advisor.specialties.map((specialty) => (
                  <Badge key={specialty} variant="secondary">
                    {specialty}
                  </Badge>
                ))}
              </div>
            </div>

            <Separator />

            {/* Languages */}
            <div>
              <h3 className="font-semibold mb-3">Idiomas</h3>
              <div className="flex gap-2">
                {advisor.languages.map((language) => (
                  <Badge key={language} variant="outline">
                    {language}
                  </Badge>
                ))}
              </div>
            </div>

            <Separator />

            {/* Pricing */}
            <div>
              <h3 className="font-semibold mb-3">Servicios y Precios</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div>
                    <p className="font-medium">Consulta Individual (60 min)</p>
                    <p className="text-sm text-muted-foreground">Sesión personalizada uno a uno</p>
                  </div>
                  <p className="text-lg font-bold">${advisor.price.toLocaleString()}</p>
                </div>
                <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div>
                    <p className="font-medium">Paquete 3 Sesiones</p>
                    <p className="text-sm text-muted-foreground">Ahorra 15%</p>
                  </div>
                  <p className="text-lg font-bold">${(advisor.price * 3 * 0.85).toLocaleString()}</p>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="reviews" className="space-y-4 mt-6">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="p-4 border border-border rounded-lg space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <p className="font-medium">{testimonial.author}</p>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">{testimonial.date}</p>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{testimonial.text}</p>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="availability" className="mt-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="w-4 h-4 text-primary" />
                <span className="font-medium">{advisor.availability}</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Selecciona una fecha y hora para agendar tu consulta. Recibirás un enlace de confirmación por correo.
              </p>
              <div className="bg-muted/50 rounded-lg p-4 text-sm text-muted-foreground">
                Calendario de disponibilidad próximamente...
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* Actions */}
        <div className="flex items-center gap-2 pt-4 border-t">
          <Button variant="outline" className="flex-1 gap-2 bg-transparent">
            <MessageSquare className="w-4 h-4" />
            Enviar Mensaje
          </Button>
          <Button className="flex-1 gap-2">
            <Video className="w-4 h-4" />
            Agendar Consulta
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
