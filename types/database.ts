export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

// Tipos para el esquema actualizado
export interface Cliente {
  id_cliente: string
  correo: string
  nombre: string
  apellido_paterno: string
  apellido_materno: string | null
  fecha_registro: string
}

export interface Estacion {
  id_estacion: number
  nombre: string
}

export interface Subestacion {
  id_subestacion: number
  nombre: string
}

export interface Colorimetria {
  id_colorimetria: number
  id_cliente: string
  id_estacion: number
  id_subestacion: number
  fecha_evaluacion: string
  es_actual: boolean
}

export interface ClienteEstandar {
  id_cliente: string
  fecha_suscripcion: string
  limite_conjuntos_mes: number
  conjuntos_creados_mes: number
}

export interface ClientePremium {
  id_cliente: string
  fecha_suscripcion: string
  nivel: "Básico" | "Intermedio" | "Avanzado"
}

export interface Color {
  id_color: number
  codigo_hex: string
  nombre: string
}

export interface TipoPrenda {
  id_tipo_prenda: number
  tipo: "Superior" | "Inferior" | "Calzado" | "Accesorio"
}

export interface Prenda {
  id_prenda: number
  nombre: string
  descripcion: string | null
  id_color: number
  id_tipo_prenda: number
  marca: string | null
  url_compra: string | null
  imagen_url: string | null
  fecha_agregado: string
}

export interface Estilo {
  id_estilo: number
  nombre: string
}

export interface Temporada {
  id_temporada: number
  nombre: string
}

export interface Ocasion {
  id_ocasion: number
  nombre: string
  nivel_formalidad: string | null
}

export interface Conjunto {
  id_conjunto: number
  id_cliente: string
  nombre: string | null
  fecha_creacion: string
  retroalimentacion: string | null
  es_favorito: boolean
  guardado: boolean
  id_temporada: number | null
  id_ocasion: number | null
  id_estilo: number | null
}

export interface Inventario {
  id_prenda: number
  talla: string
  stock: number
  precio: number
  fecha_actualizacion: string
}

export interface Carrito {
  id_carrito: number
  id_cliente: string
  fecha_creacion: string
  estado: "PENDIENTE" | "COMPRADO" | "CANCELADO"
}

export interface CarritoPrenda {
  id_carrito: number
  id_prenda: number
  talla: string
  cantidad: number
}

export interface Pedido {
  id_pedido: number
  id_cliente: string
  fecha_pedido: string
  estado: "PENDIENTE" | "ENVIADO" | "ENTREGADO" | "CANCELADO"
  total: number
  direccion_envio: string | null
  metodo_pago: string | null
}

export interface Asesor {
  id_asesor: string
  nombre_completo: string
  correo: string
  telefono: string | null
  biografia: string | null
  especialidades: string[]
  anos_experiencia: number | null
  calificacion: number
  total_sesiones: number
  precio_sesion: number
  avatar_url: string | null
  disponible: boolean
  idiomas: string[]
  ubicacion: string | null
  fecha_registro: string
}

export interface Consulta {
  id_consulta: number
  id_cliente: string
  id_asesor: string
  tipo_consulta: "video" | "chat" | "presencial"
  fecha_programada: string
  duracion_minutos: number
  estado: "programada" | "completada" | "cancelada"
  notas: string | null
  calificacion: number | null
  resena: string | null
  fecha_creacion: string
}

export interface Interaccion {
  id_interaccion: number
  id_cliente: string
  id_prenda: number | null
  id_conjunto: number | null
  tipo_interaccion: "vista" | "like" | "favorito" | "guardar" | "compra"
  fecha_interaccion: string
}

export interface PreferenciaCliente {
  id_cliente: string
  color_favorito: number | null
  estilo_favorito: number | null
  ocasion_favorita: number | null
  temporada_favorita: number | null
  fecha_actualizacion: string
}

export interface Recomendacion {
  id_recomendacion: number
  id_cliente: string
  id_conjunto: number
  fecha_recomendacion: string
  confianza: number | null
  justificacion: string | null
  vista: boolean
  aceptada: boolean
}

// Tipos extendidos con relaciones
export interface PrendaCompleta extends Prenda {
  color: Color
  tipo_prenda: TipoPrenda
  estilos: Estilo[]
  temporadas: Temporada[]
  ocasiones: Ocasion[]
  inventario: Inventario[]
}

export interface ConjuntoCompleto extends Conjunto {
  prendas: PrendaCompleta[]
  temporada: Temporada | null
  ocasion: Ocasion | null
  estilo: Estilo | null
}

export interface ClienteCompleto extends Cliente {
  colorimetria: Colorimetria & {
    estacion: Estacion
    subestacion: Subestacion
  }
  tipo_cliente: ClienteEstandar | ClientePremium | null
  preferencias: PreferenciaCliente | null
}

export interface AsesorCompleto extends Asesor {
  resenas: {
    calificacion: number
    resena: string
    fecha: string
    cliente_nombre: string
  }[]
}

// Tipos de respuesta para la API
export interface ApiResponse<T> {
  data?: T
  error?: string
  success: boolean
}
