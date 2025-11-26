# 🛠️ Comandos Útiles - POS Verdulería

## 🚀 Comandos de Inicio

### Iniciar Supabase CLI
```bash
cd ..
supabase start
```

### Ver estado de Supabase
```bash
supabase status
```

### Detener Supabase
```bash
supabase stop
```

### Reiniciar Supabase (limpia datos)
```bash
supabase db reset
```

### Instalar dependencias del frontend
```bash
cd MODULO-2
npm install
```

### Iniciar frontend en desarrollo
```bash
npm run dev
```

### Build para producción
```bash
npm run build
```

### Preview del build
```bash
npm run preview
```

## 📊 Comandos SQL Útiles

### Ver todas las tablas
```sql
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public'
ORDER BY table_name;
```

### Ver estructura de una tabla
```sql
\d products
```

### Ver todas las funciones RPC
```sql
SELECT routine_name, routine_type
FROM information_schema.routines
WHERE routine_schema = 'public'
AND routine_type = 'FUNCTION'
ORDER BY routine_name;
```

### Ver todos los triggers
```sql
SELECT trigger_name, event_object_table, action_statement
FROM information_schema.triggers
WHERE trigger_schema = 'public'
ORDER BY event_object_table, trigger_name;
```

### Ver políticas RLS
```sql
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual
FROM pg_policies
WHERE schemaname = 'public'
ORDER BY tablename, policyname;
```

## 🔍 Consultas de Datos

### Ver todos los usuarios
```sql
SELECT id, email, role, created_at 
FROM users 
ORDER BY created_at DESC;
```

### Ver productos con stock bajo
```sql
SELECT name, stock, unit, price
FROM products
WHERE stock < 10
ORDER BY stock ASC;
```

### Ver ventas del día
```sql
SELECT 
  sh.id,
  sh.correlativo,
  u.email,
  sh.total,
  sh.payment_method,
  sh.created_at
FROM sales_header sh
JOIN users u ON sh.user_id = u.id
WHERE sh.created_at::date = CURRENT_DATE
ORDER BY sh.created_at DESC;
```

### Ver detalle de una venta
```sql
SELECT 
  sd.id,
  p.name,
  sd.quantity,
  sd.unit_price,
  sd.subtotal
FROM sales_detail sd
JOIN products p ON sd.product_id = p.id
WHERE sd.sale_id = 1;
```

### Ver movimientos de caja del día
```sql
SELECT 
  cm.type,
  cm.amount,
  cm.note,
  cm.created_at,
  u.email
FROM cash_movements cm
JOIN users u ON cm.user_id = u.id
WHERE cm.created_at::date = CURRENT_DATE
ORDER BY cm.created_at;
```

### Ver dashboard de un usuario
```sql
SELECT * FROM fn_obtener_dashboard_caja(
  'uuid-del-usuario',
  CURRENT_DATE
);
```

### Verificar apertura de caja
```sql
SELECT fn_validar_apertura_caja(
  'uuid-del-usuario',
  CURRENT_DATE
);
```

## 🔧 Comandos de Mantenimiento

### Actualizar stock de un producto
```sql
UPDATE products
SET stock = stock + 50
WHERE id = 1;
```

### Actualizar precio de un producto
```sql
UPDATE products
SET price = 5.50
WHERE id = 1;
```

### Agregar nuevo producto
```sql
INSERT INTO products (name, price, unit, category_id, stock, image_url)
VALUES ('Producto Nuevo', 10.00, 'kg', 1, 100, 'https://ejemplo.com/imagen.jpg');
```

### Eliminar producto (si no tiene ventas)
```sql
DELETE FROM products
WHERE id = 999;
```

### Cambiar rol de usuario
```sql
UPDATE users
SET role = 'admin'
WHERE email = 'usuario@ejemplo.com';
```

### Ver total de ventas por usuario
```sql
SELECT 
  u.email,
  COUNT(sh.id) as total_ventas,
  SUM(sh.total) as monto_total
FROM users u
LEFT JOIN sales_header sh ON u.id = sh.user_id
WHERE sh.created_at::date = CURRENT_DATE
GROUP BY u.email
ORDER BY monto_total DESC;
```

### Ver productos más vendidos
```sql
SELECT 
  p.name,
  SUM(sd.quantity) as cantidad_vendida,
  SUM(sd.subtotal) as total_vendido
FROM products p
JOIN sales_detail sd ON p.id = sd.product_id
JOIN sales_header sh ON sd.sale_id = sh.id
WHERE sh.created_at::date = CURRENT_DATE
GROUP BY p.name
ORDER BY cantidad_vendida DESC
LIMIT 10;
```

## 🧹 Comandos de Limpieza

### Eliminar todas las ventas (CUIDADO)
```sql
TRUNCATE sales_detail CASCADE;
TRUNCATE sales_header CASCADE;
```

### Eliminar movimientos de caja (CUIDADO)
```sql
TRUNCATE cash_movements CASCADE;
```

### Resetear stock de todos los productos
```sql
UPDATE products
SET stock = 100;
```

### Resetear secuencia de correlativo
```sql
ALTER SEQUENCE sales_header_correlativo_seq RESTART WITH 1;
```

## 🔐 Comandos de Seguridad

### Ver usuarios de Supabase Auth
```bash
supabase db dump --data-only --schema auth
```

### Crear usuario en Auth (desde SQL)
```sql
-- Esto normalmente se hace desde el panel de Supabase
-- Pero puedes usar la API de Supabase
```

### Habilitar RLS en una tabla
```sql
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
```

### Crear política RLS
```sql
CREATE POLICY "Users can view all products"
ON products FOR SELECT
TO authenticated
USING (true);
```

## 📦 Comandos de Backup

### Hacer backup de la base de datos
```bash
supabase db dump -f backup.sql
```

### Restaurar backup
```bash
supabase db reset
psql -h localhost -p 54322 -U postgres -d postgres -f backup.sql
```

### Exportar solo datos
```bash
supabase db dump --data-only -f data.sql
```

### Exportar solo esquema
```bash
supabase db dump --schema-only -f schema.sql
```

## 🐛 Comandos de Debug

### Ver logs de Supabase
```bash
supabase logs
```

### Ver logs en tiempo real
```bash
supabase logs --follow
```

### Ver logs de PostgreSQL
```bash
docker logs supabase_db_pos
```

### Conectar a PostgreSQL directamente
```bash
psql -h localhost -p 54322 -U postgres -d postgres
```

### Ver conexiones activas
```sql
SELECT * FROM pg_stat_activity;
```

### Ver queries lentas
```sql
SELECT query, calls, total_time, mean_time
FROM pg_stat_statements
ORDER BY mean_time DESC
LIMIT 10;
```

## 🧪 Comandos de Testing

### Insertar venta de prueba
```sql
SELECT fn_registrar_venta(
  'uuid-del-usuario',
  'efectivo',
  '[
    {"product_id": 1, "quantity": 2, "unit_price": 3.50},
    {"product_id": 2, "quantity": 1, "unit_price": 2.80}
  ]'::jsonb
);
```

### Insertar apertura de prueba
```sql
INSERT INTO cash_movements (user_id, type, amount, note)
VALUES ('uuid-del-usuario', 'apertura', 100.00, 'Apertura de prueba');
```

### Verificar integridad de datos
```sql
-- Verificar que todas las ventas tienen detalle
SELECT sh.id
FROM sales_header sh
LEFT JOIN sales_detail sd ON sh.id = sd.sale_id
WHERE sd.id IS NULL;

-- Verificar que todos los productos tienen categoría válida
SELECT p.id, p.name
FROM products p
LEFT JOIN categories c ON p.category_id = c.id
WHERE c.id IS NULL;
```

## 📊 Comandos de Reportes

### Reporte de ventas por método de pago
```sql
SELECT 
  payment_method,
  COUNT(*) as cantidad,
  SUM(total) as total
FROM sales_header
WHERE created_at::date = CURRENT_DATE
GROUP BY payment_method
ORDER BY total DESC;
```

### Reporte de ventas por hora
```sql
SELECT 
  EXTRACT(HOUR FROM created_at) as hora,
  COUNT(*) as cantidad_ventas,
  SUM(total) as total
FROM sales_header
WHERE created_at::date = CURRENT_DATE
GROUP BY hora
ORDER BY hora;
```

### Reporte de stock crítico
```sql
SELECT 
  c.name as categoria,
  p.name as producto,
  p.stock,
  p.unit
FROM products p
JOIN categories c ON p.category_id = c.id
WHERE p.stock < 10
ORDER BY p.stock ASC;
```

## 🔄 Comandos de Migración

### Crear nueva migración
```bash
supabase migration new nombre_migracion
```

### Aplicar migraciones
```bash
supabase db push
```

### Ver historial de migraciones
```bash
supabase migration list
```

### Revertir última migración
```bash
supabase migration repair --status reverted
```

## 🌐 Comandos de Producción

### Generar tipos TypeScript desde BD
```bash
supabase gen types typescript --local > types/supabase.ts
```

### Verificar configuración
```bash
supabase status
```

### Ver URL y keys
```bash
supabase status | grep -E "API URL|anon key"
```

## 💡 Tips Útiles

### Alias útiles (agregar a .bashrc o .zshrc)
```bash
alias sup-start='cd /ruta/proyecto && supabase start'
alias sup-stop='supabase stop'
alias sup-reset='supabase db reset'
alias sup-status='supabase status'
alias sup-logs='supabase logs --follow'
```

### Script para reiniciar todo
```bash
#!/bin/bash
supabase stop
supabase start
cd MODULO-2
npm run dev
```

### Script para backup diario
```bash
#!/bin/bash
DATE=$(date +%Y%m%d)
supabase db dump -f "backup_$DATE.sql"
echo "Backup creado: backup_$DATE.sql"
```

---

**Nota**: Reemplaza `uuid-del-usuario` con el UUID real del usuario en todos los comandos SQL.
