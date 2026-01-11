"use server"

import { revalidatePath } from "next/cache"
import { getSupabaseServerClient } from "@/lib/supabase/server"

export async function saveOutfit(data: {
  userId: string
  name: string
  description?: string
  occasion?: string
  season?: string
  formalityLevel?: string
  items: any[]
  totalPrice?: number
  matchScore?: number
}) {
  const supabase = await getSupabaseServerClient()

  const { data: outfit, error } = await supabase
    .from("outfits")
    .insert({
      user_id: data.userId,
      name: data.name,
      description: data.description,
      occasion: data.occasion,
      season: data.season,
      formality_level: data.formalityLevel,
      items: data.items,
      total_price: data.totalPrice,
      match_score: data.matchScore,
    })
    .select()
    .single()

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/dashboard")
  revalidatePath("/dashboard/lookbook")
  return { success: true, outfit }
}

export async function updateOutfit(
  outfitId: string,
  data: {
    name?: string
    description?: string
    isFavorite?: boolean
  },
) {
  const supabase = await getSupabaseServerClient()

  const { error } = await supabase.from("outfits").update(data).eq("id", outfitId)

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/dashboard/lookbook")
  return { success: true }
}

export async function deleteOutfit(outfitId: string) {
  const supabase = await getSupabaseServerClient()

  const { error } = await supabase.from("outfits").delete().eq("id", outfitId)

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/dashboard/lookbook")
  return { success: true }
}

export async function addOutfitToCollection(collectionId: string, outfitId: string) {
  const supabase = await getSupabaseServerClient()

  const { error } = await supabase.from("lookbook_outfits").insert({
    collection_id: collectionId,
    outfit_id: outfitId,
  })

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/dashboard/lookbook")
  return { success: true }
}

export async function createCollection(
  userId: string,
  data: {
    name: string
    description?: string
    isPublic?: boolean
  },
) {
  const supabase = await getSupabaseServerClient()

  const { data: collection, error } = await supabase
    .from("lookbook_collections")
    .insert({
      user_id: userId,
      name: data.name,
      description: data.description,
      is_public: data.isPublic || false,
    })
    .select()
    .single()

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/dashboard/lookbook")
  return { success: true, collection }
}
