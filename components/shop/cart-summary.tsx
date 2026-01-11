"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Tag } from "lucide-react"
import { useState } from "react"

export function CartSummary() {
  const [couponCode, setCouponCode] = useState("")

  const subtotal = 5696
  const shipping = 150
  const discount = 0
  const total = subtotal + shipping - discount

  return (
    <Card className="sticky top-20">
      <CardHeader>
        <CardTitle>Resumen del Pedido</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Coupon */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Código de Descuento</label>
          <div className="flex gap-2">
            <Input placeholder="Ingresa tu código" value={couponCode} onChange={(e) => setCouponCode(e.target.value)} />
            <Button variant="outline" className="shrink-0 bg-transparent">
              <Tag className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <Separator />

        {/* Price Breakdown */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="font-medium">${subtotal.toLocaleString()} MXN</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Envío</span>
            <span className="font-medium">${shipping.toLocaleString()} MXN</span>
          </div>
          {discount > 0 && (
            <div className="flex items-center justify-between text-sm text-green-600">
              <span>Descuento</span>
              <span className="font-medium">-${discount.toLocaleString()} MXN</span>
            </div>
          )}
        </div>

        <Separator />

        {/* Total */}
        <div className="flex items-center justify-between">
          <span className="font-semibold">Total</span>
          <span className="text-2xl font-bold">${total.toLocaleString()} MXN</span>
        </div>

        {/* Checkout Button */}
        <Button className="w-full" size="lg">
          Proceder al Pago
        </Button>

        {/* Additional Info */}
        <div className="text-xs text-muted-foreground text-center space-y-1">
          <p>Envío gratis en compras mayores a $1,000</p>
          <p>30 días para devoluciones</p>
        </div>

        <Separator />

        {/* Payment Methods */}
        <div className="space-y-2">
          <p className="text-xs font-medium">Métodos de pago aceptados</p>
          <div className="flex items-center gap-2 flex-wrap">
            <div className="px-2 py-1 border border-border rounded text-xs">Visa</div>
            <div className="px-2 py-1 border border-border rounded text-xs">Mastercard</div>
            <div className="px-2 py-1 border border-border rounded text-xs">PayPal</div>
            <div className="px-2 py-1 border border-border rounded text-xs">OXXO</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
