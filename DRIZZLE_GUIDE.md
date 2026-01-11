# Guía de Uso de Drizzle ORM en StyleMatch

## Introducción

Este proyecto usa Drizzle ORM para gestionar la base de datos PostgreSQL de manera type-safe y eficiente.

## Estructura de Archivos

### `lib/db/schema.ts`
Contiene todas las definiciones de tablas y relaciones. Cada tabla se define usando los helpers de Drizzle.

### `lib/db/index.ts`
Cliente de Drizzle configurado con la conexión a PostgreSQL.

### `lib/db/*-queries.ts`
Server Actions que encapsulan las operaciones de base de datos.

## Ejemplos de Uso

### Consultas Básicas

\`\`\`typescript
import { db } from '@/lib/db';
import { cliente } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';

// SELECT
const users = await db.select().from(cliente);

// SELECT con WHERE
const user = await db
  .select()
  .from(cliente)
  .where(eq(cliente.idCliente, userId));

// INSERT
await db.insert(cliente).values({
  idCliente: newId,
  correo: 'usuario@ejemplo.com',
  nombre: 'Juan',
  apellidoPaterno: 'Pérez',
});

// UPDATE
await db
  .update(cliente)
  .set({ nombre: 'Juan Carlos' })
  .where(eq(cliente.idCliente, userId));

// DELETE
await db
  .delete(cliente)
  .where(eq(cliente.idCliente, userId));
\`\`\`

### Joins

\`\`\`typescript
// INNER JOIN
const result = await db
  .select({
    cliente: cliente.nombre,
    estacion: estacion.nombre,
  })
  .from(colorimetria)
  .innerJoin(cliente, eq(colorimetria.idCliente, cliente.idCliente))
  .innerJoin(estacion, eq(colorimetria.idEstacion, estacion.idEstacion))
  .where(eq(colorimetria.esActual, true));
\`\`\`

### Agregaciones

\`\`\`typescript
import { sql } from 'drizzle-orm';

const total = await db
  .select({ 
    count: sql<number>`cast(count(*) as integer)`,
    sum: sql<number>`cast(sum(${inventario.precio}) as numeric)`
  })
  .from(inventario);
\`\`\`

### Transacciones

\`\`\`typescript
await db.transaction(async (tx) => {
  // Crear conjunto
  const conjunto = await tx
    .insert(conjunto)
    .values({ ... })
    .returning();

  // Agregar prendas
  await tx
    .insert(conjuntoPrenda)
    .values(prendas.map(p => ({
      idConjunto: conjunto[0].idConjunto,
      idPrenda: p.id,
    })));
});
\`\`\`

## Mejores Prácticas

### 1. Server Actions

Todas las operaciones de base de datos deben estar en Server Actions:

\`\`\`typescript
'use server';

export async function getCliente(id: string) {
  try {
    const result = await db
      .select()
      .from(cliente)
      .where(eq(cliente.idCliente, id));
    
    return result[0] || null;
  } catch (error) {
    console.error('[v0] Error:', error);
    throw new Error('Error al obtener cliente');
  }
}
\`\`\`

### 2. Type Safety

Drizzle infiere tipos automáticamente:

\`\`\`typescript
// Tipo inferido para inserción
type NewCliente = typeof cliente.$inferInsert;

// Tipo inferido para selección
type Cliente = typeof cliente.$inferSelect;
\`\`\`

### 3. Prepared Statements

Para queries repetitivas, usa prepared statements:

\`\`\`typescript
const getClienteById = db
  .select()
  .from(cliente)
  .where(eq(cliente.idCliente, placeholder('id')))
  .prepare('get_cliente_by_id');

// Uso
const result = await getClienteById.execute({ id: userId });
\`\`\`

### 4. Validación de Datos

Combina Drizzle con Zod para validación:

\`\`\`typescript
import { z } from 'zod';

const clienteSchema = z.object({
  correo: z.string().email(),
  nombre: z.string().min(1),
  apellidoPaterno: z.string().min(1),
  genero: z.enum(['Hombre', 'Mujer', 'No binario', 'Prefiero no decir']).optional(),
});

export async function createCliente(data: unknown) {
  const validated = clienteSchema.parse(data);
  return await db.insert(cliente).values(validated);
}
\`\`\`

## Comandos Útiles

\`\`\`bash
# Generar tipos y migraciones
npm run db:generate

# Aplicar cambios a la base de datos
npm run db:push

# Abrir Drizzle Studio (GUI)
npm run db:studio

# Ver el SQL generado en development
# Drizzle imprime automáticamente los queries
\`\`\`

## Debugging

Drizzle imprime los SQL queries en modo desarrollo:

\`\`\`typescript
import { db } from '@/lib/db';

// Habilitar logging
const result = await db
  .select()
  .from(cliente)
  .toSQL(); // Ver SQL generado

console.log(result.sql);
console.log(result.params);
\`\`\`

## Migración desde SQL Raw

Si tienes queries SQL existentes:

\`\`\`sql
-- SQL
SELECT c.nombre, col.nombre_estacion
FROM CLIENTE c
JOIN COLORIMETRIA col ON c.id_cliente = col.id_cliente;
\`\`\`

Convierte a Drizzle:

\`\`\`typescript
// Drizzle
const result = await db
  .select({
    nombre: cliente.nombre,
    estacion: colorimetria.idEstacion,
  })
  .from(cliente)
  .innerJoin(colorimetria, eq(cliente.idCliente, colorimetria.idCliente));
\`\`\`

## Recursos

- [Documentación de Drizzle](https://orm.drizzle.team/docs/overview)
- [Drizzle con Supabase](https://orm.drizzle.team/docs/get-started-postgresql)
- [Drizzle Studio](https://orm.drizzle.team/drizzle-studio/overview)
