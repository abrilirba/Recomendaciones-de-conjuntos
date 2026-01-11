"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star, MapPin, Calendar, MessageSquare, Video } from "lucide-react"
import { AdvisorDetailModal } from "./advisor-detail-modal"
import { useState } from "react"

export function AdvisorsList() {
  const [selectedAdvisor, setSelectedAdvisor] = useState<number | null>(null)

  const advisors = [
    {
      id: 1,
      name: "Ana García",
      title: "Especialista en Colorimetría",
      rating: 4.9,
      reviews: 127,
      sessions: 450,
      price: 1500,
      location: "Ciudad de México",
      verified: true,
      image: "/placeholder.svg?key=advisor1",
      specialties: ["Colorimetría", "Estilo Personal"],
      languages: ["Español", "Inglés"],
      availability: "Disponible esta semana",
      bio: "Asesora de imagen certificada con 10 años de experiencia ayudando a personas a descubrir su mejor versión.",
    },
    {
      id: 2,
      name: "María Fernández",
      title: "Personal Stylist & Shopper",
      rating: 4.8,
      reviews: 98,
      sessions: 320,
      price: 1800,
      location: "Guadalajara",
      verified: true,
      image: "/placeholder.svg?key=advisor2",
      specialties: ["Personal Shopper", "Armario Cápsula"],
      languages: ["Español"],
      availability: "Disponible hoy",
      bio: "Experta en crear armarios versátiles y funcionales que reflejan tu personalidad única.",
    },
    {
      id: 3,
      name: "Carmen Rodríguez",
      title: "Consultora de Imagen Corporativa",
      rating: 4.9,
      reviews: 156,
      sessions: 580,
      price: 2200,
      location: "Monterrey",
      verified: true,
      image: "/placeholder.svg?key=advisor3",
      specialties: ["Estilo Personal", "Eventos Especiales"],
      languages: ["Español", "Inglés", "Francés"],
      availability: "Disponible esta semana",
      bio: "Especializada en transformaciones de imagen para profesionales y ejecutivos.",
    },
    {
      id: 4,
      name: "Laura Martínez",
      title: "Experta en Estilo Sostenible",
      rating: 4.7,
      reviews: 82,
      sessions: 215,
      price: 1400,
      location: "Puebla",
      verified: true,
      image: "/placeholder.svg?key=advisor4",
      specialties: ["Armario Cápsula", "Estilo Personal"],
      languages: ["Español"],
      availability: "Disponible este mes",
      bio: "Ayudo a crear estilos conscientes y sostenibles sin sacrificar elegancia.",
    },
  ]

  return (
    <>
      <div className="space-y-6">
        {/* Results Header */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">{advisors.length} asesores disponibles</p>
          <select className="text-sm border border-border rounded-md px-3 py-2">
            <option>Mejor Calificados</option>
            <option>Más Sesiones</option>
            <option>Precio: Menor a Mayor</option>
            <option>Precio: Mayor a Menor</option>
          </select>
        </div>

        {/* Advisors List */}
        <div className="space-y-4">
          {advisors.map((advisor) => (
            <Card key={advisor.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex gap-6">
                  {/* Avatar */}
                  <div className="relative shrink-0">
                    <Avatar className="w-24 h-24">
                      <AvatarImage src={advisor.image || "/placeholder.svg"} alt={advisor.name} />
                      <AvatarFallback>
                        {advisor.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    {advisor.verified && (
                      <div className="absolute -bottom-1 -right-1 bg-primary text-primary-foreground rounded-full p-1">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 space-y-3">
                    <div>
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-xl font-semibold">{advisor.name}</h3>
                          <p className="text-sm text-muted-foreground">{advisor.title}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold">${advisor.price.toLocaleString()}</p>
                          <p className="text-xs text-muted-foreground">por sesión</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-medium">{advisor.rating}</span>
                          <span className="text-muted-foreground">({advisor.reviews} reseñas)</span>
                        </div>
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <MapPin className="w-4 h-4" />
                          <span>{advisor.location}</span>
                        </div>
                        <Badge variant="secondary">{advisor.sessions} sesiones</Badge>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">{advisor.bio}</p>

                    <div className="flex flex-wrap gap-2">
                      {advisor.specialties.map((specialty) => (
                        <Badge key={specialty} variant="outline">
                          {specialty}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span>{advisor.availability}</span>
                    </div>

                    <div className="flex items-center gap-2 pt-2">
                      <Button
                        variant="outline"
                        className="gap-2 bg-transparent"
                        onClick={() => setSelectedAdvisor(advisor.id)}
                      >
                        Ver Perfil
                      </Button>
                      <Button className="gap-2">
                        <Video className="w-4 h-4" />
                        Agendar Consulta
                      </Button>
                      <Button variant="outline" size="icon">
                        <MessageSquare className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {selectedAdvisor && (
        <AdvisorDetailModal
          advisor={advisors.find((a) => a.id === selectedAdvisor)!}
          onClose={() => setSelectedAdvisor(null)}
        />
      )}
    </>
  )
}
