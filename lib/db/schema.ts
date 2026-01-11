import {
  pgTable,
  uuid,
  varchar,
  text,
  timestamp,
  boolean,
  integer,
  serial,
  decimal,
  pgEnum,
  index,
  primaryKey,
} from "drizzle-orm/pg-core"
import { relations } from "drizzle-orm"

// =============== ENUMS ===================
export const generoEnum = pgEnum("genero", ["Hombre", "Mujer", "No binario", "Prefiero no decir"])
export const nivelPremiumEnum = pgEnum("nivel_premium", ["Básico", "Intermedio", "Avanzado"])
export const tipoPrendaEnum = pgEnum("tipo_prenda", ["Superior", "Inferior", "Calzado", "Accesorio"])
export const tipoInteraccionEnum = pgEnum("tipo_interaccion", ["vista", "like", "favorito", "guardar", "compra"])
export const estadoCarritoEnum = pgEnum("estado_carrito", ["PENDIENTE", "COMPRADO", "CANCELADO"])
export const estadoPedidoEnum = pgEnum("estado_pedido", ["PENDIENTE", "ENVIADO", "ENTREGADO", "CANCELADO"])
export const tipoConsultaEnum = pgEnum("tipo_consulta", ["video", "chat", "presencial"])
export const estadoConsultaEnum = pgEnum("estado_consulta", ["programada", "completada", "cancelada"])
export const rolEnum = pgEnum("rol", ["administrador", "asesor", "cliente"])

// =============== CLIENTE Y COLORIMETRÍA ===================

export const cliente = pgTable(
  "CLIENTE",
  {
    idCliente: uuid("id_cliente").primaryKey(),
    correo: varchar("correo", { length: 255 }).notNull().unique(),
    nombre: varchar("nombre", { length: 100 }).notNull(),
    apellidoPaterno: varchar("apellido_paterno", { length: 100 }).notNull(),
    apellidoMaterno: varchar("apellido_materno", { length: 100 }),
    genero: generoEnum("genero"),
    tallaSuper: varchar("talla_superior", { length: 20 }),
    tallaInferior: varchar("talla_inferior", { length: 20 }),
    tallaCalzado: varchar("talla_calzado", { length: 20 }),
    fechaRegistro: timestamp("fecha_registro").notNull().defaultNow(),
  },
  (table) => ({
    correoIdx: index("idx_cliente_correo").on(table.correo),
  }),
)

export const estacion = pgTable("ESTACION", {
  idEstacion: serial("id_estacion").primaryKey(),
  nombre: varchar("nombre", { length: 50 }).notNull().unique(),
})

export const subestacion = pgTable("SUBESTACION", {
  idSubestacion: serial("id_subestacion").primaryKey(),
  nombre: varchar("nombre", { length: 50 }).notNull().unique(),
})

export const colorimetria = pgTable(
  "COLORIMETRIA",
  {
    idColorimetria: serial("id_colorimetria").primaryKey(),
    idCliente: uuid("id_cliente")
      .notNull()
      .references(() => cliente.idCliente, { onDelete: "cascade" }),
    idEstacion: integer("id_estacion")
      .notNull()
      .references(() => estacion.idEstacion),
    idSubestacion: integer("id_subestacion")
      .notNull()
      .references(() => subestacion.idSubestacion),
    fechaEvaluacion: timestamp("fecha_evaluacion").notNull().defaultNow(),
    esActual: boolean("es_actual").notNull().default(true),
  },
  (table) => ({
    clienteIdx: index("idx_colorimetria_cliente").on(table.idCliente),
    actualIdx: index("idx_colorimetria_actual").on(table.idCliente, table.esActual),
  }),
)

// ========== ESPECIALIZACIÓN DE CLIENTES ===================

export const clienteEstandar = pgTable("CLIENTE_ESTANDAR", {
  idCliente: uuid("id_cliente")
    .primaryKey()
    .references(() => cliente.idCliente, { onDelete: "cascade" }),
  fechaSuscripcion: timestamp("fecha_suscripcion", { mode: "date" }).notNull().defaultNow(),
  limiteConjuntosMes: integer("limite_conjuntos_mes").notNull().default(5),
  conjuntosCreadosMes: integer("conjuntos_creados_mes").notNull().default(0),
})

export const clientePremium = pgTable("CLIENTE_PREMIUM", {
  idCliente: uuid("id_cliente")
    .primaryKey()
    .references(() => cliente.idCliente, { onDelete: "cascade" }),
  fechaSuscripcion: timestamp("fecha_suscripcion", { mode: "date" }).notNull().defaultNow(),
  nivel: nivelPremiumEnum("nivel").notNull().default("Básico"),
})

// ================= PRENDAS Y ATRIBUTOS ====================

export const color = pgTable("COLOR", {
  idColor: serial("id_color").primaryKey(),
  codigoHex: varchar("codigo_hex", { length: 7 }).notNull().unique(),
  nombre: varchar("nombre", { length: 50 }).notNull(),
})

export const tipoPrenda = pgTable("TIPO_PRENDA", {
  idTipoPrenda: serial("id_tipo_prenda").primaryKey(),
  tipo: tipoPrendaEnum("tipo").notNull().unique(),
})

export const prenda = pgTable(
  "PRENDA",
  {
    idPrenda: serial("id_prenda").primaryKey(),
    nombre: varchar("nombre", { length: 100 }).notNull(),
    descripcion: text("descripcion"),
    idColor: integer("id_color")
      .notNull()
      .references(() => color.idColor),
    idTipoPrenda: integer("id_tipo_prenda")
      .notNull()
      .references(() => tipoPrenda.idTipoPrenda),
    marca: varchar("marca", { length: 100 }),
    urlCompra: varchar("url_compra", { length: 500 }),
    imagenUrl: varchar("imagen_url", { length: 500 }),
    fechaAgregado: timestamp("fecha_agregado").notNull().defaultNow(),
  },
  (table) => ({
    tipoIdx: index("idx_prenda_tipo").on(table.idTipoPrenda),
    colorIdx: index("idx_prenda_color").on(table.idColor),
  }),
)

export const colorEstacion = pgTable(
  "COLOR_ESTACION",
  {
    idColor: integer("id_color")
      .notNull()
      .references(() => color.idColor),
    idEstacion: integer("id_estacion")
      .notNull()
      .references(() => estacion.idEstacion),
  },
  (table) => ({
    pk: primaryKey({ columns: [table.idColor, table.idEstacion] }),
  }),
)

export const colorSubestacion = pgTable(
  "COLOR_SUBESTACION",
  {
    idColor: integer("id_color")
      .notNull()
      .references(() => color.idColor),
    idSubestacion: integer("id_subestacion")
      .notNull()
      .references(() => subestacion.idSubestacion),
  },
  (table) => ({
    pk: primaryKey({ columns: [table.idColor, table.idSubestacion] }),
  }),
)

export const estilo = pgTable("ESTILO", {
  idEstilo: serial("id_estilo").primaryKey(),
  nombre: varchar("nombre", { length: 50 }).notNull().unique(),
})

export const temporada = pgTable("TEMPORADA", {
  idTemporada: serial("id_temporada").primaryKey(),
  nombre: varchar("nombre", { length: 50 }).notNull().unique(),
})

export const ocasion = pgTable("OCASION", {
  idOcasion: serial("id_ocasion").primaryKey(),
  nombre: varchar("nombre", { length: 100 }).notNull().unique(),
  nivelFormalidad: varchar("nivel_formalidad", { length: 50 }),
})

// ==================== CONJUNTO ============================

export const conjunto = pgTable(
  "CONJUNTO",
  {
    idConjunto: serial("id_conjunto").primaryKey(),
    idCliente: uuid("id_cliente")
      .notNull()
      .references(() => cliente.idCliente, { onDelete: "cascade" }),
    nombre: varchar("nombre", { length: 150 }),
    fechaCreacion: timestamp("fecha_creacion").notNull().defaultNow(),
    retroalimentacion: text("retroalimentacion"),
    esFavorito: boolean("es_favorito").notNull().default(false),
    guardado: boolean("guardado").notNull().default(false),
    idTemporada: integer("id_temporada").references(() => temporada.idTemporada),
    idOcasion: integer("id_ocasion").references(() => ocasion.idOcasion),
    idEstilo: integer("id_estilo").references(() => estilo.idEstilo),
  },
  (table) => ({
    clienteIdx: index("idx_conjunto_cliente").on(table.idCliente),
    favoritoIdx: index("idx_conjunto_favorito").on(table.idCliente, table.esFavorito),
  }),
)

// =========== INTERACCIONES Y RECOMENDACIONES ==============

export const interaccion = pgTable(
  "INTERACCION",
  {
    idInteraccion: serial("id_interaccion").primaryKey(),
    idCliente: uuid("id_cliente")
      .notNull()
      .references(() => cliente.idCliente),
    idPrenda: integer("id_prenda").references(() => prenda.idPrenda),
    idConjunto: integer("id_conjunto").references(() => conjunto.idConjunto),
    tipoInteraccion: tipoInteraccionEnum("tipo_interaccion").notNull(),
    fechaInteraccion: timestamp("fecha_interaccion").notNull().defaultNow(),
  },
  (table) => ({
    clienteIdx: index("idx_interaccion_cliente").on(table.idCliente),
  }),
)

export const preferenciaCliente = pgTable("PREFERENCIA_CLIENTE", {
  idCliente: uuid("id_cliente")
    .primaryKey()
    .references(() => cliente.idCliente),
  colorFavorito: integer("color_favorito").references(() => color.idColor),
  estiloFavorito: integer("estilo_favorito").references(() => estilo.idEstilo),
  ocasionFavorita: integer("ocasion_favorita").references(() => ocasion.idOcasion),
  temporadaFavorita: integer("temporada_favorita").references(() => temporada.idTemporada),
  fechaActualizacion: timestamp("fecha_actualizacion").notNull().defaultNow(),
})

export const recomendacion = pgTable("RECOMENDACION", {
  idRecomendacion: serial("id_recomendacion").primaryKey(),
  idCliente: uuid("id_cliente")
    .notNull()
    .references(() => cliente.idCliente),
  idConjunto: integer("id_conjunto")
    .notNull()
    .references(() => conjunto.idConjunto),
  fechaRecomendacion: timestamp("fecha_recomendacion").notNull().defaultNow(),
  confianza: decimal("confianza", { precision: 5, scale: 4 }),
  justificacion: text("justificacion"),
  vista: boolean("vista").notNull().default(false),
  aceptada: boolean("aceptada").notNull().default(false),
})

// =========== INVENTARIO, CARRITO Y PEDIDOS ================

export const inventario = pgTable(
  "INVENTARIO",
  {
    idPrenda: integer("id_prenda")
      .notNull()
      .references(() => prenda.idPrenda),
    talla: varchar("talla", { length: 20 }).notNull(),
    stock: integer("stock").notNull().default(0),
    precio: decimal("precio", { precision: 10, scale: 2 }).notNull().default("0.00"),
    fechaActualizacion: timestamp("fecha_actualizacion").notNull().defaultNow(),
  },
  (table) => ({
    pk: primaryKey({ columns: [table.idPrenda, table.talla] }),
  }),
)

export const carrito = pgTable(
  "CARRITO",
  {
    idCarrito: serial("id_carrito").primaryKey(),
    idCliente: uuid("id_cliente")
      .notNull()
      .references(() => cliente.idCliente),
    fechaCreacion: timestamp("fecha_creacion").notNull().defaultNow(),
    estado: estadoCarritoEnum("estado").notNull().default("PENDIENTE"),
  },
  (table) => ({
    clienteIdx: index("idx_carrito_cliente").on(table.idCliente, table.estado),
  }),
)

export const carritoPrenda = pgTable(
  "CARRITO_PRENDA",
  {
    idCarrito: integer("id_carrito")
      .notNull()
      .references(() => carrito.idCarrito),
    idPrenda: integer("id_prenda")
      .notNull()
      .references(() => prenda.idPrenda),
    talla: varchar("talla", { length: 20 }).notNull(),
    cantidad: integer("cantidad").notNull().default(1),
  },
  (table) => ({
    pk: primaryKey({ columns: [table.idCarrito, table.idPrenda, table.talla] }),
  }),
)

export const pedido = pgTable(
  "PEDIDO",
  {
    idPedido: serial("id_pedido").primaryKey(),
    idCliente: uuid("id_cliente")
      .notNull()
      .references(() => cliente.idCliente),
    fechaPedido: timestamp("fecha_pedido").notNull().defaultNow(),
    estado: estadoPedidoEnum("estado").notNull().default("PENDIENTE"),
    total: decimal("total", { precision: 12, scale: 2 }).notNull().default("0.00"),
    direccionEnvio: text("direccion_envio"),
    metodoPago: varchar("metodo_pago", { length: 50 }),
  },
  (table) => ({
    clienteIdx: index("idx_pedido_cliente").on(table.idCliente),
  }),
)

export const pedidoPrenda = pgTable(
  "PEDIDO_PRENDA",
  {
    idPedido: integer("id_pedido")
      .notNull()
      .references(() => pedido.idPedido),
    idPrenda: integer("id_prenda")
      .notNull()
      .references(() => prenda.idPrenda),
    cantidad: integer("cantidad").notNull(),
    talla: varchar("talla", { length: 20 }),
    precioUnitario: decimal("precio_unitario", { precision: 10, scale: 2 }).notNull(),
  },
  (table) => ({
    pk: primaryKey({ columns: [table.idPedido, table.idPrenda, table.talla] }),
  }),
)

// ======== TABLAS INTERMEDIAS PARA RELACIONES N:M ==========

export const prendaEstilo = pgTable(
  "PRENDA_ESTILO",
  {
    idPrenda: integer("id_prenda")
      .notNull()
      .references(() => prenda.idPrenda),
    idEstilo: integer("id_estilo")
      .notNull()
      .references(() => estilo.idEstilo),
  },
  (table) => ({
    pk: primaryKey({ columns: [table.idPrenda, table.idEstilo] }),
  }),
)

export const prendaTemporada = pgTable(
  "PRENDA_TEMPORADA",
  {
    idPrenda: integer("id_prenda")
      .notNull()
      .references(() => prenda.idPrenda),
    idTemporada: integer("id_temporada")
      .notNull()
      .references(() => temporada.idTemporada),
  },
  (table) => ({
    pk: primaryKey({ columns: [table.idPrenda, table.idTemporada] }),
  }),
)

export const prendaOcasion = pgTable(
  "PRENDA_OCASION",
  {
    idPrenda: integer("id_prenda")
      .notNull()
      .references(() => prenda.idPrenda),
    idOcasion: integer("id_ocasion")
      .notNull()
      .references(() => ocasion.idOcasion),
  },
  (table) => ({
    pk: primaryKey({ columns: [table.idPrenda, table.idOcasion] }),
  }),
)

export const conjuntoPrenda = pgTable(
  "CONJUNTO_PRENDA",
  {
    idConjunto: integer("id_conjunto")
      .notNull()
      .references(() => conjunto.idConjunto, { onDelete: "cascade" }),
    idPrenda: integer("id_prenda")
      .notNull()
      .references(() => prenda.idPrenda),
  },
  (table) => ({
    pk: primaryKey({ columns: [table.idConjunto, table.idPrenda] }),
  }),
)

// ================= ASESORES DE ESTILO =====================

export const asesor = pgTable("ASESOR", {
  idAsesor: uuid("id_asesor").primaryKey().defaultRandom(),
  nombreCompleto: varchar("nombre_completo", { length: 200 }).notNull(),
  correo: varchar("correo", { length: 255 }).notNull().unique(),
  telefono: varchar("telefono", { length: 20 }),
  biografia: text("biografia"),
  especialidades: text("especialidades").array(),
  anosExperiencia: integer("anos_experiencia"),
  calificacion: decimal("calificacion", { precision: 3, scale: 2 }).default("0.00"),
  totalSesiones: integer("total_sesiones").default(0),
  precioSesion: decimal("precio_sesion", { precision: 10, scale: 2 }).notNull(),
  avatarUrl: varchar("avatar_url", { length: 500 }),
  disponible: boolean("disponible").default(true),
  idiomas: text("idiomas").array(),
  ubicacion: varchar("ubicacion", { length: 100 }),
  fechaRegistro: timestamp("fecha_registro").notNull().defaultNow(),
})

export const consulta = pgTable(
  "CONSULTA",
  {
    idConsulta: serial("id_consulta").primaryKey(),
    idCliente: uuid("id_cliente")
      .notNull()
      .references(() => cliente.idCliente),
    idAsesor: uuid("id_asesor")
      .notNull()
      .references(() => asesor.idAsesor),
    tipoConsulta: tipoConsultaEnum("tipo_consulta").notNull(),
    fechaProgramada: timestamp("fecha_programada").notNull(),
    duracionMinutos: integer("duracion_minutos").default(60),
    estado: estadoConsultaEnum("estado").notNull().default("programada"),
    notas: text("notas"),
    calificacion: integer("calificacion"),
    resena: text("resena"),
    fechaCreacion: timestamp("fecha_creacion").notNull().defaultNow(),
  },
  (table) => ({
    clienteIdx: index("idx_consulta_cliente").on(table.idCliente),
    asesorIdx: index("idx_consulta_asesor").on(table.idAsesor),
  }),
)

export const lookbookAsesor = pgTable(
  "LOOKBOOK_ASESOR",
  {
    idLookbook: serial("id_lookbook").primaryKey(),
    idAsesor: uuid("id_asesor")
      .notNull()
      .references(() => asesor.idAsesor),
    idCliente: uuid("id_cliente")
      .notNull()
      .references(() => cliente.idCliente),
    idConjunto: integer("id_conjunto")
      .notNull()
      .references(() => conjunto.idConjunto),
    notasAsesor: text("notas_asesor"),
    fechaCreacion: timestamp("fecha_creacion").notNull().defaultNow(),
  },
  (table) => ({
    clienteIdx: index("idx_lookbook_cliente").on(table.idCliente),
  }),
)

// ================= ROLES Y PERMISOS =======================

export const rol = pgTable("ROL", {
  idRol: serial("id_rol").primaryKey(),
  nombre: rolEnum("nombre").notNull().unique(),
})

export const usuarioRol = pgTable(
  "USUARIO_ROL",
  {
    idUsuario: uuid("id_usuario").notNull(),
    idRol: integer("id_rol")
      .notNull()
      .references(() => rol.idRol),
    fechaAsignacion: timestamp("fecha_asignacion").notNull().defaultNow(),
  },
  (table) => ({
    pk: primaryKey({ columns: [table.idUsuario, table.idRol] }),
  }),
)

// ================= RELATIONS ===================

export const clienteRelations = relations(cliente, ({ one, many }) => ({
  colorimetrias: many(colorimetria),
  conjuntos: many(conjunto),
  interacciones: many(interaccion),
  preferencias: one(preferenciaCliente),
  recomendaciones: many(recomendacion),
  carritos: many(carrito),
  pedidos: many(pedido),
  consultas: many(consulta),
  lookbooks: many(lookbookAsesor),
}))

export const prendaRelations = relations(prenda, ({ one, many }) => ({
  color: one(color, {
    fields: [prenda.idColor],
    references: [color.idColor],
  }),
  tipoPrenda: one(tipoPrenda, {
    fields: [prenda.idTipoPrenda],
    references: [tipoPrenda.idTipoPrenda],
  }),
  inventarios: many(inventario),
  estilos: many(prendaEstilo),
  temporadas: many(prendaTemporada),
  ocasiones: many(prendaOcasion),
  conjuntos: many(conjuntoPrenda),
}))
