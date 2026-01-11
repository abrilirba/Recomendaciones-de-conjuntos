"use server"

import { db } from "./index"
import {
  prenda,
  color,
  tipoPrenda,
  inventario,
  prendaEstilo,
  prendaTemporada,
  prendaOcasion,
  estilo,
  temporada,
  ocasion,
} from "./schema"
import { eq, sql } from "drizzle-orm"

export async function getPrendas(filters?: {
  tipos?: string[]
  colores?: number[]
  estilos?: number[]
  temporadas?: number[]
  ocasiones?: number[]
  precioMin?: number
  precioMax?: number
}) {
  try {
    const query = db
      .select({
        idPrenda: prenda.idPrenda,
        nombre: prenda.nombre,
        descripcion: prenda.descripcion,
        marca: prenda.marca,
        imagenUrl: prenda.imagenUrl,
        urlCompra: prenda.urlCompra,
        color: color.nombre,
        codigoHex: color.codigoHex,
        tipoPrenda: tipoPrenda.tipo,
        precioMin: sql<number>`MIN(${inventario.precio})`,
        precioMax: sql<number>`MAX(${inventario.precio})`,
      })
      .from(prenda)
      .innerJoin(color, eq(prenda.idColor, color.idColor))
      .innerJoin(tipoPrenda, eq(prenda.idTipoPrenda, tipoPrenda.idTipoPrenda))
      .leftJoin(inventario, eq(prenda.idPrenda, inventario.idPrenda))
      .groupBy(prenda.idPrenda, color.nombre, color.codigoHex, tipoPrenda.tipo)

    // Aplicar filtros si existen
    // Nota: Los filtros complejos requerirían joins adicionales con las tablas intermedias

    const results = await query
    return results
  } catch (error) {
    console.error("[v0] Error getting prendas:", error)
    throw new Error("Error al obtener las prendas")
  }
}

export async function getPrendaDetalle(idPrenda: number) {
  try {
    const prendaData = await db
      .select({
        idPrenda: prenda.idPrenda,
        nombre: prenda.nombre,
        descripcion: prenda.descripcion,
        marca: prenda.marca,
        imagenUrl: prenda.imagenUrl,
        urlCompra: prenda.urlCompra,
        color: color.nombre,
        codigoHex: color.codigoHex,
        idColor: color.idColor,
        tipoPrenda: tipoPrenda.tipo,
        idTipoPrenda: tipoPrenda.idTipoPrenda,
      })
      .from(prenda)
      .innerJoin(color, eq(prenda.idColor, color.idColor))
      .innerJoin(tipoPrenda, eq(prenda.idTipoPrenda, tipoPrenda.idTipoPrenda))
      .where(eq(prenda.idPrenda, idPrenda))
      .limit(1)

    if (!prendaData[0]) return null

    // Obtener inventario
    const inventarioData = await db.select().from(inventario).where(eq(inventario.idPrenda, idPrenda))

    // Obtener estilos
    const estilosData = await db
      .select({ nombre: estilo.nombre, id: estilo.idEstilo })
      .from(prendaEstilo)
      .innerJoin(estilo, eq(prendaEstilo.idEstilo, estilo.idEstilo))
      .where(eq(prendaEstilo.idPrenda, idPrenda))

    // Obtener temporadas
    const temporadasData = await db
      .select({ nombre: temporada.nombre, id: temporada.idTemporada })
      .from(prendaTemporada)
      .innerJoin(temporada, eq(prendaTemporada.idTemporada, temporada.idTemporada))
      .where(eq(prendaTemporada.idPrenda, idPrenda))

    // Obtener ocasiones
    const ocasionesData = await db
      .select({ nombre: ocasion.nombre, id: ocasion.idOcasion })
      .from(prendaOcasion)
      .innerJoin(ocasion, eq(prendaOcasion.idOcasion, ocasion.idOcasion))
      .where(eq(prendaOcasion.idPrenda, idPrenda))

    return {
      ...prendaData[0],
      inventario: inventarioData,
      estilos: estilosData,
      temporadas: temporadasData,
      ocasiones: ocasionesData,
    }
  } catch (error) {
    console.error("[v0] Error getting prenda detalle:", error)
    throw new Error("Error al obtener el detalle de la prenda")
  }
}
