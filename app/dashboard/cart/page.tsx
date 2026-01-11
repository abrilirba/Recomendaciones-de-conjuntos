import { redirect } from "next/navigation"
import { DashboardNav } from "@/components/dashboard/dashboard-nav"
import { CartItems } from "@/components/shop/cart-items"
import { CartSummary } from "@/components/shop/cart-summary"
import { getUser } from "@/lib/auth/auth-actions"
import { getCartItems } from "@/lib/db/cart-actions"

export default async function CartPage() {
  const user = await getUser()

  if (!user) {
    redirect("/login")
  }

  const { data: cartItems } = await getCartItems(user.id)

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav />

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold mb-2">Carrito de Compras</h1>
            <p className="text-muted-foreground">Revisa tus productos antes de finalizar la compra</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <CartItems items={cartItems || []} />
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <CartSummary items={cartItems || []} />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
