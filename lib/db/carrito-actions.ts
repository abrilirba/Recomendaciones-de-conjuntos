"use server"

import { revalidatePath } from "next/cache"
import { getSupabaseServerClient } from "@/lib/supabase/server"
import type { ApiResponse } from "@/types/database"

export async function getCarritoActivo(userId: string): Promise<ApiResponse<any>> {
  const supabase = await getSupabaseServerClient()

  try {
    // Obtener o crear carrito pendiente
    let { data: carrito } = await supabase
      .from("CARRITO")
      .select("*")
      .eq("id_cliente", userId)
      .eq("estado", "PENDIENTE")
      .maybeSingle()

    if (!carrito) {
      const { data: nuevoCarrito, error } = await supabase
        .from("CARRITO")
        .insert({ id_cliente: userId })
        .select()
        .single()

      if (error) throw error
      carrito = nuevoCarrito
    }

    // Obtener items del carrito con detalles de prendas
    const { data: items, error: itemsError } = await supabase
      .from("CARRITO_PRENDA")
      .select(`
        *,
        PRENDA!inner (
          *,
          COLOR (id_color, codigo_hex, nombre),
          TIPO_PRENDA (id_tipo_prenda, tipo)
        ),
        INVENTARIO!inner (precio)
      `)
      .eq("id_carrito", carrito.id_carrito)

    if (itemsError) throw itemsError

    const total =
      items?.reduce((sum, item: any) => {
        return sum + (item.INVENTARIO?.precio || 0) * item.cantidad
      }, 0) || 0

    return {
      success: true,
      data: {
        ...carrito,
        items: items || [],
        total,
      },
    }
  } catch (error: any) {
    return {
      success: false,
      error: error.message,
    }
  }
}

export async function agregarAlCarrito(
  userId: string,
  prendaId: number,
  talla: string,
  cantidad = 1,
): Promise<ApiResponse<null>> {
  const supabase = await getSupabaseServerClient()

  try {
    // Obtener o crear carrito
    let { data: carrito } = await supabase
      .from("CARRITO")
      .select("id_carrito")
      .eq("id_cliente", userId)
      .eq("estado", "PENDIENTE")
      .maybeSingle()

    if (!carrito) {
      const { data: nuevoCarrito, error } = await supabase
        .from("CARRITO")
        .insert({ id_cliente: userId })
        .select("id_carrito")
        .single()

      if (error) throw error
      carrito = nuevoCarrito
    }

    // Verificar stock
    const { data: inventario } = await supabase
      .from("INVENTARIO")
      .select("stock")
      .eq("id_prenda", prendaId)
      .eq("talla", talla)
      .single()

    if (!inventario || inventario.stock < cantidad) {
      return {
        success: false,
        error: "Stock insuficiente",
      }
    }

    // Verificar si ya existe en el carrito
    const { data: itemExistente } = await supabase
      .from("CARRITO_PRENDA")
      .select("cantidad")
      .eq("id_carrito", carrito.id_carrito)
      .eq("id_prenda", prendaId)
      .eq("talla", talla)
      .maybeSingle()

    if (itemExistente) {
      // Actualizar cantidad
      const { error } = await supabase
        .from("CARRITO_PRENDA")
        .update({ cantidad: itemExistente.cantidad + cantidad })
        .eq("id_carrito", carrito.id_carrito)
        .eq("id_prenda", prendaId)
        .eq("talla", talla)

      if (error) throw error
    } else {
      // Insertar nuevo item
      const { error } = await supabase.from("CARRITO_PRENDA").insert({
        id_carrito: carrito.id_carrito,
        id_prenda: prendaId,
        talla,
        cantidad,
      })

      if (error) throw error
    }

    // Registrar interacción
    await supabase.from("INTERACCION").insert({
      id_cliente: userId,
      id_prenda: prendaId,
      tipo_interaccion: "compra",
    })

    revalidatePath("/dashboard/cart")
    return { success: true }
  } catch (error: any) {
    return {
      success: false,
      error: error.message,
    }
  }
}

export async function actualizarCantidadCarrito(
  carritoId: number,
  prendaId: number,
  talla: string,
  cantidad: number,
): Promise<ApiResponse<null>> {
  const supabase = await getSupabaseServerClient()

  try {
    if (cantidad <= 0) {
      // Eliminar del carrito
      const { error } = await supabase
        .from("CARRITO_PRENDA")
        .delete()
        .eq("id_carrito", carritoId)
        .eq("id_prenda", prendaId)
        .eq("talla", talla)

      if (error) throw error
    } else {
      // Actualizar cantidad
      const { error } = await supabase
        .from("CARRITO_PRENDA")
        .update({ cantidad })
        .eq("id_carrito", carritoId)
        .eq("id_prenda", prendaId)
        .eq("talla", talla)

      if (error) throw error
    }

    revalidatePath("/dashboard/cart")
    return { success: true }
  } catch (error: any) {
    return {
      success: false,
      error: error.message,
    }
  }
}

export async function eliminarDelCarrito(
  carritoId: number,
  prendaId: number,
  talla: string,
): Promise<ApiResponse<null>> {
  const supabase = await getSupabaseServerClient()

  try {
    const { error } = await supabase
      .from("CARRITO_PRENDA")
      .delete()
      .eq("id_carrito", carritoId)
      .eq("id_prenda", prendaId)
      .eq("talla", talla)

    if (error) throw error

    revalidatePath("/dashboard/cart")
    return { success: true }
  } catch (error: any) {
    return {
      success: false,
      error: error.message,
    }
  }
}
