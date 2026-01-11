# Documentación del Esquema de Base de Datos

## Resumen

Esta base de datos está diseñada para un sistema de recomendaciones de moda personalizado que considera:
- Análisis de colorimetría personal
- Preferencias de estilo
- Gestión de inventario de prendas
- Sistema de recomendaciones inteligentes
- E-commerce integrado
- Consultas con asesores de imagen

## Tablas Principales

### 1. Gestión de Clientes

#### CLIENTE
Tabla principal que almacena información básica del cliente.
- Extiende `auth.users` de Supabase
- Campos: correo (único, validado con @), nombre, apellidos
- Relación 1:1 con auth.users mediante `id_cliente`

#### CLIENTE_ESTANDAR
Especialización para clientes gratuitos.
- Límite de 5 conjuntos por mes
- Contador mensual de conjuntos creados
- Se resetea automáticamente cada mes

#### CLIENTE_PREMIUM
Especialización para clientes de pago.
- Niveles: Básico (10/mes), Intermedio (20/mes), Avanzado (ilimitado)
- Sin límites en guardados o consultas

### 2. Sistema de Colorimetría

#### ESTACION
Categorías principales de colorimetría:
- Primavera
- Verano
- Otoño
- Invierno

#### SUBESTACION
Subcategorías que refinan el análisis:
- Cálido, Frío, Neutro
- Brillante, Suave
- Claro, Profundo

#### COLORIMETRIA
Análisis de colorimetría del cliente.
- Relaciona cliente con estación y subestación
- `es_actual`: Solo una colorimetría activa por cliente (manejado por trigger)
- Permite historial de evaluaciones

#### COLOR
Colores disponibles en el sistema.
- `codigo_hex`: Color en formato hexadecimal (#RRGGBB)
- `nombre`: Nombre descriptivo del color

#### COLOR_ESTACION / COLOR_SUBESTACION
Tablas intermedias que relacionan colores con análisis de colorimetría.

### 3. Catálogo de Prendas

#### TIPO_PRENDA
Categorías principales:
- Superior (blusas, camisas, suéteres)
- Inferior (pantalones, faldas)
- Calzado
- Accesorio

#### PRENDA
Catálogo de prendas disponibles.
- Incluye: nombre, descripción, color, tipo, marca
- `url_compra`: Link a tienda externa
- `imagen_url`: URL de la imagen del producto

#### INVENTARIO
Control de stock y precios.
- Clave compuesta: (id_prenda, talla)
- Permite diferentes precios por talla
- Actualización automática de fecha mediante trigger

#### ESTILO / TEMPORADA / OCASION
Atributos que clasifican las prendas:
- **Estilo**: Casual, Elegante, Deportivo, Bohemio, etc.
- **Temporada**: Primavera-Verano, Otoño-Invierno, Todo el año
- **Ocasión**: Trabajo, Casual Diario, Formal, etc.

#### PRENDA_ESTILO / PRENDA_TEMPORADA / PRENDA_OCASION
Tablas intermedias N:M que permiten a cada prenda tener múltiples atributos.

### 4. Sistema de Conjuntos

#### CONJUNTO
Combinación de prendas creada para un cliente.
- Campos: nombre, fecha_creación, es_favorito, guardado
- Referencias a temporada, ocasión y estilo
- `retroalimentacion`: Comentarios del cliente

#### CONJUNTO_PRENDA
Tabla intermedia que relaciona conjuntos con prendas.
- Asegura que no hay duplicados de tipo de prenda (Superior, Inferior, Calzado, Accesorio)

### 5. Sistema de Recomendaciones

#### PREFERENCIA_CLIENTE
Preferencias guardadas del cliente.
- Color favorito, estilo favorito, ocasión favorita, temporada favorita
- Se actualiza con cada interacción

#### RECOMENDACION
Recomendaciones generadas por el algoritmo.
- `confianza`: Score de 0 a 1 sobre qué tan buena es la recomendación
- `justificacion`: Explicación textual de por qué se recomienda
- `vista` y `aceptada`: Tracking de interacción del usuario

#### INTERACCION
Registro de todas las acciones del cliente.
- Tipos: vista, like, favorito, guardar, compra
- Permite aprendizaje del sistema

### 6. E-Commerce

#### CARRITO
Carrito de compras del cliente.
- Estados: PENDIENTE, COMPRADO, CANCELADO
- Un cliente puede tener múltiples carritos históricos

#### CARRITO_PRENDA
Items dentro del carrito.
- Incluye: prenda, talla, cantidad
- Clave compuesta para evitar duplicados

#### PEDIDO
Orden de compra procesada.
- Estados: PENDIENTE, ENVIADO, ENTREGADO, CANCELADO
- Almacena total, dirección de envío y método de pago

#### PEDIDO_PRENDA
Detalles de cada producto en un pedido.
- Guarda `precio_unitario` para mantener histórico correcto

### 7. Asesores de Imagen

#### ASESOR
Profesionales disponibles para consultas.
- Información: biografía, especialidades, años de experiencia
- `calificacion`: Promedio calculado automáticamente (trigger)
- `total_sesiones`: Contador automático
- `disponible`: Control de disponibilidad

#### CONSULTA
Sesiones programadas entre cliente y asesor.
- Tipos: video, chat, presencial
- Estados: programada, completada, cancelada
- `calificacion` y `resena`: Feedback del cliente (actualiza rating del asesor)

#### LOOKBOOK_ASESOR
Conjuntos creados por asesores para clientes específicos.
- Permite a asesores enviar recomendaciones personalizadas
- `notas_asesor`: Explicación del conjunto

### 8. Sistema de Roles

#### ROL
Roles disponibles en el sistema:
- administrador: Control total
- asesor: Puede crear conjuntos para clientes
- cliente: Usuario estándar

#### USUARIO_ROL
Tabla intermedia para asignar roles a usuarios.
- Un usuario puede tener múltiples roles

## Triggers y Automatizaciones

### 1. actualizar_colorimetria_actual
Asegura que solo una colorimetría esté activa por cliente.
- Se ejecuta AFTER INSERT OR UPDATE en COLORIMETRIA
- Desactiva todas las demás colorimetrías del cliente

### 2. actualizar_fecha_inventario
Actualiza automáticamente `fecha_actualizacion` en INVENTARIO.
- Se ejecuta BEFORE UPDATE

### 3. actualizar_calificacion_asesor
Recalcula el rating promedio del asesor.
- Se ejecuta AFTER UPDATE en CONSULTA
- Solo cuando el estado es 'completada' y hay calificación
- Incrementa `total_sesiones`

### 4. resetear_contador_mensual
Función para resetear `conjuntos_creados_mes` en CLIENTE_ESTANDAR.
- Debe ejecutarse mediante un cron job mensual

## Algoritmo de Recomendaciones

El sistema usa un algoritmo ponderado para generar recomendaciones:

### Ponderación:
1. **Colorimetría (40%)**: Coincidencia con paleta personal
2. **Ocasión (25%)**: Apropiado para el evento
3. **Estilo (20%)**: Coherencia estilística
4. **Temporada (15%)**: Apropiado para el clima

### Proceso:
1. Obtener todas las prendas que coincidan con filtros básicos
2. Generar combinaciones de Superior + Inferior + Calzado + Accesorio (opcional)
3. Calcular score de compatibilidad para cada combinación
4. Filtrar combinaciones con score >= 60%
5. Ordenar por score y retornar las mejores N recomendaciones
6. Guardar en tabla RECOMENDACION con justificación

### Factores Adicionales:
- Colores neutros (Negro, Blanco, Gris, Beige) son universalmente compatibles
- Estilos tienen compatibilidad entre sí (ej: Casual + Deportivo)
- Temporada "Todo el año" es siempre compatible
- Prendas versátiles tienen score intermedio en ocasiones no específicas

## Índices para Performance

Índices creados para optimizar queries frecuentes:
- Búsqueda de prendas por tipo, color, estilo
- Consultas de conjuntos por cliente
- Carritos activos por cliente
- Consultas programadas por asesor/cliente
- Colorimetría actual por cliente

## Mejores Prácticas de Uso

### Para Clientes:
1. Completar análisis de colorimetría en onboarding
2. Definir preferencias de estilo
3. Generar conjuntos según ocasiones frecuentes
4. Guardar favoritos para acceso rápido

### Para Asesores:
1. Mantener perfil actualizado con especialidades
2. Crear lookbooks personalizados para clientes
3. Solicitar feedback después de consultas

### Para Administradores:
1. Mantener catálogo de prendas actualizado
2. Revisar y aprobar nuevos asesores
3. Ejecutar reseteo mensual de contadores
4. Monitorear stock de inventario

## Seguridad

### Row Level Security (RLS)
Implementar políticas de RLS en Supabase:

\`\`\`sql
-- Clientes solo ven su propia información
ALTER TABLE CLIENTE ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Clients can view own data" ON CLIENTE
  FOR SELECT USING (auth.uid() = id_cliente);

-- Similar para CONJUNTO, CARRITO, CONSULTA, etc.
\`\`\`

### Validaciones
- Correos validados con CHECK constraint
- Colores en formato hexadecimal válido
- Límites de cantidad y precios no negativos
- Estados enum para evitar valores inválidos

## Escalabilidad

### Consideraciones Futuras:
1. **Particionamiento**: Separar datos históricos de PEDIDO e INTERACCION
2. **Caché**: Implementar Redis para recomendaciones frecuentes
3. **CDN**: Servir imágenes de prendas desde CDN
4. **Analytics**: Tabla separada para métricas y reporting
5. **Búsqueda**: Integrar búsqueda full-text para prendas

## Diagramas

### Flujo de Usuario Nuevo:
1. Registro → CLIENTE + CLIENTE_ESTANDAR
2. Onboarding → COLORIMETRIA + PREFERENCIA_CLIENTE
3. Explorar → INTERACCION (vista)
4. Generar Outfit → CONJUNTO + CONJUNTO_PRENDA
5. Comprar → CARRITO → PEDIDO

### Flujo de Recomendación:
1. Cliente selecciona criterios (ocasión, estilo, temporada)
2. Sistema filtra prendas compatibles con colorimetría
3. Genera combinaciones y calcula scores
4. Guarda en RECOMENDACION con justificación
5. Cliente acepta/rechaza (actualiza INTERACCION)
6. Sistema aprende de preferencias

---

**Última actualización**: 2024
**Versión del esquema**: 1.0
**Contacto**: admin@styleMatch.com
