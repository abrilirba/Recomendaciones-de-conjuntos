"use server"

import { revalidatePath } from "next/cache"
import { getSupabaseServerClient } from "@/lib/supabase/server"

export async function addToCart(data: {
  userId: string
  productId: string
  selectedSize: string
  selectedColor: string
  quantity?: number
}) {
  const supabase = await getSupabaseServerClient()

  const { error } = await supabase.from("cart").upsert({
    user_id: data.userId,
    product_id: data.productId,
    selected_size: data.selectedSize,
    selected_color: data.selectedColor,
    quantity: data.quantity || 1,
  })

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/dashboard/cart")
  return { success: true }
}

export async function updateCartItem(cartItemId: string, quantity: number) {
  const supabase = await getSupabaseServerClient()

  const { error } = await supabase.from("cart").update({ quantity }).eq("id", cartItemId)

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/dashboard/cart")
  return { success: true }
}

export async function removeFromCart(cartItemId: string) {
  const supabase = await getSupabaseServerClient()

  const { error } = await supabase.from("cart").delete().eq("id", cartItemId)

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/dashboard/cart")
  return { success: true }
}

export async function getCartItems(userId: string) {
  const supabase = await getSupabaseServerClient()

  const { data, error } = await supabase
    .from("cart")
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

export async function clearCart(userId: string) {
  const supabase = await getSupabaseServerClient()

  const { error } = await supabase.from("cart").delete().eq("user_id", userId)

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/dashboard/cart")
  return { success: true }
}
