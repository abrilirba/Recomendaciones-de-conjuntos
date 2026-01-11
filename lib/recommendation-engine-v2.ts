import type { PrendaCompleta, Colorimetria } from "@/types/database"

interface RecommendationCriteria {
  id_temporada?: number
  id_ocasion?: number
  id_estilo?: number
  colorimetria?: Colorimetria & {
    ESTACION: { id_estacion: number; nombre: string }
    SUBESTACION: { id_subestacion: number; nombre: string }
  }
}

interface OutfitRecommendation {
  prendas: {
    superior: PrendaCompleta
    inferior: PrendaCompleta
    calzado: PrendaCompleta
    accesorio?: PrendaCompleta
  }
  matchScore: number
  justificacion: string
}

/**
 * Motor de recomendaciones mejorado basado en tu algoritmo
 *
 * Ponderación:
 * - Colorimetría: 40%
 * - Ocasión: 25%
 * - Estilo: 20%
 * - Temporada: 15%
 */
export class RecommendationEngine {
  /**
   * Genera recomendaciones de outfits basadas en criterios y prendas disponibles
   */
  static generateOutfits(
    prendasDisponibles: PrendaCompleta[],
    criteria: RecommendationCriteria,
    cantidadRecomendaciones = 3,
  ): OutfitRecommendation[] {
    // Separar prendas por tipo
    const superiores = prendasDisponibles.filter((p) => p.tipo_prenda.tipo === "Superior")
    const inferiores = prendasDisponibles.filter((p) => p.tipo_prenda.tipo === "Inferior")
    const calzados = prendasDisponibles.filter((p) => p.tipo_prenda.tipo === "Calzado")
    const accesorios = prendasDisponibles.filter((p) => p.tipo_prenda.tipo === "Accesorio")

    const recomendaciones: OutfitRecommendation[] = []

    // Generar combinaciones
    for (const superior of superiores) {
      for (const inferior of inferiores) {
        for (const calzado of calzados) {
          // Calcular score de compatibilidad
          const { score, justificacion } = this.calcularCompatibilidad([superior, inferior, calzado], criteria)

          // Solo agregar si el score es razonable (>= 60%)
          if (score >= 0.6) {
            recomendaciones.push({
              prendas: {
                superior,
                inferior,
                calzado,
                accesorio: accesorios[Math.floor(Math.random() * accesorios.length)],
              },
              matchScore: score,
              justificacion,
            })
          }

          // Detener si ya tenemos suficientes recomendaciones
          if (recomendaciones.length >= cantidadRecomendaciones * 3) {
            break
          }
        }
        if (recomendaciones.length >= cantidadRecomendaciones * 3) break
      }
      if (recomendaciones.length >= cantidadRecomendaciones * 3) break
    }

    // Ordenar por score y retornar las mejores
    return recomendaciones.sort((a, b) => b.matchScore - a.matchScore).slice(0, cantidadRecomendaciones)
  }

  /**
   * Calcula la compatibilidad de un conjunto de prendas según criterios
   *
   * @returns Score entre 0 y 1, y justificación textual
   */
  private static calcularCompatibilidad(
    prendas: PrendaCompleta[],
    criteria: RecommendationCriteria,
  ): { score: number; justificacion: string } {
    let scoreTotal = 0
    const justificaciones: string[] = []

    // 1. Score de Colorimetría (40%)
    const scoreColorimetria = this.evaluarColorimetria(prendas, criteria.colorimetria)
    scoreTotal += scoreColorimetria * 0.4
    if (scoreColorimetria > 0.7) {
      justificaciones.push(
        `Los colores armonizan perfectamente con tu paleta ${criteria.colorimetria?.ESTACION.nombre}`,
      )
    }

    // 2. Score de Ocasión (25%)
    const scoreOcasion = this.evaluarOcasion(prendas, criteria.id_ocasion)
    scoreTotal += scoreOcasion * 0.25
    if (scoreOcasion > 0.7) {
      justificaciones.push("Las prendas son ideales para la ocasión seleccionada")
    }

    // 3. Score de Estilo (20%)
    const scoreEstilo = this.evaluarEstilo(prendas, criteria.id_estilo)
    scoreTotal += scoreEstilo * 0.2
    if (scoreEstilo > 0.7) {
      justificaciones.push("El estilo del conjunto es coherente y favorecedor")
    }

    // 4. Score de Temporada (15%)
    const scoreTemporada = this.evaluarTemporada(prendas, criteria.id_temporada)
    scoreTotal += scoreTemporada * 0.15
    if (scoreTemporada > 0.7) {
      justificaciones.push("Perfecto para la temporada del año")
    }

    const justificacion =
      justificaciones.length > 0 ? justificaciones.join(". ") + "." : "Este conjunto cumple con tus criterios básicos."

    return {
      score: scoreTotal,
      justificacion,
    }
  }

  /**
   * Evalúa si los colores de las prendas coinciden con la colorimetría del cliente
   */
  private static evaluarColorimetria(
    prendas: PrendaCompleta[],
    colorimetria?: Colorimetria & {
      ESTACION: { id_estacion: number }
      SUBESTACION: { id_subestacion: number }
    },
  ): number {
    if (!colorimetria) return 0.5 // Neutral si no hay colorimetría

    let coincidencias = 0
    let total = 0

    for (const prenda of prendas) {
      total++

      // Verificar si el color de la prenda pertenece a la estación del cliente
      // Esto requeriría consultar la tabla COLOR_ESTACION
      // Por ahora, usamos una lógica simplificada

      // Colores neutros siempre son compatibles
      const coloresNeutros = ["Negro", "Blanco", "Gris", "Beige", "Crema"]
      if (coloresNeutros.includes(prenda.color.nombre)) {
        coincidencias += 1
      } else {
        // Colores específicos según estación
        const compatibilidadEstacion = this.verificarCompatibilidadColorEstacion(
          prenda.color.nombre,
          colorimetria.ESTACION.id_estacion,
        )
        if (compatibilidadEstacion) {
          coincidencias += 1
        } else {
          coincidencias += 0.3 // Penalización menor por color no ideal
        }
      }
    }

    return total > 0 ? coincidencias / total : 0
  }

  private static verificarCompatibilidadColorEstacion(colorNombre: string, estacionId: number): boolean {
    // Mapeo simplificado de colores por estación
    const mapaEstaciones: Record<number, string[]> = {
      1: ["Rosa", "Verde Claro", "Amarillo", "Azul Cielo", "Crema", "Coral"], // Primavera
      2: ["Rosa Claro", "Lavanda", "Azul", "Gris", "Blanco", "Azul Claro"], // Verano
      3: ["Café", "Caramelo", "Beige", "Verde", "Dorado", "Borgoña", "Naranja"], // Otoño
      4: ["Negro", "Blanco", "Azul Marino", "Rojo", "Borgoña", "Púrpura", "Plateado"], // Invierno
    }

    const coloresEstacion = mapaEstaciones[estacionId] || []
    return coloresEstacion.includes(colorNombre)
  }

  /**
   * Evalúa si las prendas son apropiadas para la ocasión
   */
  private static evaluarOcasion(prendas: PrendaCompleta[], ocasionId?: number): number {
    if (!ocasionId) return 0.5

    let coincidencias = 0
    let total = 0

    for (const prenda of prendas) {
      total++
      const tieneOcasion = prenda.ocasiones.some((o) => o.id_ocasion === ocasionId)
      if (tieneOcasion) {
        coincidencias += 1
      } else {
        // Las prendas versátiles (como jeans, camisetas básicas) tienen un score intermedio
        coincidencias += 0.4
      }
    }

    return total > 0 ? coincidencias / total : 0
  }

  /**
   * Evalúa si las prendas comparten el mismo estilo
   */
  private static evaluarEstilo(prendas: PrendaCompleta[], estiloId?: number): number {
    if (!estiloId) return 0.5

    let coincidencias = 0
    let total = 0

    for (const prenda of prendas) {
      total++
      const tieneEstilo = prenda.estilos.some((e) => e.id_estilo === estiloId)
      if (tieneEstilo) {
        coincidencias += 1
      } else {
        // Verificar si tiene estilos compatibles
        const estilosCompatibles = this.obtenerEstilosCompatibles(estiloId)
        const tieneEstiloCompatible = prenda.estilos.some((e) => estilosCompatibles.includes(e.id_estilo))
        if (tieneEstiloCompatible) {
          coincidencias += 0.7
        } else {
          coincidencias += 0.3
        }
      }
    }

    return total > 0 ? coincidencias / total : 0
  }

  private static obtenerEstilosCompatibles(estiloId: number): number[] {
    // Mapeo de estilos compatibles
    const compatibilidad: Record<number, number[]> = {
      1: [1, 3, 9], // Casual con Deportivo y Urbano
      2: [2, 7, 8], // Elegante con Clásico y Moderno
      3: [3, 1], // Deportivo con Casual
      4: [4, 6], // Bohemio con Romántico
      5: [5, 8], // Minimalista con Moderno
      6: [6, 4], // Romántico con Bohemio
      7: [7, 2], // Clásico con Elegante
      8: [8, 5, 2], // Moderno con Minimalista y Elegante
      9: [9, 1, 3], // Urbano con Casual y Deportivo
      10: [10, 4], // Vintage con Bohemio
    }

    return compatibilidad[estiloId] || []
  }

  /**
   * Evalúa si las prendas son apropiadas para la temporada
   */
  private static evaluarTemporada(prendas: PrendaCompleta[], temporadaId?: number): number {
    if (!temporadaId) return 0.5

    let coincidencias = 0
    let total = 0

    for (const prenda of prendas) {
      total++
      const tieneTemporada = prenda.temporadas.some((t) => t.id_temporada === temporadaId)

      // ID 3 = "Todo el año", siempre es compatible
      const esTodoElAnio = prenda.temporadas.some((t) => t.id_temporada === 3)

      if (tieneTemporada || esTodoElAnio) {
        coincidencias += 1
      } else {
        coincidencias += 0.4
      }
    }

    return total > 0 ? coincidencias / total : 0
  }
}

/**
 * Función auxiliar para generar recomendaciones desde server actions
 */
export async function generarRecomendacionesParaCliente(
  userId: string,
  criteria: {
    temporada?: number
    ocasion?: number
    estilo?: number
  },
) {
  // Este método sería llamado desde un server action
  // que primero obtiene las prendas disponibles y la colorimetría del cliente
  // y luego llama al motor de recomendaciones

  return {
    message: "Implementar en server action con datos reales de Supabase",
  }
}
