"use server"

import { revalidatePath } from "next/cache"
import { getSupabaseServerClient } from "@/lib/supabase/server"

export async function toggleFavorite(userId: string, productId: string) {
  const supabase = await getSupabaseServerClient()

  // Check if already favorited
  const { data: existing } = await supabase
    .from("favorites")
    .select("id")
    .eq("user_id", userId)
    .eq("product_id", productId)
    .single()

  if (existing) {
    // Remove from favorites
    const { error } = await supabase.from("favorites").delete().eq("id", existing.id)

    if (error) {
      return { error: error.message, isFavorite: true }
    }

    revalidatePath("/dashboard/shop")
    return { success: true, isFavorite: false }
  } else {
    // Add to favorites
    const { error } = await supabase.from("favorites").insert({
      user_id: userId,
      product_id: productId,
    })

    if (error) {
      return { error: error.message, isFavorite: false }
    }

    revalidatePath("/dashboard/shop")
    return { success: true, isFavorite: true }
  }
}

export async function getFavorites(userId: string) {
  const supabase = await getSupabaseServerClient()

  const { data, error } = await supabase
    .from("favorites")
    .select(`
      *,
      products:product_id (*)
    `)
    .eq("user_id", userId)

  if (error) {
    return { error: error.message, data: [] }
  }

  return { data }
}
