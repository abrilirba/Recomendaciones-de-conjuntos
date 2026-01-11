"use server"

import { db } from "./index"
import { conjunto, conjuntoPrenda, prenda, color, tipoPrenda } from "./schema"
import { eq, and, desc } from "drizzle-orm"

export async function getConjuntosByCliente(idCliente: string, favoritos?: boolean) {
  try {
    let query = db
      .select()
      .from(conjunto)
      .where(eq(conjunto.idCliente, idCliente))
      .orderBy(desc(conjunto.fechaCreacion))

    if (favoritos !== undefined) {
      query = query.where(and(eq(conjunto.idCliente, idCliente), eq(conjunto.esFavorito, favoritos)))
    }

    return await query
  } catch (error) {
    console.error("[v0] Error getting conjuntos:", error)
    throw new Error("Error al obtener los conjuntos")
  }
}

export async function getConjuntoDetalle(idConjunto: number) {
  try {
    const conjuntoData = await db.select().from(conjunto).where(eq(conjunto.idConjunto, idConjunto)).limit(1)

    if (!conjuntoData[0]) return null

    const prendasData = await db
      .select({
        idPrenda: prenda.idPrenda,
        nombre: prenda.nombre,
        descripcion: prenda.descripcion,
        marca: prenda.marca,
        imagenUrl: prenda.imagenUrl,
        color: color.nombre,
        codigoHex: color.codigoHex,
        tipoPrenda: tipoPrenda.tipo,
      })
      .from(conjuntoPrenda)
      .innerJoin(prenda, eq(conjuntoPrenda.idPrenda, prenda.idPrenda))
      .innerJoin(color, eq(prenda.idColor, color.idColor))
      .innerJoin(tipoPrenda, eq(prenda.idTipoPrenda, tipoPrenda.idTipoPrenda))
      .where(eq(conjuntoPrenda.idConjunto, idConjunto))

    return {
      ...conjuntoData[0],
      prendas: prendasData,
    }
  } catch (error) {
    console.error("[v0] Error getting conjunto detalle:", error)
    throw new Error("Error al obtener el detalle del conjunto")
  }
}

export async function createConjunto(data: {
  idCliente: string
  nombre?: string
  idPrendas: number[]
  idTemporada?: number
  idOcasion?: number
  idEstilo?: number
}) {
  try {
    const { idPrendas, ...conjuntoData } = data

    // Crear conjunto
    const newConjunto = await db.insert(conjunto).values(conjuntoData).returning()

    const idConjunto = newConjunto[0].idConjunto

    // Agregar prendas al conjunto
    if (idPrendas.length > 0) {
      await db.insert(conjuntoPrenda).values(
        idPrendas.map((idPrenda) => ({
          idConjunto,
          idPrenda,
        })),
      )
    }

    return await getConjuntoDetalle(idConjunto)
  } catch (error) {
    console.error("[v0] Error creating conjunto:", error)
    throw new Error("Error al crear el conjunto")
  }
}

export async function toggleFavoritoConjunto(idConjunto: number, idCliente: string) {
  try {
    // Verificar que el conjunto pertenece al cliente
    const conjuntoData = await db
      .select()
      .from(conjunto)
      .where(and(eq(conjunto.idConjunto, idConjunto), eq(conjunto.idCliente, idCliente)))
      .limit(1)

    if (!conjuntoData[0]) {
      throw new Error("Conjunto no encontrado")
    }

    const result = await db
      .update(conjunto)
      .set({ esFavorito: !conjuntoData[0].esFavorito })
      .where(eq(conjunto.idConjunto, idConjunto))
      .returning()

    return result[0]
  } catch (error) {
    console.error("[v0] Error toggling favorito:", error)
    throw error
  }
}

export async function guardarConjunto(idConjunto: number, idCliente: string) {
  try {
    const result = await db
      .update(conjunto)
      .set({ guardado: true })
      .where(and(eq(conjunto.idConjunto, idConjunto), eq(conjunto.idCliente, idCliente)))
      .returning()

    return result[0]
  } catch (error) {
    console.error("[v0] Error guardando conjunto:", error)
    throw new Error("Error al guardar el conjunto")
  }
}
