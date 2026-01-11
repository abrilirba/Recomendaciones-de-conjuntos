# StyleMatch - Plataforma de Recomendaciones de Moda

StyleMatch es una aplicación completa de recomendaciones de moda personalizada que utiliza análisis de colorimetría, preferencias de estilo y algoritmos inteligentes para generar outfits perfectos.

## Características

### 1. Sistema de Autenticación
- Páginas de login y registro completamente funcionales
- Diseño split-screen moderno
- Listo para integración con Supabase Auth

### 2. Dashboard del Cliente
- Vista general personalizada con recomendaciones
- Acciones rápidas para navegación
- Tarjeta de colorimetría con visualización de paleta
- Historial de outfits recientes

### 3. Gestión de Perfil
- Información personal editable
- Análisis de colorimetría completo (Primavera, Verano, Otoño, Invierno)
- Paleta de colores personalizada con 12 tonos
- Preferencias de estilo y ocasiones

### 4. Onboarding Interactivo
- Proceso guiado de 4 pasos
- Configuración de perfil inicial
- Análisis de colorimetría
- Selección de preferencias y ocasiones

### 5. Generador de Outfits Inteligente
- Algoritmo de recomendación basado en múltiples factores:
  - Colorimetría (40% peso)
  - Ocasión y contexto (25% peso)
  - Preferencias de estilo (20% peso)
  - Clima y temporada (15% peso)
- Filtros personalizables (ocasión, temporada, clima, formalidad)
- Generación rápida con IA
- Visualización detallada con porcentaje de match
- Explicación de por qué cada outfit funciona

### 6. Outfit del Día
- Recomendación diaria automática
- Considera clima actual
- Optimizado para actividades del día
- Un solo outfit altamente personalizado

### 7. Tienda y Carrito
- Catálogo de productos con imágenes
- Filtros por categoría, precio, color y talla
- Indicador de productos que coinciden con tu paleta
- Carrito de compras funcional
- Sistema de favoritos
- Resumen de pedido con descuentos

### 8. Lookbook Personal
- Colecciones organizadas (Favoritos, Trabajo, Casual, Fiesta)
- Guardar y categorizar outfits
- Compartir y duplicar outfits
- Galería visual de looks guardados

### 9. Sistema de Asesores
- Directorio de asesores profesionales
- Perfiles detallados con especialidades
- Calificaciones y reseñas
- Filtros por especialidad, precio, idioma
- Calendario de disponibilidad
- Opciones de consulta por video o chat

## Tecnologías

- **Framework:** Next.js 16 (App Router)
- **UI:** React 19.2, shadcn/ui, Tailwind CSS v4
- **Lenguaje:** TypeScript
- **Base de Datos:** PostgreSQL (Supabase)
- **ORM:** Drizzle ORM
- **Autenticación:** Supabase Auth

## Variables de Entorno 

1. **NEXT_PUBLIC_SUPABASE_URL**
   - URL del proyecto en Supabase

2. **NEXT_PUBLIC_SUPABASE_ANON_KEY**
   - Clave pública (anon key) de Supabase

3. **DATABASE_URL**
   - URL de conexión a la base de datos PostgreSQL

## Base de Datos con Drizzle ORM

Este proyecto utiliza **Drizzle ORM** para una gestión type-safe y eficiente de la base de datos PostgreSQL.

### Esquema de Base de Datos

El esquema completo incluye:

- **CLIENTE**: Usuarios con género y tallas (superior, inferior, calzado)
- **COLORIMETRIA**: Análisis de colorimetría (Primavera, Verano, Otoño, Invierno)
- **PRENDA**: Catálogo de prendas con atributos
- **CONJUNTO**: Outfits generados y guardados
- **CARRITO**: Sistema de carrito de compras con validación de stock
- **INVENTARIO**: Stock y precios por prenda y talla
- **ASESOR**: Profesionales de estilo
- **CONSULTA**: Sesiones de asesoría

Esquema en: `lib/db/schema.ts`

### Comandos de Drizzle

\`\`\`bash
# Generar migraciones desde el esquema
npm run db:generate

# Aplicar cambios a la base de datos
npm run db:push

# Abrir Drizzle Studio (GUI para ver/editar datos)
npm run db:studio
\`\`\`

### Server Actions (Controladores)

Todas las operaciones de base de datos están en Server Actions:

- `lib/db/cliente-queries.ts` - Gestión de clientes y colorimetría
- `lib/db/carrito-queries.ts` - Carrito de compras
- `lib/db/prenda-queries.ts` - Catálogo de productos
- `lib/db/conjunto-queries.ts` - Outfits y lookbook

Guía completa en: `DRIZZLE_GUIDE.md`

## Estructura del Proyecto



```plaintext
app/
├── page.tsx                          # Landing page
├── login/                            # Autenticación
├── register/
├── onboarding/                       # Proceso de onboarding
└── dashboard/
    ├── page.tsx                      # Dashboard principal
    ├── profile/                      # Gestión de perfil
    ├── generator/                    # Generador de outfits
    ├── daily/                        # Outfit del día
    ├── shop/                         # Tienda
    ├── cart/                         # Carrito de compras
    ├── lookbook/                     # Lookbook personal
    └── advisors/                     # Sistema de asesores

components/
├── auth/                             # Componentes de autenticación
├── dashboard/                        # Componentes del dashboard
├── generator/                        # Componentes del generador
├── shop/                            # Componentes de tienda
├── lookbook/                        # Componentes de lookbook
└── advisors/                        # Componentes de asesores

lib/
├── db/
│   ├── schema.ts                    # Esquema Drizzle completo
│   ├── index.ts                     # Cliente de base de datos
│   ├── cliente-queries.ts           # Controladores de cliente
│   ├── carrito-queries.ts           # Controladores de carrito
│   ├── prenda-queries.ts            # Controladores de prendas
│   └── conjunto-queries.ts          # Controladores de conjuntos
├── supabase/
│   ├── client.ts                    # Cliente Supabase (browser)
│   └── server.ts                    # Cliente Supabase (server)
├── auth/
│   └── auth-actions.ts              # Acciones de autenticación
├── recommendation-engine.ts          # Motor de recomendaciones
└── recommendation-engine-v2.ts       # Motor mejorado con DB

scripts/
├── 01-create-tables-updated.sql     # Schema SQL con género y tallas
├── 02-insert-catalog-data.sql       # Datos de catálogo
└── 03-insert-sample-products.sql    # Productos de ejemplo

middleware.ts                         # Middleware de autenticación
drizzle.config.ts                    # Configuración de Drizzle
```

## Algoritmo de Recomendación

El motor de recomendaciones (`lib/recommendation-engine.ts`) utiliza un sistema de scoring multi-factor:

1. **Colorimetría (40%)**: Compara los colores de las prendas con la paleta personal del usuario
2. **Ocasión (25%)**: Evalúa si las prendas son apropiadas para la ocasión seleccionada
3. **Estilo (20%)**: Verifica alineación con las preferencias de estilo del usuario
4. **Temporada (15%)**: Considera la apropiabilidad climática y estacional

- `generateRecommendations()`: Genera múltiples recomendaciones de outfits
- `generateDailyRecommendation()`: Crea la recomendación del día basada en clima
- `suggestWardrobeEssentials()`: Sugiere prendas faltantes en el guardarropa
- `calculateColorimetryMatch()`: Calcula compatibilidad de colores
- `scoreOutfit()`: Puntúa un outfit completo con razones detalladas

## API Endpoints

### POST /api/recommendations

Genera recomendaciones de outfits personalizadas.

**Tipos de solicitud:**

1. **Recomendaciones personalizadas**
\`\`\`json
{
  "type": "custom",
  "occasion": "trabajo",
  "season": "primavera",
  "weather": "warm"
}
\`\`\`

2. **Outfit del día**
\`\`\`json
{
  "type": "daily",
  "season": "primavera",
  "weather": { "temp": 22, "condition": "soleado" }
}
\`\`\`

3. **Sugerencias de prendas esenciales**
\`\`\`json
{
  "type": "essentials"
}
\`\`\`

### Row Level Security (RLS)

El sistema implementa políticas RLS en Supabase para:
- Los clientes solo pueden ver/modificar sus propios datos
- Los asesores solo acceden a consultas asignadas
- Administradores tienen acceso completo

<img width="517" height="813" alt="StyleMatch_Home" src="https://github.com/user-attachments/assets/3049102c-f439-4fc6-8672-d68b66e85956" />
<img width="1295" height="813" alt="StyleMatch_Dashboard" src="https://github.com/user-attachments/assets/e129d85e-de17-4cb0-ac9b-7d5d98120e92" />
<img width="1019" height="813" alt="StyleMatch_Colorimetry" src="https://github.com/user-attachments/assets/2c80f326-5c8e-4021-bc6a-40f4f44ab65e" />
<img width="1169" height="806" alt="StyleMatch_generator" src="https://github.com/user-attachments/assets/fe931c49-6fd2-4138-913c-04cfc8321cee" />

Construido con Next.js, React, Drizzle ORM
