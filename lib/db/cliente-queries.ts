"use server"

import { db } from "./index"
import { cliente, colorimetria, preferenciaCliente, estacion, subestacion } from "./schema"
import { eq, and, desc } from "drizzle-orm"

export async function getClienteById(idCliente: string) {
  try {
    const result = await db.select().from(cliente).where(eq(cliente.idCliente, idCliente)).limit(1)

    return result[0] || null
  } catch (error) {
    console.error("[v0] Error getting cliente:", error)
    throw new Error("Error al obtener el cliente")
  }
}

export async function getClienteWithColorimetria(idCliente: string) {
  try {
    const clienteData = await db.select().from(cliente).where(eq(cliente.idCliente, idCliente)).limit(1)

    if (!clienteData[0]) return null

    const colorimetriaData = await db
      .select({
        id: colorimetria.idColorimetria,
        estacion: estacion.nombre,
        subestacion: subestacion.nombre,
        fechaEvaluacion: colorimetria.fechaEvaluacion,
        esActual: colorimetria.esActual,
      })
      .from(colorimetria)
      .innerJoin(estacion, eq(colorimetria.idEstacion, estacion.idEstacion))
      .innerJoin(subestacion, eq(colorimetria.idSubestacion, subestacion.idSubestacion))
      .where(and(eq(colorimetria.idCliente, idCliente), eq(colorimetria.esActual, true)))
      .orderBy(desc(colorimetria.fechaEvaluacion))
      .limit(1)

    return {
      ...clienteData[0],
      colorimetria: colorimetriaData[0] || null,
    }
  } catch (error) {
    console.error("[v0] Error getting cliente with colorimetria:", error)
    throw new Error("Error al obtener el cliente con colorimetría")
  }
}

export async function updateCliente(idCliente: string, data: Partial<typeof cliente.$inferInsert>) {
  try {
    const result = await db.update(cliente).set(data).where(eq(cliente.idCliente, idCliente)).returning()

    return result[0]
  } catch (error) {
    console.error("[v0] Error updating cliente:", error)
    throw new Error("Error al actualizar el cliente")
  }
}

export async function createColorimetria(data: {
  idCliente: string
  idEstacion: number
  idSubestacion: number
}) {
  try {
    // Desactivar colorimetrías anteriores
    await db.update(colorimetria).set({ esActual: false }).where(eq(colorimetria.idCliente, data.idCliente))

    // Crear nueva colorimetría
    const result = await db
      .insert(colorimetria)
      .values({
        ...data,
        esActual: true,
      })
      .returning()

    return result[0]
  } catch (error) {
    console.error("[v0] Error creating colorimetria:", error)
    throw new Error("Error al crear la colorimetría")
  }
}

export async function getPreferenciasCliente(idCliente: string) {
  try {
    const result = await db
      .select()
      .from(preferenciaCliente)
      .where(eq(preferenciaCliente.idCliente, idCliente))
      .limit(1)

    return result[0] || null
  } catch (error) {
    console.error("[v0] Error getting preferencias:", error)
    throw new Error("Error al obtener las preferencias")
  }
}

export async function upsertPreferenciasCliente(
  idCliente: string,
  data: Partial<typeof preferenciaCliente.$inferInsert>,
) {
  try {
    const result = await db
      .insert(preferenciaCliente)
      .values({
        idCliente,
        ...data,
      })
      .onConflictDoUpdate({
        target: preferenciaCliente.idCliente,
        set: {
          ...data,
          fechaActualizacion: new Date(),
        },
      })
      .returning()

    return result[0]
  } catch (error) {
    console.error("[v0] Error upserting preferencias:", error)
    throw new Error("Error al guardar las preferencias")
  }
}
