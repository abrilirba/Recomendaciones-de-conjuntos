# Configuración de Variables de Entorno - StyleMatch

Esta guía te ayudará a configurar todas las variables de entorno necesarias para que StyleMatch funcione correctamente.

## Variables Requeridas

### 1. NEXT_PUBLIC_SUPABASE_URL

**Descripción**: URL de tu proyecto de Supabase

**Dónde encontrarla**:
1. Ve a [supabase.com](https://supabase.com)
2. Selecciona tu proyecto
3. Ve a Settings → API
4. Copia la URL del proyecto

**Formato**: `https://tuproyecto.supabase.co`

**Uso**: Cliente de Supabase (browser y server)

---

### 2. NEXT_PUBLIC_SUPABASE_ANON_KEY

**Descripción**: Clave pública de Supabase (segura para el cliente)

**Dónde encontrarla**:
1. Settings → API en tu proyecto de Supabase
2. En "Project API keys"
3. Copia la clave `anon` / `public`

**Formato**: Una cadena larga como `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

**Uso**: Autenticación y operaciones del cliente

---

### 3. DATABASE_URL

**Descripción**: URL de conexión directa a PostgreSQL

**Dónde encontrarla**:
1. Settings → Database en tu proyecto de Supabase
2. En "Connection string"
3. Selecciona el modo "Transaction" o "Session"
4. Copia la cadena de conexión

**Formato**: `postgresql://postgres:[PASSWORD]@db.tuproyecto.supabase.co:5432/postgres`

**Nota importante**: 
- Reemplaza `[PASSWORD]` con tu contraseña de base de datos
- Esta variable NO debe tener el prefijo `NEXT_PUBLIC_` (es solo para el servidor)
- Para Drizzle ORM, usa el modo "Transaction" si está disponible

**Uso**: Drizzle ORM para consultas a la base de datos

---

### 4. NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL (Opcional)

**Descripción**: URL de redirección para desarrollo local después de confirmar email

**Valor recomendado**: `http://localhost:3000/dashboard`

**Cuándo usarla**: 
- Solo si necesitas verificación de email en desarrollo
- Útil para pruebas locales de autenticación

**Uso**: Redirección después de registro

---

### 5. NEXT_PUBLIC_SITE_URL (Opcional)

**Descripción**: URL base de tu sitio en producción

**Formato**: `https://tudominio.com` o `https://tu-proyecto.vercel.app`

**Cuándo usarla**:
- En producción para redirecciones
- Para links compartidos
- Para SEO y meta tags

---

## Configuración en v0

Para agregar estas variables en v0:

1. Abre el sidebar izquierdo en el chat
2. Haz clic en la pestaña **"Vars"**
3. Agrega cada variable con su nombre y valor exactos
4. Guarda los cambios

**Importante**: Las variables con prefijo `NEXT_PUBLIC_` son públicas y se exponen al cliente.

---

## Configuración en Vercel (Producción)

Si despliegas en Vercel:

1. Ve a tu proyecto en [vercel.com](https://vercel.com)
2. Settings → Environment Variables
3. Agrega cada variable:
   - Name: El nombre de la variable
   - Value: El valor correspondiente
   - Environments: Marca Production, Preview, Development según necesites
4. Redespliega tu proyecto

---

## Archivo .env.local (Desarrollo Local)

Si ejecutas el proyecto localmente fuera de v0, crea un archivo `.env.local`:

\`\`\`env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://tuproyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-anon-key-aqui

# Database (para Drizzle ORM)
DATABASE_URL=postgresql://postgres:tu-password@db.tuproyecto.supabase.co:5432/postgres

# Opcional
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000/dashboard
NEXT_PUBLIC_SITE_URL=http://localhost:3000
\`\`\`

**Nota**: Nunca subas este archivo a Git. Ya está en `.gitignore`.

---

## Verificar la Configuración

Para verificar que todo está configurado correctamente:

### En v0:
1. Las variables aparecen en la pestaña "Vars"
2. La app se carga sin errores de conexión
3. Puedes hacer login/register

### En Desarrollo Local:
\`\`\`bash
# Verifica que las variables están cargadas
npm run dev

# En la consola del navegador, verifica:
console.log(process.env.NEXT_PUBLIC_SUPABASE_URL)
\`\`\`

### En Producción:
1. El login/register funciona
2. No hay errores en los logs de Vercel
3. Las consultas a la base de datos funcionan

---

## Problemas Comunes

### Error: "Supabase client not initialized"
- **Solución**: Verifica que `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` estén configuradas

### Error: "Database connection failed"
- **Solución**: Verifica que `DATABASE_URL` sea correcta y tenga la contraseña correcta

### Error: "Invalid redirect URL"
- **Solución**: Agrega la URL de redirección en Supabase Dashboard → Authentication → URL Configuration

### Las variables no se actualizan
- **Solución**: En v0, guarda los cambios en "Vars" y recarga la preview

---

## Seguridad

### Variables Públicas (NEXT_PUBLIC_*)
- Se exponen al navegador
- Solo usa para información no sensible
- Ejemplo: URLs, claves públicas

### Variables Privadas (sin NEXT_PUBLIC_)
- Solo disponibles en el servidor
- Usa para: contraseñas, claves secretas, tokens privados
- Ejemplo: DATABASE_URL, claves de API privadas

---

## Recursos Adicionales

- [Documentación de Supabase](https://supabase.com/docs)
- [Variables de Entorno en Next.js](https://nextjs.org/docs/app/building-your-application/configuring/environment-variables)
- [Despliegue en Vercel](https://vercel.com/docs/environment-variables)

---

¿Necesitas ayuda? Contacta al equipo de soporte de StyleMatch.
