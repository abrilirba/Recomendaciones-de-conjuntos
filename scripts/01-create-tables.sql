-- =============== CLIENTE Y COLORIMETRÍA ===================

-- Extend auth.users with client information
CREATE TABLE IF NOT EXISTS CLIENTE (
    id_cliente UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    correo VARCHAR(255) NOT NULL UNIQUE CHECK (correo LIKE '%@%.%'),
    nombre VARCHAR(100) NOT NULL,
    apellido_paterno VARCHAR(100) NOT NULL,
    apellido_materno VARCHAR(100),
    fecha_registro TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS ESTACION (
    id_estacion SERIAL PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS SUBESTACION (
    id_subestacion SERIAL PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS COLORIMETRIA (
    id_colorimetria SERIAL PRIMARY KEY,
    id_cliente UUID NOT NULL REFERENCES CLIENTE(id_cliente) ON DELETE CASCADE,
    id_estacion INT NOT NULL REFERENCES ESTACION(id_estacion),
    id_subestacion INT NOT NULL REFERENCES SUBESTACION(id_subestacion),
    fecha_evaluacion TIMESTAMP NOT NULL DEFAULT NOW(),
    es_actual BOOLEAN NOT NULL DEFAULT TRUE
);

-- ========== ESPECIALIZACIÓN DE CLIENTES ===================

CREATE TABLE IF NOT EXISTS CLIENTE_ESTANDAR (
    id_cliente UUID PRIMARY KEY REFERENCES CLIENTE(id_cliente) ON DELETE CASCADE,
    fecha_suscripcion DATE NOT NULL DEFAULT CURRENT_DATE,
    limite_conjuntos_mes INT NOT NULL DEFAULT 5 CHECK (limite_conjuntos_mes >= 0),
    conjuntos_creados_mes INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS CLIENTE_PREMIUM (
    id_cliente UUID PRIMARY KEY REFERENCES CLIENTE(id_cliente) ON DELETE CASCADE,
    fecha_suscripcion DATE NOT NULL DEFAULT CURRENT_DATE,
    nivel VARCHAR(50) NOT NULL DEFAULT 'Básico' CHECK (nivel IN ('Básico', 'Intermedio', 'Avanzado'))
);

-- ================= PRENDAS Y ATRIBUTOS ====================

CREATE TABLE IF NOT EXISTS COLOR (
    id_color SERIAL PRIMARY KEY,
    codigo_hex VARCHAR(7) NOT NULL UNIQUE CHECK (codigo_hex ~ '^#[A-Fa-f0-9]{6}$'),
    nombre VARCHAR(50) NOT NULL
);

CREATE TABLE IF NOT EXISTS TIPO_PRENDA (
    id_tipo_prenda SERIAL PRIMARY KEY,
    tipo VARCHAR(50) NOT NULL UNIQUE CHECK (tipo IN ('Superior','Inferior','Calzado','Accesorio'))
);

CREATE TABLE IF NOT EXISTS PRENDA (
    id_prenda SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    id_color INT NOT NULL REFERENCES COLOR(id_color),
    id_tipo_prenda INT NOT NULL REFERENCES TIPO_PRENDA(id_tipo_prenda),
    marca VARCHAR(100),
    url_compra VARCHAR(500),
    imagen_url VARCHAR(500),
    fecha_agregado TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS COLOR_ESTACION (
    id_color INT NOT NULL REFERENCES COLOR(id_color),
    id_estacion INT NOT NULL REFERENCES ESTACION(id_estacion),
    PRIMARY KEY (id_color, id_estacion)
);

CREATE TABLE IF NOT EXISTS COLOR_SUBESTACION (
    id_color INT NOT NULL REFERENCES COLOR(id_color),
    id_subestacion INT NOT NULL REFERENCES SUBESTACION(id_subestacion),
    PRIMARY KEY (id_color, id_subestacion)
);

CREATE TABLE IF NOT EXISTS ESTILO (
    id_estilo SERIAL PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS TEMPORADA (
    id_temporada SERIAL PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS OCASION (
    id_ocasion SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL UNIQUE,
    nivel_formalidad VARCHAR(50)
);

-- ==================== CONJUNTO ============================

CREATE TABLE IF NOT EXISTS CONJUNTO (
    id_conjunto SERIAL PRIMARY KEY,
    id_cliente UUID NOT NULL REFERENCES CLIENTE(id_cliente) ON DELETE CASCADE,
    nombre VARCHAR(150),
    fecha_creacion TIMESTAMP NOT NULL DEFAULT NOW(),
    retroalimentacion TEXT,
    es_favorito BOOLEAN NOT NULL DEFAULT FALSE,
    guardado BOOLEAN NOT NULL DEFAULT FALSE,
    id_temporada INT REFERENCES TEMPORADA(id_temporada),
    id_ocasion INT REFERENCES OCASION(id_ocasion),
    id_estilo INT REFERENCES ESTILO(id_estilo)
);

-- =========== INTERACCIONES Y RECOMENDACIONES ==============

CREATE TABLE IF NOT EXISTS INTERACCION (
    id_interaccion SERIAL PRIMARY KEY,
    id_cliente UUID NOT NULL REFERENCES CLIENTE(id_cliente),
    id_prenda INT REFERENCES PRENDA(id_prenda),
    id_conjunto INT REFERENCES CONJUNTO(id_conjunto),
    tipo_interaccion VARCHAR(50) NOT NULL
        CHECK (tipo_interaccion IN ('vista','like','favorito','guardar','compra')),
    fecha_interaccion TIMESTAMP NOT NULL DEFAULT NOW(),
    CONSTRAINT chk_prenda_o_conjunto CHECK (
        (id_prenda IS NOT NULL) OR (id_conjunto IS NOT NULL)
    )
);

CREATE TABLE IF NOT EXISTS PREFERENCIA_CLIENTE (
    id_cliente UUID PRIMARY KEY REFERENCES CLIENTE(id_cliente),
    color_favorito INT REFERENCES COLOR(id_color),
    estilo_favorito INT REFERENCES ESTILO(id_estilo),
    ocasion_favorita INT REFERENCES OCASION(id_ocasion),
    temporada_favorita INT REFERENCES TEMPORADA(id_temporada),
    fecha_actualizacion TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS RECOMENDACION (
    id_recomendacion SERIAL PRIMARY KEY,
    id_cliente UUID NOT NULL REFERENCES CLIENTE(id_cliente),
    id_conjunto INT NOT NULL REFERENCES CONJUNTO(id_conjunto),
    fecha_recomendacion TIMESTAMP NOT NULL DEFAULT NOW(),
    confianza DECIMAL(5,4) CHECK (confianza BETWEEN 0 AND 1),
    justificacion TEXT,
    vista BOOLEAN NOT NULL DEFAULT FALSE,
    aceptada BOOLEAN NOT NULL DEFAULT FALSE
);

-- =========== INVENTARIO, CARRITO Y PEDIDOS ================

CREATE TABLE IF NOT EXISTS INVENTARIO (
    id_prenda INT NOT NULL REFERENCES PRENDA(id_prenda),
    talla VARCHAR(20),
    stock INT NOT NULL DEFAULT 0 CHECK (stock >= 0),
    precio DECIMAL(10,2) NOT NULL DEFAULT 0.00 CHECK (precio >= 0),
    fecha_actualizacion TIMESTAMP NOT NULL DEFAULT NOW(),
    PRIMARY KEY (id_prenda, talla)
);

CREATE TABLE IF NOT EXISTS CARRITO (
    id_carrito SERIAL PRIMARY KEY,
    id_cliente UUID NOT NULL REFERENCES CLIENTE(id_cliente),
    fecha_creacion TIMESTAMP NOT NULL DEFAULT NOW(),
    estado VARCHAR(50) NOT NULL DEFAULT 'PENDIENTE'
        CHECK (estado IN ('PENDIENTE','COMPRADO','CANCELADO'))
);

CREATE TABLE IF NOT EXISTS CARRITO_PRENDA (
    id_carrito INT NOT NULL REFERENCES CARRITO(id_carrito),
    id_prenda INT NOT NULL REFERENCES PRENDA(id_prenda),
    talla VARCHAR(20) NOT NULL,
    cantidad INT NOT NULL DEFAULT 1 CHECK (cantidad > 0),
    PRIMARY KEY (id_carrito, id_prenda, talla)
);

CREATE TABLE IF NOT EXISTS PEDIDO (
    id_pedido SERIAL PRIMARY KEY,
    id_cliente UUID NOT NULL REFERENCES CLIENTE(id_cliente),
    fecha_pedido TIMESTAMP NOT NULL DEFAULT NOW(),
    estado VARCHAR(50) NOT NULL DEFAULT 'PENDIENTE'
        CHECK (estado IN ('PENDIENTE','ENVIADO','ENTREGADO','CANCELADO')),
    total DECIMAL(12,2) NOT NULL DEFAULT 0.00 CHECK (total >= 0),
    direccion_envio TEXT,
    metodo_pago VARCHAR(50)
);

CREATE TABLE IF NOT EXISTS PEDIDO_PRENDA (
    id_pedido INT NOT NULL REFERENCES PEDIDO(id_pedido),
    id_prenda INT NOT NULL REFERENCES PRENDA(id_prenda),
    cantidad INT NOT NULL CHECK (cantidad > 0),
    talla VARCHAR(20),
    precio_unitario DECIMAL(10,2) NOT NULL CHECK (precio_unitario >= 0),
    PRIMARY KEY (id_pedido, id_prenda, talla)
);

-- ======== TABLAS INTERMEDIAS PARA RELACIONES N:M ==========

CREATE TABLE IF NOT EXISTS PRENDA_ESTILO (
    id_prenda INT NOT NULL REFERENCES PRENDA(id_prenda),
    id_estilo INT NOT NULL REFERENCES ESTILO(id_estilo),
    PRIMARY KEY (id_prenda, id_estilo)
);

CREATE TABLE IF NOT EXISTS PRENDA_TEMPORADA (
    id_prenda INT NOT NULL REFERENCES PRENDA(id_prenda),
    id_temporada INT NOT NULL REFERENCES TEMPORADA(id_temporada),
    PRIMARY KEY (id_prenda, id_temporada)
);

CREATE TABLE IF NOT EXISTS PRENDA_OCASION (
    id_prenda INT NOT NULL REFERENCES PRENDA(id_prenda),
    id_ocasion INT NOT NULL REFERENCES OCASION(id_ocasion),
    PRIMARY KEY (id_prenda, id_ocasion)
);

CREATE TABLE IF NOT EXISTS CONJUNTO_PRENDA (
    id_conjunto INT NOT NULL REFERENCES CONJUNTO(id_conjunto) ON DELETE CASCADE,
    id_prenda INT NOT NULL REFERENCES PRENDA(id_prenda),
    PRIMARY KEY (id_conjunto, id_prenda)
);

-- ================= ASESORES DE ESTILO =====================

CREATE TABLE IF NOT EXISTS ASESOR (
    id_asesor UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nombre_completo VARCHAR(200) NOT NULL,
    correo VARCHAR(255) NOT NULL UNIQUE CHECK (correo LIKE '%@%.%'),
    telefono VARCHAR(20),
    biografia TEXT,
    especialidades TEXT[],
    anos_experiencia INT,
    calificacion DECIMAL(3,2) DEFAULT 0.00 CHECK (calificacion BETWEEN 0 AND 5),
    total_sesiones INT DEFAULT 0,
    precio_sesion DECIMAL(10,2) NOT NULL CHECK (precio_sesion > 0),
    avatar_url VARCHAR(500),
    disponible BOOLEAN DEFAULT TRUE,
    idiomas TEXT[],
    ubicacion VARCHAR(100),
    fecha_registro TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS CONSULTA (
    id_consulta SERIAL PRIMARY KEY,
    id_cliente UUID NOT NULL REFERENCES CLIENTE(id_cliente),
    id_asesor UUID NOT NULL REFERENCES ASESOR(id_asesor),
    tipo_consulta VARCHAR(50) NOT NULL CHECK (tipo_consulta IN ('video','chat','presencial')),
    fecha_programada TIMESTAMP NOT NULL,
    duracion_minutos INT DEFAULT 60,
    estado VARCHAR(50) NOT NULL DEFAULT 'programada'
        CHECK (estado IN ('programada','completada','cancelada')),
    notas TEXT,
    calificacion INT CHECK (calificacion BETWEEN 1 AND 5),
    resena TEXT,
    fecha_creacion TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS LOOKBOOK_ASESOR (
    id_lookbook SERIAL PRIMARY KEY,
    id_asesor UUID NOT NULL REFERENCES ASESOR(id_asesor),
    id_cliente UUID NOT NULL REFERENCES CLIENTE(id_cliente),
    id_conjunto INT NOT NULL REFERENCES CONJUNTO(id_conjunto),
    notas_asesor TEXT,
    fecha_creacion TIMESTAMP NOT NULL DEFAULT NOW()
);

-- ================= ROLES Y PERMISOS =======================

CREATE TABLE IF NOT EXISTS ROL (
    id_rol SERIAL PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL UNIQUE CHECK (nombre IN ('administrador','asesor','cliente'))
);

CREATE TABLE IF NOT EXISTS USUARIO_ROL (
    id_usuario UUID NOT NULL,
    id_rol INT NOT NULL REFERENCES ROL(id_rol),
    fecha_asignacion TIMESTAMP NOT NULL DEFAULT NOW(),
    PRIMARY KEY (id_usuario, id_rol)
);

-- ================= ÍNDICES PARA PERFORMANCE ===============

CREATE INDEX idx_cliente_correo ON CLIENTE(correo);
CREATE INDEX idx_colorimetria_cliente ON COLORIMETRIA(id_cliente);
CREATE INDEX idx_colorimetria_actual ON COLORIMETRIA(id_cliente, es_actual);
CREATE INDEX idx_prenda_tipo ON PRENDA(id_tipo_prenda);
CREATE INDEX idx_prenda_color ON PRENDA(id_color);
CREATE INDEX idx_conjunto_cliente ON CONJUNTO(id_cliente);
CREATE INDEX idx_conjunto_favorito ON CONJUNTO(id_cliente, es_favorito);
CREATE INDEX idx_carrito_cliente ON CARRITO(id_cliente, estado);
CREATE INDEX idx_pedido_cliente ON PEDIDO(id_cliente);
CREATE INDEX idx_interaccion_cliente ON INTERACCION(id_cliente);
CREATE INDEX idx_consulta_cliente ON CONSULTA(id_cliente);
CREATE INDEX idx_consulta_asesor ON CONSULTA(id_asesor);
CREATE INDEX idx_lookbook_cliente ON LOOKBOOK_ASESOR(id_cliente);

-- ================= TRIGGERS ================================

-- Trigger para actualizar updated_at en INVENTARIO
CREATE OR REPLACE FUNCTION actualizar_fecha_inventario()
RETURNS TRIGGER AS $$
BEGIN
    NEW.fecha_actualizacion = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_actualizar_inventario
BEFORE UPDATE ON INVENTARIO
FOR EACH ROW
EXECUTE FUNCTION actualizar_fecha_inventario();

-- Trigger para mantener solo una colorimetría actual por cliente
CREATE OR REPLACE FUNCTION actualizar_colorimetria_actual()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.es_actual = TRUE THEN
        UPDATE COLORIMETRIA 
        SET es_actual = FALSE 
        WHERE id_cliente = NEW.id_cliente 
        AND id_colorimetria != NEW.id_colorimetria;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_colorimetria_actual
AFTER INSERT OR UPDATE ON COLORIMETRIA
FOR EACH ROW
WHEN (NEW.es_actual = TRUE)
EXECUTE FUNCTION actualizar_colorimetria_actual();

-- Trigger para resetear contador de conjuntos mensual
CREATE OR REPLACE FUNCTION resetear_contador_mensual()
RETURNS void AS $$
BEGIN
    UPDATE CLIENTE_ESTANDAR
    SET conjuntos_creados_mes = 0;
END;
$$ LANGUAGE plpgsql;

-- Trigger para actualizar calificación de asesores
CREATE OR REPLACE FUNCTION actualizar_calificacion_asesor()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.calificacion IS NOT NULL THEN
        UPDATE ASESOR
        SET calificacion = (
            SELECT AVG(calificacion)::DECIMAL(3,2)
            FROM CONSULTA
            WHERE id_asesor = NEW.id_asesor
            AND calificacion IS NOT NULL
        ),
        total_sesiones = total_sesiones + 1
        WHERE id_asesor = NEW.id_asesor;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_actualizar_calificacion
AFTER UPDATE ON CONSULTA
FOR EACH ROW
WHEN (NEW.estado = 'completada' AND NEW.calificacion IS NOT NULL)
EXECUTE FUNCTION actualizar_calificacion_asesor();
