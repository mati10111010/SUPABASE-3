# 📚 Ejemplos de Uso - Funciones RPC

Este documento muestra cómo usar las funciones RPC de PostgreSQL desde el frontend.

## 1. fn_validar_apertura_caja

Verifica si un usuario tiene apertura de caja en una fecha específica.

### Desde SQL
```sql
SELECT fn_validar_apertura_caja(
  'uuid-del-usuario',
  '2025-11-26'
);
-- Retorna: true o false
```

### Desde Frontend (TypeScript)
```typescript
const { data, error } = await supabase.rpc('fn_validar_apertura_caja', {
  p_user_id: userId,
  p_fecha: '2025-11-26' // Opcional, por defecto es hoy
})

if (data) {
  console.log('Tiene apertura de caja')
} else {
  console.log('No tiene apertura de caja')
}
```

### Uso en el Hook
```typescript
import { useCaja } from '../hooks/useCaja'

const { validarApertura } = useCaja()

const tieneApertura = await validarApertura(userId)
```

## 2. fn_registrar_venta

Registra una venta completa con su detalle. Automáticamente descuenta el stock.

### Desde SQL
```sql
SELECT fn_registrar_venta(
  'uuid-del-usuario',
  'efectivo',
  '[
    {"product_id": 1, "quantity": 2, "unit_price": 3.50},
    {"product_id": 2, "quantity": 1.5, "unit_price": 2.80}
  ]'::jsonb
);
-- Retorna: ID de la venta creada
```

### Desde Frontend (TypeScript)
```typescript
const items = [
  {
    product_id: 1,
    quantity: 2,
    unit_price: 3.50
  },
  {
    product_id: 2,
    quantity: 1.5,
    unit_price: 2.80
  }
]

const { data: saleId, error } = await supabase.rpc('fn_registrar_venta', {
  p_user_id: userId,
  p_payment_method: 'efectivo',
  p_items: items
})

if (saleId) {
  console.log('Venta registrada con ID:', saleId)
}
```

### Uso en el Hook
```typescript
import { useVenta } from '../hooks/useVenta'

const { registrarVenta } = useVenta()

const items = [
  { product_id: 1, quantity: 2, unit_price: 3.50 },
  { product_id: 2, quantity: 1.5, unit_price: 2.80 }
]

const saleId = await registrarVenta(userId, 'efectivo', items)
```

### Manejo de Errores
```typescript
try {
  const saleId = await registrarVenta(userId, 'yape', items)
  if (saleId) {
    console.log('Venta exitosa')
  }
} catch (error) {
  if (error.message.includes('Stock insuficiente')) {
    alert('No hay suficiente stock para completar la venta')
  }
}
```

## 3. fn_obtener_dashboard_caja

Obtiene las estadísticas de caja del día.

### Desde SQL
```sql
SELECT * FROM fn_obtener_dashboard_caja(
  'uuid-del-usuario',
  '2025-11-26'
);

-- Retorna:
-- saldo_inicial | total_ingresos | total_salidas | total_ventas | saldo_final
-- 100.00        | 50.00          | 20.00         | 150.00       | 130.00
```

### Desde Frontend (TypeScript)
```typescript
const { data, error } = await supabase.rpc('fn_obtener_dashboard_caja', {
  p_user_id: userId,
  p_fecha: '2025-11-26' // Opcional, por defecto es hoy
})

// data es un array con un solo elemento
const dashboard = data[0]

console.log('Saldo inicial:', dashboard.saldo_inicial)
console.log('Total ingresos:', dashboard.total_ingresos)
console.log('Total salidas:', dashboard.total_salidas)
console.log('Total ventas:', dashboard.total_ventas)
console.log('Saldo final:', dashboard.saldo_final)
```

### Uso en el Hook
```typescript
import { useDashboard } from '../hooks/useDashboard'

const { data, obtenerDashboard } = useDashboard()

await obtenerDashboard(userId)

// Ahora 'data' contiene las estadísticas
console.log('Saldo final:', data.saldo_final)
```

## 4. Registrar Movimientos de Caja

No hay función RPC específica, se usa INSERT directo.

### Apertura de Caja
```typescript
const { error } = await supabase
  .from('cash_movements')
  .insert({
    user_id: userId,
    type: 'apertura',
    amount: 100.00,
    note: 'Apertura turno mañana'
  })
```

### Ingreso
```typescript
const { error } = await supabase
  .from('cash_movements')
  .insert({
    user_id: userId,
    type: 'ingreso',
    amount: 50.00,
    note: 'Ingreso por venta externa'
  })
```

### Salida
```typescript
const { error } = await supabase
  .from('cash_movements')
  .insert({
    user_id: userId,
    type: 'salida',
    amount: 30.00,
    note: 'Pago a proveedor'
  })
```

### Cierre
```typescript
const { error } = await supabase
  .from('cash_movements')
  .insert({
    user_id: userId,
    type: 'cierre',
    amount: 180.00,
    note: 'Cierre turno tarde | Esperado: 175.00 | Físico: 180.00 | Diferencia: +5.00'
  })
```

### Uso en el Hook
```typescript
import { useCaja } from '../hooks/useCaja'

const { registrarMovimiento } = useCaja()

// Apertura
await registrarMovimiento(userId, 'apertura', 100.00, 'Apertura turno mañana')

// Ingreso
await registrarMovimiento(userId, 'ingreso', 50.00, 'Ingreso extra')

// Salida
await registrarMovimiento(userId, 'salida', 30.00, 'Pago proveedor')

// Cierre
await registrarMovimiento(userId, 'cierre', 180.00, 'Cierre del día')
```

## 5. Consultas Directas a Tablas

### Obtener Productos
```typescript
const { data: products, error } = await supabase
  .from('products')
  .select('*')
  .order('name', { ascending: true })
```

### Obtener Productos con Stock
```typescript
const { data: products, error } = await supabase
  .from('products')
  .select('*')
  .gt('stock', 0) // Solo productos con stock
  .order('name', { ascending: true })
```

### Obtener Productos por Categoría
```typescript
const { data: products, error } = await supabase
  .from('products')
  .select('*')
  .eq('category_id', 1) // Categoría Frutas
  .order('name', { ascending: true })
```

### Obtener Ventas del Día
```typescript
const today = new Date().toISOString().split('T')[0]

const { data: sales, error } = await supabase
  .from('sales_header')
  .select(`
    *,
    sales_detail (
      *,
      products (name, unit)
    )
  `)
  .eq('user_id', userId)
  .gte('created_at', `${today}T00:00:00`)
  .lte('created_at', `${today}T23:59:59`)
  .order('created_at', { ascending: false })
```

### Obtener Movimientos de Caja del Día
```typescript
const today = new Date().toISOString().split('T')[0]

const { data: movements, error } = await supabase
  .from('cash_movements')
  .select('*')
  .eq('user_id', userId)
  .gte('created_at', `${today}T00:00:00`)
  .lte('created_at', `${today}T23:59:59`)
  .order('created_at', { ascending: true })
```

## 6. Ejemplo Completo: Flujo de Venta

```typescript
import { supabase } from './lib/supabaseClient'
import { useVenta } from './hooks/useVenta'
import { useDashboard } from './hooks/useDashboard'

async function realizarVentaCompleta() {
  // 1. Obtener usuario actual
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return

  // 2. Preparar items de la venta
  const items = [
    { product_id: 1, quantity: 2, unit_price: 3.50 },
    { product_id: 2, quantity: 1, unit_price: 2.80 }
  ]

  // 3. Registrar venta
  const { registrarVenta } = useVenta()
  const saleId = await registrarVenta(user.id, 'efectivo', items)

  if (saleId) {
    console.log('✅ Venta registrada:', saleId)

    // 4. Actualizar dashboard
    const { obtenerDashboard } = useDashboard()
    const dashboard = await obtenerDashboard(user.id)

    console.log('💰 Nuevo saldo:', dashboard.saldo_final)

    // 5. Recargar productos para ver stock actualizado
    const { data: products } = await supabase
      .from('products')
      .select('*')
      .order('name', { ascending: true })

    console.log('📦 Stock actualizado:', products)
  }
}
```

## 7. Ejemplo Completo: Flujo de Cierre de Caja

```typescript
import { useCaja } from './hooks/useCaja'
import { useDashboard } from './hooks/useDashboard'

async function cerrarCaja(userId: string, montoFisico: number) {
  // 1. Obtener dashboard para saber el saldo esperado
  const { obtenerDashboard } = useDashboard()
  const dashboard = await obtenerDashboard(userId)

  // 2. Calcular diferencia
  const diferencia = montoFisico - dashboard.saldo_final

  // 3. Crear nota con detalles
  const nota = `Cierre de caja | Esperado: ${dashboard.saldo_final.toFixed(2)} | Físico: ${montoFisico.toFixed(2)} | Diferencia: ${diferencia.toFixed(2)}`

  // 4. Registrar cierre
  const { registrarMovimiento } = useCaja()
  const success = await registrarMovimiento(userId, 'cierre', montoFisico, nota)

  if (success) {
    console.log('✅ Caja cerrada correctamente')
    
    if (Math.abs(diferencia) > 0.01) {
      console.log(`⚠️ Diferencia detectada: ${diferencia.toFixed(2)}`)
    } else {
      console.log('✅ Caja cuadrada perfectamente')
    }

    // 5. Cerrar sesión
    await supabase.auth.signOut()
  }
}
```

## 8. Manejo de Errores Comunes

### Error: Stock Insuficiente
```typescript
try {
  const saleId = await registrarVenta(userId, 'efectivo', items)
} catch (error) {
  if (error.message.includes('Stock insuficiente')) {
    // Mostrar mensaje al usuario
    alert('No hay suficiente stock para uno o más productos')
    
    // Recargar productos para ver stock actual
    const { data: products } = await supabase
      .from('products')
      .select('*')
    
    // Actualizar UI con stock real
  }
}
```

### Error: Sin Apertura de Caja
```typescript
const { validarApertura } = useCaja()
const tieneApertura = await validarApertura(userId)

if (!tieneApertura) {
  // Mostrar modal de apertura
  setShowOpeningModal(true)
}
```

### Error: Usuario No Autenticado
```typescript
const { data: { user }, error } = await supabase.auth.getUser()

if (error || !user) {
  // Redirigir a login
  window.location.href = '/login'
}
```

---

**Nota**: Todos estos ejemplos están implementados en los hooks personalizados (`useCaja`, `useVenta`, `useDashboard`) para facilitar su uso en los componentes.
