"use server"

import { getSupabaseServerClient } from "@/lib/supabase/server"
import type { PrendaCompleta, ApiResponse } from "@/types/database"

export async function getPrendas(filtros?: {
  tipo?: string
  estilo?: number
  temporada?: number
  ocasion?: number
  color?: number
}): Promise<ApiResponse<PrendaCompleta[]>> {
  const supabase = await getSupabaseServerClient()

  try {
    let query = supabase.from("PRENDA").select(`
        *,
        COLOR (id_color, codigo_hex, nombre),
        TIPO_PRENDA (id_tipo_prenda, tipo)
      `)

    // Aplicar filtros si existen
    if (filtros?.tipo) {
      query = query.eq("TIPO_PRENDA.tipo", filtros.tipo)
    }

    const { data, error } = await query

    if (error) throw error

    // Obtener relaciones adicionales para cada prenda
    const prendasCompletas = await Promise.all(
      (data || []).map(async (prenda: any) => {
        // Obtener estilos
        const { data: estilos } = await supabase
          .from("PRENDA_ESTILO")
          .select("ESTILO (id_estilo, nombre)")
          .eq("id_prenda", prenda.id_prenda)

        // Obtener temporadas
        const { data: temporadas } = await supabase
          .from("PRENDA_TEMPORADA")
          .select("TEMPORADA (id_temporada, nombre)")
          .eq("id_prenda", prenda.id_prenda)

        // Obtener ocasiones
        const { data: ocasiones } = await supabase
          .from("PRENDA_OCASION")
          .select("OCASION (id_ocasion, nombre, nivel_formalidad)")
          .eq("id_prenda", prenda.id_prenda)

        // Obtener inventario
        const { data: inventario } = await supabase.from("INVENTARIO").select("*").eq("id_prenda", prenda.id_prenda)

        return {
          ...prenda,
          estilos: estilos?.map((e: any) => e.ESTILO) || [],
          temporadas: temporadas?.map((t: any) => t.TEMPORADA) || [],
          ocasiones: ocasiones?.map((o: any) => o.OCASION) || [],
          inventario: inventario || [],
        }
      }),
    )

    // Aplicar filtros adicionales en memoria
    let prendasFiltradas = prendasCompletas

    if (filtros?.estilo) {
      prendasFiltradas = prendasFiltradas.filter((p: any) => p.estilos.some((e: any) => e.id_estilo === filtros.estilo))
    }

    if (filtros?.temporada) {
      prendasFiltradas = prendasFiltradas.filter((p: any) =>
        p.temporadas.some((t: any) => t.id_temporada === filtros.temporada),
      )
    }

    if (filtros?.ocasion) {
      prendasFiltradas = prendasFiltradas.filter((p: any) =>
        p.ocasiones.some((o: any) => o.id_ocasion === filtros.ocasion),
      )
    }

    if (filtros?.color) {
      prendasFiltradas = prendasFiltradas.filter((p: any) => p.id_color === filtros.color)
    }

    return {
      success: true,
      data: prendasFiltradas as PrendaCompleta[],
    }
  } catch (error: any) {
    return {
      success: false,
      error: error.message,
    }
  }
}

export async function getPrendaPorId(id: number): Promise<ApiResponse<PrendaCompleta>> {
  const supabase = await getSupabaseServerClient()

  try {
    const { data: prenda, error } = await supabase
      .from("PRENDA")
      .select(`
        *,
        COLOR (id_color, codigo_hex, nombre),
        TIPO_PRENDA (id_tipo_prenda, tipo)
      `)
      .eq("id_prenda", id)
      .single()

    if (error) throw error

    // Obtener relaciones
    const { data: estilos } = await supabase
      .from("PRENDA_ESTILO")
      .select("ESTILO (id_estilo, nombre)")
      .eq("id_prenda", id)

    const { data: temporadas } = await supabase
      .from("PRENDA_TEMPORADA")
      .select("TEMPORADA (id_temporada, nombre)")
      .eq("id_prenda", id)

    const { data: ocasiones } = await supabase
      .from("PRENDA_OCASION")
      .select("OCASION (id_ocasion, nombre, nivel_formalidad)")
      .eq("id_prenda", id)

    const { data: inventario } = await supabase.from("INVENTARIO").select("*").eq("id_prenda", id)

    const prendaCompleta = {
      ...prenda,
      estilos: estilos?.map((e: any) => e.ESTILO) || [],
      temporadas: temporadas?.map((t: any) => t.TEMPORADA) || [],
      ocasiones: ocasiones?.map((o: any) => o.OCASION) || [],
      inventario: inventario || [],
    }

    return {
      success: true,
      data: prendaCompleta as PrendaCompleta,
    }
  } catch (error: any) {
    return {
      success: false,
      error: error.message,
    }
  }
}
