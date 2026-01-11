-- =============== CLIENTE Y COLORIMETRÍA ===================

-- Extend auth.users with client information
CREATE TABLE IF NOT EXISTS CLIENTE (
    id_cliente UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    correo VARCHAR(255) NOT NULL UNIQUE CHECK (correo LIKE '%@%.%'),
    nombre VARCHAR(100) NOT NULL,
    apellido_paterno VARCHAR(100) NOT NULL,
    apellido_materno VARCHAR(100),
    -- Added gender and size fields
    genero VARCHAR(50) CHECK (genero IN ('Hombre', 'Mujer', 'No binario', 'Prefiero no decir')),
    talla_superior VARCHAR(20),
    talla_inferior VARCHAR(20),
    talla_calzado VARCHAR(20),
    fecha_registro TIMESTAMP NOT NULL DEFAULT NOW()
);
