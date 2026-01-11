"use server"

import { revalidatePath } from "next/cache"
import { getSupabaseServerClient } from "@/lib/supabase/server"
import type { ClienteCompleto, ApiResponse } from "@/types/database"

export async function getClienteData(userId: string): Promise<ApiResponse<ClienteCompleto>> {
  const supabase = await getSupabaseServerClient()

  try {
    const { data: cliente, error } = await supabase.from("CLIENTE").select("*").eq("id_cliente", userId).single()

    if (error) throw error

    // Obtener colorimetría actual
    const { data: colorimetria } = await supabase
      .from("COLORIMETRIA")
      .select(`
        *,
        ESTACION!inner (
          id_estacion,
          nombre
        ),
        SUBESTACION!inner (
          id_subestacion,
          nombre
        )
      `)
      .eq("id_cliente", userId)
      .eq("es_actual", true)
      .maybeSingle()

    // Obtener tipo de cliente
    const { data: estandar } = await supabase
      .from("CLIENTE_ESTANDAR")
      .select("*")
      .eq("id_cliente", userId)
      .maybeSingle()

    const { data: premium } = await supabase.from("CLIENTE_PREMIUM").select("*").eq("id_cliente", userId).maybeSingle()

    // Obtener preferencias
    const { data: preferencias } = await supabase
      .from("PREFERENCIA_CLIENTE")
      .select("*")
      .eq("id_cliente", userId)
      .maybeSingle()

    return {
      success: true,
      data: {
        ...cliente,
        colorimetria: colorimetria as any,
        tipo_cliente: estandar || premium,
        preferencias: preferencias as any,
      },
    }
  } catch (error: any) {
    return {
      success: false,
      error: error.message,
    }
  }
}

export async function updateClienteColorimetria(
  userId: string,
  estacionId: number,
  subestacionId: number,
): Promise<ApiResponse<null>> {
  const supabase = await getSupabaseServerClient()

  try {
    // Insertar nueva colorimetría (el trigger desactivará las anteriores)
    const { error } = await supabase.from("COLORIMETRIA").insert({
      id_cliente: userId,
      id_estacion: estacionId,
      id_subestacion: subestacionId,
      es_actual: true,
    })

    if (error) throw error

    revalidatePath("/dashboard/profile")
    return { success: true }
  } catch (error: any) {
    return {
      success: false,
      error: error.message,
    }
  }
}

export async function updatePreferenciasCliente(
  userId: string,
  preferencias: {
    color_favorito?: number
    estilo_favorito?: number
    ocasion_favorita?: number
    temporada_favorita?: number
  },
): Promise<ApiResponse<null>> {
  const supabase = await getSupabaseServerClient()

  try {
    const { error } = await supabase.from("PREFERENCIA_CLIENTE").upsert({
      id_cliente: userId,
      ...preferencias,
      fecha_actualizacion: new Date().toISOString(),
    })

    if (error) throw error

    revalidatePath("/dashboard/profile")
    return { success: true }
  } catch (error: any) {
    return {
      success: false,
      error: error.message,
    }
  }
}

export async function upgradeClienteToPremium(
  userId: string,
  nivel: "Básico" | "Intermedio" | "Avanzado",
): Promise<ApiResponse<null>> {
  const supabase = await getSupabaseServerClient()

  try {
    // Eliminar de cliente estándar
    await supabase.from("CLIENTE_ESTANDAR").delete().eq("id_cliente", userId)

    // Agregar a cliente premium
    const { error } = await supabase.from("CLIENTE_PREMIUM").insert({
      id_cliente: userId,
      fecha_suscripcion: new Date().toISOString().split("T")[0],
      nivel,
    })

    if (error) throw error

    revalidatePath("/dashboard")
    return { success: true }
  } catch (error: any) {
    return {
      success: false,
      error: error.message,
    }
  }
}

export async function verificarLimiteConjuntos(userId: string): Promise<{ permitido: boolean; restantes: number }> {
  const supabase = await getSupabaseServerClient()

  // Verificar si es premium
  const { data: premium } = await supabase
    .from("CLIENTE_PREMIUM")
    .select("nivel")
    .eq("id_cliente", userId)
    .maybeSingle()

  if (premium) {
    // Premium tiene límites según nivel
    const limites = {
      Básico: 10,
      Intermedio: 20,
      Avanzado: -1, // Ilimitado
    }
    const limite = limites[premium.nivel as keyof typeof limites]

    if (limite === -1) {
      return { permitido: true, restantes: -1 }
    }

    // Contar conjuntos del mes actual
    const inicioMes = new Date()
    inicioMes.setDate(1)
    inicioMes.setHours(0, 0, 0, 0)

    const { count } = await supabase
      .from("CONJUNTO")
      .select("*", { count: "exact", head: true })
      .eq("id_cliente", userId)
      .gte("fecha_creacion", inicioMes.toISOString())

    const creados = count || 0
    return {
      permitido: creados < limite,
      restantes: Math.max(0, limite - creados),
    }
  }

  // Cliente estándar
  const { data: estandar } = await supabase.from("CLIENTE_ESTANDAR").select("*").eq("id_cliente", userId).single()

  if (!estandar) {
    return { permitido: false, restantes: 0 }
  }

  return {
    permitido: estandar.conjuntos_creados_mes < estandar.limite_conjuntos_mes,
    restantes: Math.max(0, estandar.limite_conjuntos_mes - estandar.conjuntos_creados_mes),
  }
}
