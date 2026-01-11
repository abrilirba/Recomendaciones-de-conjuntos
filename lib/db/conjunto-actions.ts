"use server"

import { revalidatePath } from "next/cache"
import { getSupabaseServerClient } from "@/lib/supabase/server"
import type { ConjuntoCompleto, ApiResponse } from "@/types/database"

export async function crearConjunto(
  userId: string,
  datos: {
    nombre?: string
    id_temporada?: number
    id_ocasion?: number
    id_estilo?: number
    prendas: number[]
  },
): Promise<ApiResponse<number>> {
  const supabase = await getSupabaseServerClient()

  try {
    // Verificar límite
    const { permitido, restantes } = await verificarLimiteConjuntos(userId)

    if (!permitido) {
      return {
        success: false,
        error: `Has alcanzado tu límite mensual de conjuntos. Actualiza a premium para crear más.`,
      }
    }

    // Crear conjunto
    const { data: conjunto, error } = await supabase
      .from("CONJUNTO")
      .insert({
        id_cliente: userId,
        nombre: datos.nombre,
        id_temporada: datos.id_temporada,
        id_ocasion: datos.id_ocasion,
        id_estilo: datos.id_estilo,
      })
      .select("id_conjunto")
      .single()

    if (error) throw error

    // Asociar prendas
    const conjuntoPrendas = datos.prendas.map((id_prenda) => ({
      id_conjunto: conjunto.id_conjunto,
      id_prenda,
    }))

    const { error: prendasError } = await supabase.from("CONJUNTO_PRENDA").insert(conjuntoPrendas)

    if (prendasError) throw prendasError

    // Actualizar contador si es cliente estándar
    const { data: estandar } = await supabase
      .from("CLIENTE_ESTANDAR")
      .select("conjuntos_creados_mes")
      .eq("id_cliente", userId)
      .maybeSingle()

    if (estandar) {
      await supabase
        .from("CLIENTE_ESTANDAR")
        .update({ conjuntos_creados_mes: estandar.conjuntos_creados_mes + 1 })
        .eq("id_cliente", userId)
    }

    // Registrar interacción
    await supabase.from("INTERACCION").insert({
      id_cliente: userId,
      id_conjunto: conjunto.id_conjunto,
      tipo_interaccion: "guardar",
    })

    revalidatePath("/dashboard")
    return {
      success: true,
      data: conjunto.id_conjunto,
    }
  } catch (error: any) {
    return {
      success: false,
      error: error.message,
    }
  }
}

async function verificarLimiteConjuntos(userId: string) {
  const supabase = await getSupabaseServerClient()

  const { data: premium } = await supabase
    .from("CLIENTE_PREMIUM")
    .select("nivel")
    .eq("id_cliente", userId)
    .maybeSingle()

  if (premium) {
    const limites = {
      Básico: 10,
      Intermedio: 20,
      Avanzado: -1,
    }
    const limite = limites[premium.nivel as keyof typeof limites]

    if (limite === -1) return { permitido: true, restantes: -1 }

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

  const { data: estandar } = await supabase.from("CLIENTE_ESTANDAR").select("*").eq("id_cliente", userId).single()

  if (!estandar) return { permitido: false, restantes: 0 }

  return {
    permitido: estandar.conjuntos_creados_mes < estandar.limite_conjuntos_mes,
    restantes: Math.max(0, estandar.limite_conjuntos_mes - estandar.conjuntos_creados_mes),
  }
}

export async function getConjuntosCliente(userId: string): Promise<ApiResponse<ConjuntoCompleto[]>> {
  const supabase = await getSupabaseServerClient()

  try {
    const { data, error } = await supabase
      .from("CONJUNTO")
      .select(`
        *,
        TEMPORADA (id_temporada, nombre),
        OCASION (id_ocasion, nombre, nivel_formalidad),
        ESTILO (id_estilo, nombre)
      `)
      .eq("id_cliente", userId)
      .order("fecha_creacion", { ascending: false })

    if (error) throw error

    // Obtener prendas para cada conjunto
    const conjuntosCompletos = await Promise.all(
      (data || []).map(async (conjunto) => {
        const { data: prendas } = await supabase
          .from("CONJUNTO_PRENDA")
          .select(`
            PRENDA!inner (
              *,
              COLOR (id_color, codigo_hex, nombre),
              TIPO_PRENDA (id_tipo_prenda, tipo)
            )
          `)
          .eq("id_conjunto", conjunto.id_conjunto)

        return {
          ...conjunto,
          prendas: prendas?.map((p: any) => p.PRENDA) || [],
        }
      }),
    )

    return {
      success: true,
      data: conjuntosCompletos as ConjuntoCompleto[],
    }
  } catch (error: any) {
    return {
      success: false,
      error: error.message,
    }
  }
}

export async function toggleFavoritoConjunto(conjuntoId: number, esFavorito: boolean): Promise<ApiResponse<null>> {
  const supabase = await getSupabaseServerClient()

  try {
    const { error } = await supabase.from("CONJUNTO").update({ es_favorito: esFavorito }).eq("id_conjunto", conjuntoId)

    if (error) throw error

    revalidatePath("/dashboard/lookbook")
    return { success: true }
  } catch (error: any) {
    return {
      success: false,
      error: error.message,
    }
  }
}

export async function eliminarConjunto(conjuntoId: number): Promise<ApiResponse<null>> {
  const supabase = await getSupabaseServerClient()

  try {
    const { error } = await supabase.from("CONJUNTO").delete().eq("id_conjunto", conjuntoId)

    if (error) throw error

    revalidatePath("/dashboard/lookbook")
    return { success: true }
  } catch (error: any) {
    return {
      success: false,
      error: error.message,
    }
  }
}
