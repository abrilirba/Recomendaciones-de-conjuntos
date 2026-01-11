"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Trash2, Minus, Plus } from "lucide-react"
import Image from "next/image"
import { useToast } from "@/hooks/use-toast"

export function CartItems() {
  const { toast } = useToast()
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Blazer Azul Marino Elegante",
      price: 2499,
      quantity: 1,
      size: "M",
      color: "Azul Marino",
      image: "/placeholder.svg?key=cartitem1",
    },
    {
      id: 2,
      name: "Blusa Blanca de Seda",
      price: 899,
      quantity: 2,
      size: "S",
      color: "Blanco",
      image: "/placeholder.svg?key=cartitem2",
    },
    {
      id: 3,
      name: "Pantalón Negro Recto",
      price: 1299,
      quantity: 1,
      size: "M",
      color: "Negro",
      image: "/placeholder.svg?key=cartitem3",
    },
  ])

  const updateQuantity = (id: number, change: number) => {
    setCartItems((items) =>
      items.map((item) => (item.id === id ? { ...item, quantity: Math.max(1, item.quantity + change) } : item)),
    )
  }

  const removeItem = (id: number, name: string) => {
    setCartItems((items) => items.filter((item) => item.id !== id))
    toast({
      title: "Producto eliminado",
      description: `${name} se eliminó de tu carrito`,
    })
  }

  if (cartItems.length === 0) {
    return (
      <Card>
        <CardContent className="p-12 text-center">
          <p className="text-muted-foreground mb-4">Tu carrito está vacío</p>
          <Button>Continuar Comprando</Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardContent className="p-6 space-y-4">
        {cartItems.map((item) => (
          <div key={item.id} className="flex gap-4 p-4 border border-border rounded-lg">
            {/* Product Image */}
            <div className="relative w-24 h-24 rounded-md overflow-hidden bg-muted shrink-0">
              <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
            </div>

            {/* Product Details */}
            <div className="flex-1 space-y-2">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold">{item.name}</h3>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground mt-1">
                    <span>Talla: {item.size}</span>
                    <span>•</span>
                    <span>Color: {item.color}</span>
                  </div>
                </div>
                <Button size="icon" variant="ghost" onClick={() => removeItem(item.id, item.name)}>
                  <Trash2 className="w-4 h-4 text-destructive" />
                </Button>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-2">
                  <Button
                    size="icon"
                    variant="outline"
                    className="h-8 w-8 bg-transparent"
                    onClick={() => updateQuantity(item.id, -1)}
                  >
                    <Minus className="w-3 h-3" />
                  </Button>
                  <span className="w-8 text-center font-medium">{item.quantity}</span>
                  <Button
                    size="icon"
                    variant="outline"
                    className="h-8 w-8 bg-transparent"
                    onClick={() => updateQuantity(item.id, 1)}
                  >
                    <Plus className="w-3 h-3" />
                  </Button>
                </div>

                <p className="text-lg font-bold">${(item.price * item.quantity).toLocaleString()} MXN</p>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
