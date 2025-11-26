-- Script para insertar datos de prueba en el POS
-- Ejecutar después de crear un usuario en Supabase Auth

-- ============================================
-- 1. INSERTAR USUARIO EN TABLA USERS
-- ============================================
-- IMPORTANTE: Reemplaza 'UUID_DEL_USUARIO_AUTH' con el UUID real del usuario creado en Supabase Auth
-- Puedes obtenerlo desde el panel de Supabase o después de crear el usuario

-- Ejemplo para cajero:
-- INSERT INTO public.users (id, email, role)
-- VALUES ('UUID_DEL_USUARIO_AUTH', 'cajero@ejemplo.com', 'cajero');

-- Ejemplo para admin:
-- INSERT INTO public.users (id, email, role)
-- VALUES ('UUID_DEL_USUARIO_AUTH', 'admin@ejemplo.com', 'admin');


-- ============================================
-- 2. INSERTAR CATEGORÍAS
-- ============================================
INSERT INTO public.categories (id, name, slug) VALUES
(1, 'Frutas', 'frutas'),
(2, 'Verduras', 'verduras'),
(3, 'Tubérculos', 'tuberculos'),
(4, 'Frutales', 'frutales'),
(5, 'Hortalizas', 'hortalizas'),
(6, 'Bulbos', 'bulbos'),
(7, 'Legumbres', 'legumbres'),
(8, 'Cítricos', 'citricos'),
(9, 'Tropicales', 'tropicales'),
(10, 'Hierbas', 'hierbas')
ON CONFLICT (id) DO NOTHING;


-- ============================================
-- 3. INSERTAR PRODUCTOS DE EJEMPLO
-- ============================================

-- Frutas
INSERT INTO public.products (name, price, unit, category_id, stock, image_url) VALUES
('Manzana Roja', 3.50, 'kg', 1, 50.000, 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400'),
('Plátano', 2.80, 'kg', 1, 80.000, 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400'),
('Naranja', 3.00, 'kg', 1, 60.000, 'https://images.unsplash.com/photo-1547514701-42782101795e?w=400'),
('Uva Verde', 8.50, 'kg', 1, 30.000, 'https://images.unsplash.com/photo-1599819177626-c0d3b3d6c1e1?w=400'),
('Sandía', 4.00, 'kg', 1, 25.000, 'https://images.unsplash.com/photo-1587049352846-4a222e784acc?w=400');

-- Verduras
INSERT INTO public.products (name, price, unit, category_id, stock, image_url) VALUES
('Tomate', 4.50, 'kg', 2, 70.000, 'https://images.unsplash.com/photo-1546470427-227e9e3e0e4e?w=400'),
('Lechuga', 2.50, 'unidad', 2, 40.000, 'https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=400'),
('Zanahoria', 3.20, 'kg', 2, 55.000, 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400'),
('Brócoli', 5.00, 'kg', 2, 35.000, 'https://images.unsplash.com/photo-1583663848850-46af132dc08e?w=400'),
('Espinaca', 3.80, 'atado', 2, 45.000, 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400');

-- Tubérculos
INSERT INTO public.products (name, price, unit, category_id, stock, image_url) VALUES
('Papa Blanca', 2.50, 'kg', 3, 100.000, 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400'),
('Camote', 3.00, 'kg', 3, 60.000, 'https://images.unsplash.com/photo-1591205696936-7d4b6c0c8f4f?w=400'),
('Yuca', 2.80, 'kg', 3, 50.000, 'https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=400');

-- Cítricos
INSERT INTO public.products (name, price, unit, category_id, stock, image_url) VALUES
('Limón', 4.00, 'kg', 8, 45.000, 'https://images.unsplash.com/photo-1590502593747-42a996133562?w=400'),
('Mandarina', 3.50, 'kg', 8, 50.000, 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=400'),
('Pomelo', 4.50, 'kg', 8, 30.000, 'https://images.unsplash.com/photo-1596097635604-9f7b7f7b3b3b?w=400');

-- Tropicales
INSERT INTO public.products (name, price, unit, category_id, stock, image_url) VALUES
('Piña', 5.00, 'unidad', 9, 25.000, 'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=400'),
('Mango', 6.00, 'kg', 9, 35.000, 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=400'),
('Papaya', 4.50, 'kg', 9, 30.000, 'https://images.unsplash.com/photo-1517282009859-f000ec3b26fe?w=400');

-- Hortalizas
INSERT INTO public.products (name, price, unit, category_id, stock, image_url) VALUES
('Pepino', 2.80, 'kg', 5, 50.000, 'https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=400'),
('Pimiento Rojo', 5.50, 'kg', 5, 40.000, 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400'),
('Calabaza', 3.50, 'kg', 5, 35.000, 'https://images.unsplash.com/photo-1570586437263-ab629fccc818?w=400');

-- Bulbos
INSERT INTO public.products (name, price, unit, category_id, stock, image_url) VALUES
('Cebolla Roja', 3.00, 'kg', 6, 70.000, 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400'),
('Ajo', 12.00, 'kg', 6, 20.000, 'https://images.unsplash.com/photo-1588958173116-8c2e8c43c0b8?w=400');

-- Legumbres
INSERT INTO public.products (name, price, unit, category_id, stock, image_url) VALUES
('Arveja Verde', 4.50, 'kg', 7, 40.000, 'https://images.unsplash.com/photo-1589927986089-35812388d1f4?w=400'),
('Frijol', 5.00, 'kg', 7, 45.000, 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400');

-- Hierbas
INSERT INTO public.products (name, price, unit, category_id, stock, image_url) VALUES
('Perejil', 1.50, 'atado', 10, 60.000, 'https://images.unsplash.com/photo-1557296387-5358ad7997bb?w=400'),
('Cilantro', 1.50, 'atado', 10, 55.000, 'https://images.unsplash.com/photo-1592155931584-901ac15763e3?w=400'),
('Albahaca', 2.00, 'atado', 10, 40.000, 'https://images.unsplash.com/photo-1618375569909-3c8616cf7733?w=400');


-- ============================================
-- 4. VERIFICAR DATOS INSERTADOS
-- ============================================

-- Ver categorías
SELECT * FROM public.categories ORDER BY id;

-- Ver productos
SELECT p.id, p.name, p.price, p.unit, p.stock, c.name as category
FROM public.products p
JOIN public.categories c ON p.category_id = c.id
ORDER BY c.id, p.name;

-- Ver usuarios
SELECT id, email, role, created_at FROM public.users;


-- ============================================
-- 5. NOTAS IMPORTANTES
-- ============================================

/*
PASOS PARA USAR ESTE SCRIPT:

1. Crear usuario en Supabase Auth:
   - Ir al panel de Supabase Auth
   - Crear un nuevo usuario con email y contraseña
   - Copiar el UUID del usuario

2. Insertar el usuario en la tabla users:
   - Descomentar y modificar el INSERT de users
   - Reemplazar 'UUID_DEL_USUARIO_AUTH' con el UUID real
   - Elegir el rol: 'admin' o 'cajero'

3. Ejecutar este script completo en el SQL Editor de Supabase

4. Iniciar sesión en el frontend con las credenciales creadas

5. El sistema validará automáticamente:
   - Si el usuario existe en la tabla users
   - Si tiene apertura de caja
   - Mostrará el modal de apertura si es necesario

EJEMPLO DE FLUJO COMPLETO:

-- Paso 1: Crear usuario en Auth (desde el panel)
-- Email: cajero@verduleria.com
-- Password: tu_password_seguro
-- UUID generado: 12345678-1234-1234-1234-123456789abc

-- Paso 2: Insertar en tabla users
INSERT INTO public.users (id, email, role)
VALUES ('12345678-1234-1234-1234-123456789abc', 'cajero@verduleria.com', 'cajero');

-- Paso 3: Login en el frontend
-- Email: cajero@verduleria.com
-- Password: tu_password_seguro

-- Paso 4: Abrir caja con monto inicial (ej: 100.00)

-- Paso 5: Empezar a vender!
*/
