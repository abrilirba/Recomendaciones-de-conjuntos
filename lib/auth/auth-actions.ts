"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { getSupabaseServerClient } from "@/lib/supabase/server"

export async function signUp(formData: {
  email: string
  password: string
  nombre: string
  apellidoPaterno: string
  apellidoMaterno?: string
}) {
  const supabase = await getSupabaseServerClient()

  const { data, error } = await supabase.auth.signUp({
    email: formData.email,
    password: formData.password,
  })

  if (error) {
    return { error: error.message, success: false }
  }

  if (data.user) {
    const { error: clienteError } = await supabase.from("CLIENTE").insert({
      id_cliente: data.user.id,
      correo: formData.email,
      nombre: formData.nombre,
      apellido_paterno: formData.apellidoPaterno,
      apellido_materno: formData.apellidoMaterno || null,
    })

    if (clienteError) {
      console.error("Error creando cliente:", clienteError)
      return { error: "Error al crear el perfil del cliente", success: false }
    }

    const { error: estandarError } = await supabase.from("CLIENTE_ESTANDAR").insert({
      id_cliente: data.user.id,
      fecha_suscripcion: new Date().toISOString().split("T")[0],
      limite_conjuntos_mes: 5,
      conjuntos_creados_mes: 0,
    })

    if (estandarError) {
      console.error("Error creando cliente estándar:", estandarError)
    }

    const { data: rolData } = await supabase.from("ROL").select("id_rol").eq("nombre", "cliente").single()

    if (rolData) {
      await supabase.from("USUARIO_ROL").insert({
        id_usuario: data.user.id,
        id_rol: rolData.id_rol,
      })
    }
  }

  return { success: true, user: data.user }
}

export async function signIn(formData: { email: string; password: string }) {
  const supabase = await getSupabaseServerClient()

  const { data, error } = await supabase.auth.signInWithPassword({
    email: formData.email,
    password: formData.password,
  })

  if (error) {
    return { error: error.message, success: false }
  }

  revalidatePath("/", "layout")
  return { success: true, user: data.user }
}

export async function signOut() {
  const supabase = await getSupabaseServerClient()
  await supabase.auth.signOut()
  revalidatePath("/", "layout")
  redirect("/")
}

export async function getUser() {
  const supabase = await getSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  return user
}

export async function getClienteCompleto(userId: string) {
  const supabase = await getSupabaseServerClient()

  const { data: cliente, error: clienteError } = await supabase
    .from("CLIENTE")
    .select("*")
    .eq("id_cliente", userId)
    .single()

  if (clienteError || !cliente) {
    return null
  }

  const { data: colorimetria } = await supabase
    .from("COLORIMETRIA")
    .select(`
      *,
      ESTACION (
        id_estacion,
        nombre
      ),
      SUBESTACION (
        id_subestacion,
        nombre
      )
    `)
    .eq("id_cliente", userId)
    .eq("es_actual", true)
    .single()

  const { data: estandar } = await supabase.from("CLIENTE_ESTANDAR").select("*").eq("id_cliente", userId).single()

  const { data: premium } = await supabase.from("CLIENTE_PREMIUM").select("*").eq("id_cliente", userId).single()

  const { data: preferencias } = await supabase
    .from("PREFERENCIA_CLIENTE")
    .select("*")
    .eq("id_cliente", userId)
    .single()

  return {
    ...cliente,
    colorimetria,
    tipo_cliente: estandar || premium,
    preferencias,
  }
}

export async function getUserProfile(userId: string) {
  const supabase = await getSupabaseServerClient()

  const { data: cliente, error } = await supabase.from("CLIENTE").select("*").eq("id_cliente", userId).maybeSingle()

  if (error || !cliente) {
    return null
  }

  return {
    id: cliente.id_cliente,
    full_name: `${cliente.nombre} ${cliente.apellido_paterno}`,
    email: cliente.correo,
    ...cliente,
  }
}

export async function updateProfile(userId: string, updates: any) {
  const supabase = await getSupabaseServerClient()

  const { data, error } = await supabase
    .from("CLIENTE")
    .update({
      nombre: updates.nombre,
      apellido_paterno: updates.apellido_paterno,
      apellido_materno: updates.apellido_materno,
    })
    .eq("id_cliente", userId)
    .select()
    .single()

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/dashboard/profile")
  return { success: true, data }
}
