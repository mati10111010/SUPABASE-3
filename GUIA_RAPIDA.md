# 🚀 Guía Rápida - POS Verdulería

## Paso 1: Iniciar Supabase CLI

```bash
cd ..
supabase start
```

Espera a que termine y copia:
- **API URL**: http://127.0.0.1:54321
- **anon key**: (la clave que aparece en la terminal)

## Paso 2: Configurar Variables de Entorno

Edita el archivo `MODULO-2/.env.local`:

```env
VITE_SUPABASE_URL=http://127.0.0.1:54321
VITE_SUPABASE_ANON_KEY=tu_anon_key_copiada_aqui
```

## Paso 3: Crear Usuario de Prueba

### Opción A: Desde el Panel de Supabase

1. Abre: http://127.0.0.1:54323 (Supabase Studio)
2. Ve a **Authentication** → **Users**
3. Click en **Add user** → **Create new user**
4. Ingresa:
   - Email: `cajero@test.com`
   - Password: `123456`
5. Click en **Create user**
6. **COPIA EL UUID** del usuario creado

### Opción B: Desde SQL Editor

```sql
-- Esto lo hace Supabase Auth automáticamente cuando creas el usuario
-- Solo necesitas el UUID después
```

## Paso 4: Insertar Usuario en Tabla `users`

1. Ve a **SQL Editor** en Supabase Studio
2. Ejecuta (reemplaza el UUID):

```sql
-- Reemplaza 'UUID_COPIADO_AQUI' con el UUID real del paso 3
INSERT INTO public.users (id, email, role)
VALUES ('UUID_COPIADO_AQUI', 'cajero@test.com', 'cajero');
```

## Paso 5: Insertar Datos de Prueba

En el mismo SQL Editor, ejecuta el contenido del archivo `seed-data.sql`:

```sql
-- Copia y pega todo el contenido de seed-data.sql
-- Esto insertará categorías y productos de ejemplo
```

## Paso 6: Instalar Dependencias

```bash
cd MODULO-2
npm install
```

## Paso 7: Iniciar el Frontend

```bash
npm run dev
```

Abre: http://localhost:5173

## Paso 8: Probar el Sistema

### Login
- Email: `cajero@test.com`
- Password: `123456`

### Apertura de Caja
1. Ingresa monto inicial: `100.00`
2. Nota: "Apertura turno mañana"
3. Click en **Abrir Caja**

### Realizar una Venta
1. Busca productos o filtra por categoría
2. Click en productos para agregar al carrito
3. Ajusta cantidades si es necesario
4. Selecciona método de pago
5. Click en **Confirmar Venta**

### Registrar Movimientos
- **Ingreso**: Click en botón "Ingreso" (ej: ingreso extra)
- **Salida**: Click en botón "Salida" (ej: pago a proveedor)

### Cerrar Caja
1. Click en **Cerrar Caja**
2. Ingresa el monto físico contado
3. Verifica la diferencia
4. Click en **Cerrar Caja**
5. El sistema cerrará sesión automáticamente

## 🎯 Funcionalidades Clave

### Dashboard en Tiempo Real
- Saldo inicial
- Total de ingresos
- Total de salidas
- Total de ventas
- Saldo final calculado

### Validaciones Automáticas
- ✅ Stock insuficiente → Error al vender
- ✅ Sin apertura de caja → Modal obligatorio
- ✅ Descuento automático de stock
- ✅ Cálculo automático de totales

### Seguridad
- ✅ Row Level Security (RLS)
- ✅ Políticas por usuario
- ✅ Validación de sesión
- ✅ Constraints en BD

## 🐛 Solución de Problemas

### Error: "No se pudo obtener el usuario actual"
- Verifica que Supabase CLI esté corriendo
- Verifica las variables de entorno en `.env.local`

### Error: "Usuario no registrado en el sistema"
- Asegúrate de haber insertado el usuario en la tabla `users`
- Verifica que el UUID coincida con el de Supabase Auth

### Error: "Stock insuficiente"
- Verifica el stock del producto en la BD
- Actualiza el stock si es necesario:
```sql
UPDATE public.products
SET stock = 100
WHERE id = 1;
```

### No aparecen productos
- Verifica que ejecutaste el script `seed-data.sql`
- Revisa la consola del navegador para errores

### Error de conexión
- Verifica que Supabase CLI esté corriendo: `supabase status`
- Verifica la URL en `.env.local`

## 📊 Consultas Útiles

### Ver todas las ventas del día
```sql
SELECT 
  sh.id,
  sh.correlativo,
  sh.total,
  sh.payment_method,
  sh.created_at,
  u.email
FROM sales_header sh
JOIN users u ON sh.user_id = u.id
WHERE sh.created_at::date = CURRENT_DATE
ORDER BY sh.created_at DESC;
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

### Ver productos con bajo stock
```sql
SELECT name, stock, unit
FROM products
WHERE stock < 10
ORDER BY stock;
```

### Actualizar stock de un producto
```sql
UPDATE products
SET stock = stock + 50
WHERE id = 1;
```

## 🎨 Personalización

### Cambiar categorías
Edita el array `CATEGORIES` en `components/POSView.tsx`

### Cambiar métodos de pago
Edita el tipo `PaymentMethod` en `types/database.types.ts`

### Cambiar colores
Modifica las clases de Tailwind en los componentes

## 📝 Notas Importantes

1. **Cierre de caja**: Al cerrar caja, el sistema cierra la sesión automáticamente
2. **Una apertura por día**: Solo se permite una apertura de caja por usuario por día
3. **Stock en tiempo real**: El stock se actualiza automáticamente con cada venta
4. **Triggers automáticos**: No necesitas descontar stock manualmente

## 🚀 Próximos Pasos

Una vez que todo funcione:
1. Crea más usuarios (admin y cajeros)
2. Agrega más productos
3. Personaliza las categorías
4. Ajusta los precios según tu negocio

---

**¿Necesitas ayuda?** Revisa el archivo `README_IMPLEMENTACION.md` para más detalles técnicos.
