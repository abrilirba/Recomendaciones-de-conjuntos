-- Insertar Estaciones
INSERT INTO ESTACION (nombre) VALUES
('Primavera'),
('Verano'),
('Otoño'),
('Invierno')
ON CONFLICT (nombre) DO NOTHING;

-- Insertar Subestaciones
INSERT INTO SUBESTACION (nombre) VALUES
('Cálido'),
('Frío'),
('Neutro'),
('Brillante'),
('Suave'),
('Claro'),
('Profundo')
ON CONFLICT (nombre) DO NOTHING;

-- Insertar Estilos
INSERT INTO ESTILO (nombre) VALUES
('Casual'),
('Elegante'),
('Deportivo'),
('Bohemio'),
('Minimalista'),
('Romántico'),
('Clásico'),
('Moderno'),
('Urbano'),
('Vintage')
ON CONFLICT (nombre) DO NOTHING;

-- Insertar Temporadas
INSERT INTO TEMPORADA (nombre) VALUES
('Primavera-Verano'),
('Otoño-Invierno'),
('Todo el año')
ON CONFLICT (nombre) DO NOTHING;

-- Insertar Ocasiones
INSERT INTO OCASION (nombre, nivel_formalidad) VALUES
('Casual Diario', 'Casual'),
('Trabajo Oficina', 'Business Casual'),
('Reunión Formal', 'Formal'),
('Evento Social', 'Smart Casual'),
('Deportivo', 'Casual'),
('Fiesta', 'Semi-Formal'),
('Boda', 'Formal'),
('Entrevista', 'Formal'),
('Cita Romántica', 'Smart Casual'),
('Viaje', 'Casual')
ON CONFLICT (nombre) DO NOTHING;

-- Insertar Tipos de Prenda
INSERT INTO TIPO_PRENDA (tipo) VALUES
('Superior'),
('Inferior'),
('Calzado'),
('Accesorio')
ON CONFLICT (tipo) DO NOTHING;

-- Insertar Colores básicos
INSERT INTO COLOR (codigo_hex, nombre) VALUES
('#000000', 'Negro'),
('#FFFFFF', 'Blanco'),
('#808080', 'Gris'),
('#000080', 'Azul Marino'),
('#0000FF', 'Azul'),
('#87CEEB', 'Azul Cielo'),
('#FF0000', 'Rojo'),
('#800000', 'Borgoña'),
('#FFB6C1', 'Rosa'),
('#FFC0CB', 'Rosa Claro'),
('#FFFF00', 'Amarillo'),
('#FFD700', 'Dorado'),
('#008000', 'Verde'),
('#90EE90', 'Verde Claro'),
('#8B4513', 'Café'),
('#D2691E', 'Caramelo'),
('#F5DEB3', 'Beige'),
('#FAEBD7', 'Crema'),
('#800080', 'Púrpura'),
('#E6E6FA', 'Lavanda')
ON CONFLICT (codigo_hex) DO NOTHING;

-- Insertar Roles
INSERT INTO ROL (nombre) VALUES
('administrador'),
('asesor'),
('cliente')
ON CONFLICT (nombre) DO NOTHING;

-- Asociar colores con estaciones (ejemplos)
INSERT INTO COLOR_ESTACION (id_color, id_estacion)
SELECT c.id_color, e.id_estacion
FROM COLOR c
CROSS JOIN ESTACION e
WHERE 
    (c.nombre IN ('Negro', 'Blanco', 'Azul Marino', 'Rojo', 'Borgoña', 'Púrpura') AND e.nombre = 'Invierno') OR
    (c.nombre IN ('Rosa', 'Verde Claro', 'Amarillo', 'Azul Cielo', 'Crema') AND e.nombre = 'Primavera') OR
    (c.nombre IN ('Rosa Claro', 'Lavanda', 'Azul', 'Gris', 'Blanco') AND e.nombre = 'Verano') OR
    (c.nombre IN ('Café', 'Caramelo', 'Beige', 'Verde', 'Dorado', 'Borgoña') AND e.nombre = 'Otoño')
ON CONFLICT DO NOTHING;
