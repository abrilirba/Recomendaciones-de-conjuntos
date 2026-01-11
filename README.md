# StyleMatch - Plataforma de Recomendaciones de Moda

StyleMatch es una aplicación completa de recomendaciones de moda personalizada que utiliza análisis de colorimetría, preferencias de estilo y algoritmos inteligentes para generar outfits perfectos.

## Características Principales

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

## Variables de Entorno Requeridas

Para que la aplicación funcione correctamente, necesitas configurar las siguientes variables de entorno:

### Obligatorias

1. **NEXT_PUBLIC_SUPABASE_URL**
   - URL de tu proyecto Supabase
   - Ejemplo: `https://tuproyecto.supabase.co`
   - Encuéntrala en: Supabase Dashboard → Settings → API → Project URL

2. **NEXT_PUBLIC_SUPABASE_ANON_KEY**
   - Clave pública (anon key) de Supabase
   - Es segura para uso en el cliente
   - Encuéntrala en: Supabase Dashboard → Settings → API → anon/public key

3. **DATABASE_URL**
   - URL de conexión a la base de datos PostgreSQL
   - Formato: `postgresql://user:password@host:port/database`
   - Para Supabase: Dashboard → Settings → Database → Connection string (Direct)

### Opcionales

4. **NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL**
   - URL de redirección para desarrollo local
   - Ejemplo: `http://localhost:3000/dashboard`

5. **NEXT_PUBLIC_SITE_URL**
   - URL base en producción
   - Ejemplo: `https://tudominio.com`

### Configuración en v0

Agrega estas variables desde la sección **"Vars"** del sidebar en la interfaz de v0.

### Configuración en Vercel

Al desplegar en Vercel, configúralas en: Project Settings → Environment Variables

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

Ver esquema detallado en: `lib/db/schema.ts`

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

Ver guía completa en: `DRIZZLE_GUIDE.md`

## Estructura del Proyecto

\`\`\`plaintext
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
\`\`\`

## Algoritmo de Recomendación

El motor de recomendaciones (`lib/recommendation-engine.ts`) utiliza un sistema de scoring multi-factor:

### Factores de Análisis

1. **Colorimetría (40%)**: Compara los colores de las prendas con la paleta personal del usuario
2. **Ocasión (25%)**: Evalúa si las prendas son apropiadas para la ocasión seleccionada
3. **Estilo (20%)**: Verifica alineación con las preferencias de estilo del usuario
4. **Temporada (15%)**: Considera la apropiabilidad climática y estacional

### Funciones Principales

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

## Próximos Pasos para Producción

### 1. Integración con Supabase
- Configurar autenticación con Supabase Auth
- Crear esquema de base de datos para usuarios, outfits, productos
- Implementar Row Level Security (RLS)
- Migrar de datos mock a datos reales

### 2. Sistema de Pagos
- Integrar Stripe para procesamiento de pagos
- Implementar checkout completo
- Sistema de órdenes y seguimiento

### 3. Imágenes y Media
- Configurar Vercel Blob para almacenamiento de imágenes
- Subir catálogo real de productos
- Optimización de imágenes

### 4. Funcionalidades Adicionales
- Sistema de notificaciones
- Chat en tiempo real con asesores
- Análisis de colorimetría con IA (usando cámara)
- Integración con APIs de clima
- Compartir en redes sociales

### 5. Optimizaciones
- SEO y meta tags
- Analytics y tracking
- Testing automatizado
- Caché y optimización de rendimiento

## Inicio Rápido

### Para Desarrollo

1. **Configurar Variables de Entorno**
   - Agrega las variables requeridas en la sección "Vars" de v0
   - O crea un archivo `.env.local` con las variables

2. **Ejecutar Scripts SQL** (opcional)
   - Los scripts en `scripts/` crean el esquema completo
   - Desde v0, puedes ejecutarlos directamente
   - O ejecútalos desde Supabase SQL Editor

3. **Generar y Aplicar Migraciones**
\`\`\`bash
npm run db:generate
npm run db:push
\`\`\`

4. **Explorar con Drizzle Studio**
\`\`\`bash
npm run db:studio
\`\`\`

### Para Producción

1. Conecta tu proyecto de Supabase
2. Configura las variables de entorno en Vercel
3. Despliega desde v0 con el botón "Publish"
4. Ejecuta las migraciones de base de datos

## Características de Seguridad

### Row Level Security (RLS)

El sistema implementa políticas RLS en Supabase para:
- Los clientes solo pueden ver/modificar sus propios datos
- Los asesores solo acceden a consultas asignadas
- Administradores tienen acceso completo

### Validación de Stock

El carrito de compras valida:
- Disponibilidad de stock en tiempo real
- Cantidades máximas por producto
- Precios actualizados desde inventario

### Autenticación Segura

- Tokens JWT gestionados por Supabase
- Refresh automático de sesiones
- Middleware de protección de rutas
- Cookies HTTP-only para mayor seguridad

## Datos de Prueba

El sistema incluye scripts SQL para poblar:
- Estaciones y subestaciones de colorimetría
- Catálogo de colores (100+ colores)
- Estilos, temporadas y ocasiones
- Productos de ejemplo (20+ prendas)
- Asesores de muestra

---

Construido con Next.js, React, Drizzle ORM y el poder de la IA para recomendaciones personalizadas.
# Recomendaciones-de-conjuntos
# Recomendaciones-de-conjuntos
# Recomendaciones-de-conjuntos
