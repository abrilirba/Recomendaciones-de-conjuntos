-- Insertar prendas de muestra para el catálogo

-- Obtener IDs de referencia
DO $$
DECLARE
    v_color_negro INT;
    v_color_blanco INT;
    v_color_azul INT;
    v_color_beige INT;
    v_tipo_superior INT;
    v_tipo_inferior INT;
    v_tipo_calzado INT;
    v_estilo_casual INT;
    v_estilo_elegante INT;
    v_temporada_todo INT;
    v_ocasion_casual INT;
    v_ocasion_formal INT;
BEGIN
    -- Obtener IDs
    SELECT id_color INTO v_color_negro FROM COLOR WHERE nombre = 'Negro';
    SELECT id_color INTO v_color_blanco FROM COLOR WHERE nombre = 'Blanco';
    SELECT id_color INTO v_color_azul FROM COLOR WHERE nombre = 'Azul Marino';
    SELECT id_color INTO v_color_beige FROM COLOR WHERE nombre = 'Beige';
    
    SELECT id_tipo_prenda INTO v_tipo_superior FROM TIPO_PRENDA WHERE tipo = 'Superior';
    SELECT id_tipo_prenda INTO v_tipo_inferior FROM TIPO_PRENDA WHERE tipo = 'Inferior';
    SELECT id_tipo_prenda INTO v_tipo_calzado FROM TIPO_PRENDA WHERE tipo = 'Calzado';
    
    SELECT id_estilo INTO v_estilo_casual FROM ESTILO WHERE nombre = 'Casual';
    SELECT id_estilo INTO v_estilo_elegante FROM ESTILO WHERE nombre = 'Elegante';
    
    SELECT id_temporada INTO v_temporada_todo FROM TEMPORADA WHERE nombre = 'Todo el año';
    
    SELECT id_ocasion INTO v_ocasion_casual FROM OCASION WHERE nombre = 'Casual Diario';
    SELECT id_ocasion INTO v_ocasion_formal FROM OCASION WHERE nombre = 'Trabajo Oficina';

    -- Insertar prendas superiores
    WITH prenda_insertada AS (
        INSERT INTO PRENDA (nombre, descripcion, id_color, id_tipo_prenda, marca, url_compra, imagen_url)
        VALUES 
        ('Blusa Blanca Clásica', 'Blusa de seda blanca perfecta para oficina', v_color_blanco, v_tipo_superior, 'Zara', 'https://www.zara.com', '/white-blouse.png'),
        ('Blazer Azul Marino', 'Blazer estructurado para look profesional', v_color_azul, v_tipo_superior, 'Mango', 'https://shop.mango.com', '/navy-blazer.png'),
        ('Camiseta Negra Básica', 'Camiseta de algodón para uso diario', v_color_negro, v_tipo_superior, 'H&M', 'https://www2.hm.com', '/black-tshirt.png')
        RETURNING id_prenda
    )
    -- Asociar con estilos
    INSERT INTO PRENDA_ESTILO (id_prenda, id_estilo)
    SELECT id_prenda, v_estilo_elegante FROM prenda_insertada WHERE id_prenda IN (
        SELECT id_prenda FROM PRENDA WHERE nombre IN ('Blusa Blanca Clásica', 'Blazer Azul Marino')
    )
    UNION ALL
    SELECT id_prenda, v_estilo_casual FROM prenda_insertada WHERE id_prenda IN (
        SELECT id_prenda FROM PRENDA WHERE nombre = 'Camiseta Negra Básica'
    );

    -- Asociar con temporadas y ocasiones
    INSERT INTO PRENDA_TEMPORADA (id_prenda, id_temporada)
    SELECT id_prenda, v_temporada_todo
    FROM PRENDA
    WHERE nombre IN ('Blusa Blanca Clásica', 'Blazer Azul Marino', 'Camiseta Negra Básica');

    INSERT INTO PRENDA_OCASION (id_prenda, id_ocasion)
    SELECT p.id_prenda, v_ocasion_formal
    FROM PRENDA p
    WHERE p.nombre IN ('Blusa Blanca Clásica', 'Blazer Azul Marino')
    UNION ALL
    SELECT p.id_prenda, v_ocasion_casual
    FROM PRENDA p
    WHERE p.nombre = 'Camiseta Negra Básica';

    -- Insertar inventario
    INSERT INTO INVENTARIO (id_prenda, talla, stock, precio)
    SELECT p.id_prenda, talla, 50, 
        CASE 
            WHEN p.nombre = 'Blusa Blanca Clásica' THEN 890.00
            WHEN p.nombre = 'Blazer Azul Marino' THEN 1590.00
            WHEN p.nombre = 'Camiseta Negra Básica' THEN 290.00
        END
    FROM PRENDA p
    CROSS JOIN (VALUES ('XS'), ('S'), ('M'), ('L'), ('XL')) AS tallas(talla)
    WHERE p.nombre IN ('Blusa Blanca Clásica', 'Blazer Azul Marino', 'Camiseta Negra Básica');

END $$;
