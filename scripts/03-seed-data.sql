-- Seed products
INSERT INTO products (name, description, category, subcategory, price, colors, sizes, season, style_tags, formality_level, image_url, brand, available_stock) VALUES
-- Tops
('Camiseta Básica Negra', 'Camiseta de algodón 100% con cuello redondo', 'top', 'camiseta', 25.00, ARRAY['negro'], ARRAY['XS', 'S', 'M', 'L', 'XL'], ARRAY['primavera', 'verano', 'otono', 'invierno'], ARRAY['minimalista', 'casual'], 'casual', '/camiseta-negra-basica.jpg', 'Essential', 100),
('Blusa Blanca Seda', 'Blusa elegante de seda con cuello V', 'top', 'blusa', 89.00, ARRAY['blanco', 'marfil'], ARRAY['XS', 'S', 'M', 'L'], ARRAY['primavera', 'verano', 'otono'], ARRAY['elegante', 'profesional'], 'business_casual', '/white-silk-blouse.png', 'Silk Collection', 50),
('Suéter Beige Cashmere', 'Suéter de cashmere de lujo con cuello redondo', 'top', 'sueter', 189.00, ARRAY['beige', 'camel'], ARRAY['S', 'M', 'L', 'XL'], ARRAY['otono', 'invierno'], ARRAY['sofisticado', 'atemporal'], 'smart_casual', '/sueter-beige-cashmere.jpg', 'Luxury Knits', 30),
('Blusa Floral Primavera', 'Blusa ligera con estampado floral', 'top', 'blusa', 59.00, ARRAY['multicolor'], ARRAY['XS', 'S', 'M', 'L'], ARRAY['primavera', 'verano'], ARRAY['romantico', 'femenino'], 'casual', '/blusa-floral-primavera.jpg', 'Spring Garden', 75),

-- Bottoms
('Jeans Azul Claro', 'Jeans de corte recto en denim premium', 'bottom', 'pantalon', 79.00, ARRAY['azul'], ARRAY['26', '28', '30', '32', '34'], ARRAY['primavera', 'verano', 'otono', 'invierno'], ARRAY['casual', 'versatil'], 'casual', '/jeans-azul-claro.jpg', 'Denim Co.', 120),
('Pantalón Negro Recto', 'Pantalón de vestir con corte recto', 'bottom', 'pantalon', 95.00, ARRAY['negro'], ARRAY['XS', 'S', 'M', 'L', 'XL'], ARRAY['primavera', 'verano', 'otono', 'invierno'], ARRAY['profesional', 'elegante'], 'business_casual', '/black-straight-pants.png', 'Office Wear', 80),
('Falda Midi Plisada Gris', 'Falda midi plisada elegante', 'bottom', 'falda', 69.00, ARRAY['gris'], ARRAY['XS', 'S', 'M', 'L'], ARRAY['primavera', 'otono'], ARRAY['femenino', 'elegante'], 'smart_casual', '/falda-midi-plisada-gris.jpg', 'Elegant Lines', 60),
('Shorts Beige Lino', 'Shorts de lino para verano', 'bottom', 'shorts', 45.00, ARRAY['beige', 'blanco'], ARRAY['S', 'M', 'L', 'XL'], ARRAY['verano'], ARRAY['casual', 'relajado'], 'casual', '/shorts-beige-lino.jpg', 'Summer Breeze', 90),

-- Outerwear
('Blazer Navy Estructurado', 'Blazer de corte impecable para oficina', 'outerwear', 'blazer', 159.00, ARRAY['azul marino'], ARRAY['XS', 'S', 'M', 'L', 'XL'], ARRAY['primavera', 'otono', 'invierno'], ARRAY['profesional', 'sofisticado'], 'business_casual', '/navy-blazer-product.png', 'Executive', 45),
('Abrigo Camel Largo', 'Abrigo largo de lana para invierno', 'outerwear', 'abrigo', 229.00, ARRAY['camel', 'beige'], ARRAY['S', 'M', 'L', 'XL'], ARRAY['otono', 'invierno'], ARRAY['elegante', 'atemporal'], 'formal', '/abrigo-camel-largo.jpg', 'Winter Elegance', 35),

-- Shoes
('Zapatillas Blancas Deportivas', 'Zapatillas deportivas de piel blanca', 'shoes', 'zapatillas', 89.00, ARRAY['blanco'], ARRAY['36', '37', '38', '39', '40', '41'], ARRAY['primavera', 'verano', 'otono', 'invierno'], ARRAY['casual', 'deportivo'], 'casual', '/zapatillas-blancas-deportivas.jpg', 'Sneaker Pro', 100),
('Tacones Negros Clásicos', 'Zapatos de tacón medio elegantes', 'shoes', 'tacones', 119.00, ARRAY['negro'], ARRAY['36', '37', '38', '39', '40'], ARRAY['primavera', 'verano', 'otono', 'invierno'], ARRAY['elegante', 'profesional'], 'business_casual', '/black-heels.png', 'Classic Heels', 70),
('Botines Marrones Cuero', 'Botines de cuero con tacón bajo', 'shoes', 'botines', 149.00, ARRAY['marron'], ARRAY['36', '37', '38', '39', '40'], ARRAY['otono', 'invierno'], ARRAY['casual', 'versatil'], 'smart_casual', '/botines-marrones-cuero.jpg', 'Leather Craft', 55),

-- Accessories
('Bolso Beige Estructurado', 'Bolso de mano con estructura elegante', 'accessories', 'bolso', 129.00, ARRAY['beige', 'camel'], ARRAY['UNICO'], ARRAY['primavera', 'verano', 'otono', 'invierno'], ARRAY['elegante', 'versatil'], 'smart_casual', '/bolso-beige-estructurado.jpg', 'Bag Collection', 40),
('Cinturón Negro Cuero', 'Cinturón de cuero genuino', 'accessories', 'cinturon', 39.00, ARRAY['negro', 'marron'], ARRAY['S', 'M', 'L'], ARRAY['primavera', 'verano', 'otono', 'invierno'], ARRAY['clasico', 'versatil'], 'casual', '/cinturon-negro-cuero.jpg', 'Leather Goods', 150);

-- Seed advisors
INSERT INTO advisors (full_name, bio, specialties, languages, rating, review_count, price_per_session, avatar_url, years_experience, is_available) VALUES
('María Fernández', 'Estilista certificada con más de 10 años de experiencia en análisis de colorimetría y estilo personal. Especializada en transformaciones completas de imagen.', ARRAY['Colorimetría', 'Estilo Corporativo'], ARRAY['Español', 'Inglés'], 4.9, 127, 89.00, '/advisor-maria.jpg', 10, true),
('Carlos Mendoza', 'Asesor de imagen personal y consultor de moda masculina. Experto en vestuario profesional y eventos especiales.', ARRAY['Moda Masculina', 'Eventos'], ARRAY['Español'], 4.8, 95, 79.00, '/advisor-carlos.jpg', 8, true),
('Ana Rodríguez', 'Diseñadora de moda y consultora de estilo con enfoque en moda sostenible y armarios cápsula. Te ayudo a crear un guardarropa versátil.', ARRAY['Armario Cápsula', 'Moda Sostenible'], ARRAY['Español', 'Portugués'], 5.0, 203, 99.00, '/advisor-ana.jpg', 12, true),
('Laura Martínez', 'Especialista en análisis de colorimetría estacional y construcción de paletas personalizadas. Certificada en método estacional y tonal.', ARRAY['Colorimetría', 'Shopping Personal'], ARRAY['Español', 'Inglés', 'Francés'], 4.9, 156, 95.00, '/advisor-laura.jpg', 9, true),
('Diego Silva', 'Consultor de imagen corporativa y personal branding. Ayudo a profesionales a proyectar su mejor versión a través de la vestimenta.', ARRAY['Estilo Corporativo', 'Personal Branding'], ARRAY['Español', 'Inglés'], 4.7, 84, 85.00, '/advisor-diego.jpg', 7, true),
('Carmen López', 'Estilista de moda para eventos y ocasiones especiales. Especializada en bodas, galas y eventos corporativos importantes.', ARRAY['Eventos', 'Ocasiones Especiales'], ARRAY['Español'], 4.9, 112, 120.00, '/advisor-carmen.jpg', 11, true);
