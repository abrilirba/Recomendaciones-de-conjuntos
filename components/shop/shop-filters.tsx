"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

export function ShopFilters() {
  const [priceRange, setPriceRange] = useState([0, 10000])
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedColors, setSelectedColors] = useState<string[]>([])

  const categories = [
    { id: "tops", name: "Blusas y Camisas", count: 124 },
    { id: "pants", name: "Pantalones", count: 89 },
    { id: "dresses", name: "Vestidos", count: 67 },
    { id: "jackets", name: "Chaquetas", count: 45 },
    { id: "shoes", name: "Calzado", count: 156 },
    { id: "accessories", name: "Accesorios", count: 203 },
  ]

  const colors = [
    { id: "blue", name: "Azul", hex: "#1e40af" },
    { id: "black", name: "Negro", hex: "#000000" },
    { id: "white", name: "Blanco", hex: "#ffffff" },
    { id: "gray", name: "Gris", hex: "#6b7280" },
    { id: "beige", name: "Beige", hex: "#d4a574" },
    { id: "brown", name: "Marrón", hex: "#92400e" },
  ]

  const toggleCategory = (categoryId: string) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryId) ? prev.filter((c) => c !== categoryId) : [...prev, categoryId],
    )
  }

  const toggleColor = (colorId: string) => {
    setSelectedColors((prev) => (prev.includes(colorId) ? prev.filter((c) => c !== colorId) : [...prev, colorId]))
  }

  const clearFilters = () => {
    setSelectedCategories([])
    setSelectedColors([])
    setPriceRange([0, 10000])
  }

  return (
    <Card className="sticky top-20">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Filtros</CardTitle>
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            Limpiar
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Recommended for You */}
        <div className="space-y-2">
          <Label className="flex items-center gap-2">
            <Badge variant="secondary" className="text-xs">
              Recomendado
            </Badge>
          </Label>
          <div className="flex items-center space-x-2">
            <Checkbox id="recommended" defaultChecked />
            <label
              htmlFor="recommended"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Solo mostrar productos para mi paleta
            </label>
          </div>
        </div>

        <Separator />

        {/* Categories */}
        <div className="space-y-3">
          <Label>Categorías</Label>
          <div className="space-y-2">
            {categories.map((category) => (
              <div key={category.id} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id={category.id}
                    checked={selectedCategories.includes(category.id)}
                    onCheckedChange={() => toggleCategory(category.id)}
                  />
                  <label
                    htmlFor={category.id}
                    className="text-sm cursor-pointer leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    {category.name}
                  </label>
                </div>
                <span className="text-xs text-muted-foreground">{category.count}</span>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Price Range */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label>Rango de Precio</Label>
            <span className="text-sm text-muted-foreground">
              ${priceRange[0]} - ${priceRange[1]}
            </span>
          </div>
          <Slider value={priceRange} onValueChange={setPriceRange} max={10000} min={0} step={100} className="w-full" />
        </div>

        <Separator />

        {/* Colors */}
        <div className="space-y-3">
          <Label>Colores</Label>
          <div className="flex flex-wrap gap-2">
            {colors.map((color) => (
              <button
                key={color.id}
                onClick={() => toggleColor(color.id)}
                className={`w-10 h-10 rounded-full border-2 transition-all ${
                  selectedColors.includes(color.id)
                    ? "border-primary scale-110"
                    : "border-border hover:border-muted-foreground"
                }`}
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
          </div>
        </div>

        <Separator />

        {/* Size */}
        <div className="space-y-3">
          <Label>Tallas</Label>
          <div className="flex flex-wrap gap-2">
            {["XS", "S", "M", "L", "XL", "XXL"].map((size) => (
              <Badge
                key={size}
                variant="outline"
                className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
              >
                {size}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
