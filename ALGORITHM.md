# Algoritmo de Recomendación de Outfits - StyleMatch

## Visión General

El algoritmo de recomendación de StyleMatch es un sistema inteligente que combina múltiples factores para generar recomendaciones de outfits altamente personalizadas. El sistema evalúa cada combinación posible de prendas y las puntúa según su compatibilidad con el perfil del usuario.

## Arquitectura del Sistema

### Entrada (Input)
- **Perfil del Usuario**: Colorimetría, tipo de cuerpo, preferencias de estilo, colores favoritos, presupuesto
- **Contexto**: Ocasión, temporada actual, clima
- **Inventario**: Catálogo de prendas disponibles

### Salida (Output)
- **Lista de Outfits**: Ordenados por score de compatibilidad (0-100)
- **Razones**: Explicación de por qué cada outfit funciona
- **Métricas**: Desglose de scores por categoría

## Sistema de Scoring Multi-Factor

El algoritmo utiliza un sistema ponderado donde cada factor contribuye al score total:

### 1. Colorimetría (40% del score)

**Objetivo**: Asegurar que los colores de las prendas complementen el tono de piel del usuario.

**Proceso**:
\`\`\`typescript
1. Obtener la paleta de colores del usuario según su tipo de colorimetría
2. Para cada prenda en el outfit:
   - Comparar los colores de la prenda con la paleta del usuario
   - Usar conversión RGB y distancia euclidiana para medir similitud
   - Colores con distancia < 100 en espacio RGB se consideran compatibles
3. Calcular porcentaje de colores compatibles
4. Multiplicar por 0.4 para obtener la contribución al score total
\`\`\`

**Paletas Definidas**:
- **Primavera**: Colores cálidos, brillantes (dorado, coral, turquesa)
- **Verano**: Colores fríos, suaves (lavanda, rosa, azul claro)
- **Otoño**: Colores cálidos, profundos (café, mostaza, verde bosque)
- **Invierno**: Colores fríos, intensos (negro, blanco, rojo puro, azul real)

**Razones generadas**:
- 80-100%: "Colores perfectamente alineados con tu paleta personal"
- 60-80%: "Buenos colores para tu tipo de colorimetría"

### 2. Ocasión y Contexto (25% del score)

**Objetivo**: Verificar que el outfit sea apropiado para la ocasión específica.

**Proceso**:
\`\`\`typescript
1. Contar cuántas prendas del outfit están etiquetadas para la ocasión deseada
2. Calcular porcentaje: (prendas_compatibles / total_prendas)
3. Multiplicar por 25 para obtener la contribución al score
\`\`\`

**Ocasiones soportadas**:
- Trabajo, Casual, Formal, Fiesta, Deporte, Playa

**Razones generadas**:
- >80%: "Perfecto para [ocasión]"

### 3. Preferencias de Estilo (20% del score)

**Objetivo**: Alinear el outfit con los estilos preferidos del usuario.

**Proceso**:
\`\`\`typescript
1. Comparar los estilos de cada prenda con las preferencias del usuario
2. Contar matches de estilo
3. Calcular porcentaje y multiplicar por 0.2
\`\`\`

**Estilos soportados**:
- Casual, Elegante, Deportivo, Bohemio, Minimalista, Clásico

**Razones generadas**:
- >70%: "Se alinea con tu estilo personal"

### 4. Clima y Temporada (15% del score)

**Objetivo**: Asegurar que el outfit sea apropiado para las condiciones climáticas.

**Proceso**:
\`\`\`typescript
1. Verificar si las prendas están etiquetadas para la temporada actual
2. Temporada exacta = 100% match
3. Temporada compatible = 60% match (primavera-verano, otoño-invierno)
4. Temporada incompatible = 20% match
5. Multiplicar por 0.15 para obtener contribución
\`\`\`

**Razones generadas**:
- >80%: "Ideal para la temporada de [temporada]"

## Validaciones de Outfit

Además del scoring, el algoritmo aplica validaciones para asegurar coherencia:

### 1. Outfit Completo
\`\`\`typescript
Debe incluir al menos:
- 1 prenda superior (o abrigo)
- 1 prenda inferior
- 1 calzado
\`\`\`

### 2. Compatibilidad de Formalidad
\`\`\`typescript
Las prendas no deben tener más de 2 niveles de diferencia en formalidad
Escala: 1 (muy casual) → 5 (muy formal)

Ejemplo válido: Jeans (2) + Blazer (4) = diferencia de 2 ✓
Ejemplo inválido: Jeans (2) + Esmoquin (5) = diferencia de 3 ✗
\`\`\`

## Generación de Combinaciones

### Algoritmo de Combinación
\`\`\`typescript
1. Agrupar prendas por categoría:
   - Superiores
   - Inferiores
   - Calzado
   - Abrigos
   - Accesorios

2. Generar combinaciones base (top + bottom + shoes)

3. Para cada combinación base válida:
   - Verificar compatibilidad de formalidad
   - Opcionalmente agregar abrigo
   - Opcionalmente agregar hasta 2 accesorios

4. Limitar a máximo 50-100 combinaciones para optimizar rendimiento
\`\`\`

## Funciones Especializadas

### 1. Recomendación Diaria
\`\`\`typescript
generateDailyRecommendation(inventory, userProfile, weather, season)

Proceso:
1. Filtrar inventario según temperatura:
   - < 15°C: Prendas de otoño/invierno + abrigos
   - > 25°C: Prendas de primavera/verano
2. Ajustar según condición climática (lluvioso, nevado, etc.)
3. Generar recomendaciones con ocasión "casual"
4. Retornar el outfit con mayor score
\`\`\`

### 2. Sugerencias de Prendas Esenciales
\`\`\`typescript
suggestWardrobeEssentials(currentInventory, userProfile)

Analiza:
- Categorías faltantes o insuficientes
- Cobertura de estilos preferidos
- Cobertura de ocasiones frecuentes

Retorna lista priorizada:
- Alta prioridad: Prendas básicas faltantes
- Media prioridad: Prendas de estilo/ocasión
- Baja prioridad: Prendas complementarias
\`\`\`

## Comparación de Colores

### Algoritmo de Similitud
\`\`\`typescript
1. Convertir colores HEX a RGB
2. Calcular distancia euclidiana:
   distance = √[(r₁-r₂)² + (g₁-g₂)² + (b₁-b₂)²]
3. Si distance < 100, considerar colores similares

Ejemplo:
Negro (#000000) vs Gris Oscuro (#1C1C1C)
distance = √[(0-28)² + (0-28)² + (0-28)²] ≈ 48 → Similar ✓

Negro (#000000) vs Blanco (#FFFFFF)
distance = √[(0-255)² + (0-255)² + (0-255)²] ≈ 441 → No similar ✗
\`\`\`

## Optimizaciones

### 1. Caché de Combinaciones
- Limitar generación a 50-100 combinaciones máximo
- Priorizar combinaciones con prendas populares

### 2. Early Stopping
- Detener generación si se encuentran 10+ outfits con >80% match

### 3. Filtrado Preventivo
- Aplicar filtros de presupuesto antes de generar combinaciones
- Excluir prendas fuera de temporada en recomendaciones diarias

## Escalabilidad Futura

### Mejoras Propuestas

1. **Machine Learning**
   - Aprender de las selecciones del usuario
   - Ajustar pesos dinámicamente
   - Predecir preferencias emergentes

2. **Análisis de Tendencias**
   - Integrar tendencias de moda actuales
   - Ajustar scores según popularidad

3. **Retroalimentación del Usuario**
   - Permitir ratings de outfits generados
   - Usar ratings para refinar el algoritmo
   - A/B testing de diferentes ponderaciones

4. **Contexto Extendido**
   - Considerar eventos en calendario
   - Analizar historial de uso de prendas
   - Sugerir combinaciones basadas en fotos

## Ejemplo de Score Completo

\`\`\`typescript
Outfit: Blazer Navy + Blusa Blanca + Pantalón Negro + Tacones Negro

Usuario: Colorimetría Invierno, Estilo Elegante, Ocasión: Trabajo

Colorimetría: 95% × 0.40 = 38 puntos
- Blazer navy: perfecto para invierno (100%)
- Blusa blanca: perfecto para invierno (100%)
- Pantalón negro: perfecto para invierno (100%)
- Tacones: perfecto para invierno (100%)

Ocasión: 100% × 0.25 = 25 puntos
- Todas las prendas apropiadas para trabajo

Estilo: 100% × 0.20 = 20 puntos
- Todas las prendas son elegantes/clásicas

Temporada: 75% × 0.15 = 11.25 puntos
- Apropiado para 3 de 4 temporadas

Score Total: 94.25 → 94%

Razones:
✓ Colores perfectamente alineados con tu paleta personal
✓ Perfecto para trabajo
✓ Se alinea con tu estilo personal
✓ Outfit completo y balanceado
✓ Nivel de formalidad consistente
\`\`\`

## Conclusión

El algoritmo de StyleMatch combina análisis técnico de color, comprensión de moda y preferencias personales para crear recomendaciones verdaderamente personalizadas. El sistema es extensible y puede adaptarse a diferentes mercados y preferencias culturales mediante la configuración de paletas, estilos y ocasiones.
