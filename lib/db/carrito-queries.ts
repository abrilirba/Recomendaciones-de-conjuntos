"use server"

import { db } from "./index"
import { carrito, carritoPrenda, prenda, inventario, color, tipoPrenda } from "./schema"
import { eq, and, sql } from "drizzle-orm"

export async function getOrCreateCarrito(idCliente: string) {
  try {
    // Buscar carrito pendiente
    let carritoData = await db
      .select()
      .from(carrito)
      .where(and(eq(carrito.idCliente, idCliente), eq(carrito.estado, "PENDIENTE")))
      .limit(1)

    // Si no existe, crear uno nuevo
    if (!carritoData[0]) {
      const newCarrito = await db
        .insert(carrito)
        .values({
          idCliente,
          estado: "PENDIENTE",
        })
        .returning()
      carritoData = newCarrito
    }

    return carritoData[0]
  } catch (error) {
    console.error("[v0] Error getting or creating carrito:", error)
    throw new Error("Error al obtener el carrito")
  }
}

export async function getCarritoItems(idCliente: string) {
  try {
    const carritoActual = await getOrCreateCarrito(idCliente)

    const items = await db
      .select({
        idPrenda: prenda.idPrenda,
        nombre: prenda.nombre,
        descripcion: prenda.descripcion,
        marca: prenda.marca,
        imagenUrl: prenda.imagenUrl,
        color: color.nombre,
        codigoHex: color.codigoHex,
        tipoPrenda: tipoPrenda.tipo,
        talla: carritoPrenda.talla,
        cantidad: carritoPrenda.cantidad,
        precio: inventario.precio,
        stock: inventario.stock,
      })
      .from(carritoPrenda)
      .innerJoin(prenda, eq(carritoPrenda.idPrenda, prenda.idPrenda))
      .innerJoin(color, eq(prenda.idColor, color.idColor))
      .innerJoin(tipoPrenda, eq(prenda.idTipoPrenda, tipoPrenda.idTipoPrenda))
      .innerJoin(
        inventario,
        and(eq(carritoPrenda.idPrenda, inventario.idPrenda), eq(carritoPrenda.talla, inventario.talla)),
      )
      .where(eq(carritoPrenda.idCarrito, carritoActual.idCarrito))

    return {
      carrito: carritoActual,
      items,
    }
  } catch (error) {
    console.error("[v0] Error getting carrito items:", error)
    throw new Error("Error al obtener los items del carrito")
  }
}

export async function addToCarrito(idCliente: string, idPrenda: number, talla: string, cantidad = 1) {
  try {
    const carritoActual = await getOrCreateCarrito(idCliente)

    // Verificar stock disponible
    const stockData = await db
      .select()
      .from(inventario)
      .where(and(eq(inventario.idPrenda, idPrenda), eq(inventario.talla, talla)))
      .limit(1)

    if (!stockData[0] || stockData[0].stock < cantidad) {
      throw new Error("Stock insuficiente")
    }

    // Verificar si ya existe el item
    const existingItem = await db
      .select()
      .from(carritoPrenda)
      .where(
        and(
          eq(carritoPrenda.idCarrito, carritoActual.idCarrito),
          eq(carritoPrenda.idPrenda, idPrenda),
          eq(carritoPrenda.talla, talla),
        ),
      )
      .limit(1)

    if (existingItem[0]) {
      // Actualizar cantidad
      const nuevaCantidad = existingItem[0].cantidad + cantidad

      if (nuevaCantidad > stockData[0].stock) {
        throw new Error("Stock insuficiente para la cantidad solicitada")
      }

      await db
        .update(carritoPrenda)
        .set({ cantidad: nuevaCantidad })
        .where(
          and(
            eq(carritoPrenda.idCarrito, carritoActual.idCarrito),
            eq(carritoPrenda.idPrenda, idPrenda),
            eq(carritoPrenda.talla, talla),
          ),
        )
    } else {
      // Agregar nuevo item
      await db.insert(carritoPrenda).values({
        idCarrito: carritoActual.idCarrito,
        idPrenda,
        talla,
        cantidad,
      })
    }

    return await getCarritoItems(idCliente)
  } catch (error) {
    console.error("[v0] Error adding to carrito:", error)
    throw error
  }
}

export async function updateCarritoItem(idCliente: string, idPrenda: number, talla: string, cantidad: number) {
  try {
    const carritoActual = await getOrCreateCarrito(idCliente)

    // Verificar stock
    const stockData = await db
      .select()
      .from(inventario)
      .where(and(eq(inventario.idPrenda, idPrenda), eq(inventario.talla, talla)))
      .limit(1)

    if (!stockData[0] || stockData[0].stock < cantidad) {
      throw new Error("Stock insuficiente")
    }

    if (cantidad <= 0) {
      // Eliminar item
      await db
        .delete(carritoPrenda)
        .where(
          and(
            eq(carritoPrenda.idCarrito, carritoActual.idCarrito),
            eq(carritoPrenda.idPrenda, idPrenda),
            eq(carritoPrenda.talla, talla),
          ),
        )
    } else {
      // Actualizar cantidad
      await db
        .update(carritoPrenda)
        .set({ cantidad })
        .where(
          and(
            eq(carritoPrenda.idCarrito, carritoActual.idCarrito),
            eq(carritoPrenda.idPrenda, idPrenda),
            eq(carritoPrenda.talla, talla),
          ),
        )
    }

    return await getCarritoItems(idCliente)
  } catch (error) {
    console.error("[v0] Error updating carrito item:", error)
    throw error
  }
}

export async function removeFromCarrito(idCliente: string, idPrenda: number, talla: string) {
  try {
    const carritoActual = await getOrCreateCarrito(idCliente)

    await db
      .delete(carritoPrenda)
      .where(
        and(
          eq(carritoPrenda.idCarrito, carritoActual.idCarrito),
          eq(carritoPrenda.idPrenda, idPrenda),
          eq(carritoPrenda.talla, talla),
        ),
      )

    return await getCarritoItems(idCliente)
  } catch (error) {
    console.error("[v0] Error removing from carrito:", error)
    throw new Error("Error al eliminar el item del carrito")
  }
}

export async function clearCarrito(idCliente: string) {
  try {
    const carritoActual = await getOrCreateCarrito(idCliente)

    await db.delete(carritoPrenda).where(eq(carritoPrenda.idCarrito, carritoActual.idCarrito))

    return { success: true }
  } catch (error) {
    console.error("[v0] Error clearing carrito:", error)
    throw new Error("Error al limpiar el carrito")
  }
}

export async function getCarritoCount(idCliente: string) {
  try {
    const carritoActual = await getOrCreateCarrito(idCliente)

    const result = await db
      .select({ count: sql<number>`cast(sum(${carritoPrenda.cantidad}) as integer)` })
      .from(carritoPrenda)
      .where(eq(carritoPrenda.idCarrito, carritoActual.idCarrito))

    return result[0]?.count || 0
  } catch (error) {
    console.error("[v0] Error getting carrito count:", error)
    return 0
  }
}
