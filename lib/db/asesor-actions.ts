"use server"

import { revalidatePath } from "next/cache"
import { getSupabaseServerClient } from "@/lib/supabase/server"
import type { AsesorCompleto, ApiResponse } from "@/types/database"

export async function getAsesores(filtros?: {
  especialidad?: string
  disponible?: boolean
}): Promise<ApiResponse<AsesorCompleto[]>> {
  const supabase = await getSupabaseServerClient()

  try {
    let query = supabase.from("ASESOR").select("*").order("calificacion", { ascending: false })

    if (filtros?.disponible !== undefined) {
      query = query.eq("disponible", filtros.disponible)
    }

    const { data: asesores, error } = await query

    if (error) throw error

    // Obtener reseñas para cada asesor
    const asesoresCompletos = await Promise.all(
      (asesores || []).map(async (asesor) => {
        const { data: consultas } = await supabase
          .from("CONSULTA")
          .select(`
            calificacion,
            resena,
            fecha_creacion,
            CLIENTE!inner (nombre, apellido_paterno)
          `)
          .eq("id_asesor", asesor.id_asesor)
          .eq("estado", "completada")
          .not("calificacion", "is", null)
          .order("fecha_creacion", { ascending: false })
          .limit(5)

        const resenas = (consultas || []).map((c: any) => ({
          calificacion: c.calificacion,
          resena: c.resena,
          fecha: c.fecha_creacion,
          cliente_nombre: `${c.CLIENTE.nombre} ${c.CLIENTE.apellido_paterno}`,
        }))

        return {
          ...asesor,
          resenas,
        }
      }),
    )

    // Filtrar por especialidad si se especifica
    let asesoresFiltrados = asesoresCompletos

    if (filtros?.especialidad) {
      asesoresFiltrados = asesoresFiltrados.filter((a: any) => a.especialidades?.includes(filtros.especialidad))
    }

    return {
      success: true,
      data: asesoresFiltrados as AsesorCompleto[],
    }
  } catch (error: any) {
    return {
      success: false,
      error: error.message,
    }
  }
}

export async function agendarConsulta(
  userId: string,
  asesorId: string,
  datos: {
    tipo_consulta: "video" | "chat" | "presencial"
    fecha_programada: string
    duracion_minutos?: number
    notas?: string
  },
): Promise<ApiResponse<number>> {
  const supabase = await getSupabaseServerClient()

  try {
    const { data, error } = await supabase
      .from("CONSULTA")
      .insert({
        id_cliente: userId,
        id_asesor: asesorId,
        ...datos,
      })
      .select("id_consulta")
      .single()

    if (error) throw error

    revalidatePath("/dashboard/advisors")
    return {
      success: true,
      data: data.id_consulta,
    }
  } catch (error: any) {
    return {
      success: false,
      error: error.message,
    }
  }
}

export async function getConsultasCliente(userId: string): Promise<ApiResponse<any[]>> {
  const supabase = await getSupabaseServerClient()

  try {
    const { data, error } = await supabase
      .from("CONSULTA")
      .select(`
        *,
        ASESOR!inner (
          nombre_completo,
          avatar_url,
          especialidades
        )
      `)
      .eq("id_cliente", userId)
      .order("fecha_programada", { ascending: false })

    if (error) throw error

    return {
      success: true,
      data: data || [],
    }
  } catch (error: any) {
    return {
      success: false,
      error: error.message,
    }
  }
}
