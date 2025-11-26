# POS Verdulería - Implementación Completa

## 🎯 Descripción

Sistema de Punto de Venta (POS) completo para verdulería, integrado con Supabase CLI local. Incluye gestión de caja, ventas, productos, y dashboard en tiempo real.

## 🚀 Características Implementadas

### ✅ Autenticación
- Login con Supabase Auth
- Validación de usuarios en tabla `users`
- Sesión persistente
- Logout seguro

### ✅ Gestión de Caja
- **Apertura de caja**: Registro de monto inicial
- **Validación automática**: Verifica si hay apertura antes de acceder al POS
- **Movimientos de caja**: Ingresos y salidas con descripción
- **Cierre de caja**: Comparación entre saldo esperado y físico
- **Dashboard en tiempo real**: Estadísticas del día usando `fn_obtener_dashboard_caja`

### ✅ Punto de Venta (POS)
- Catálogo de productos con imágenes
- Filtrado por categorías (10 categorías)
- Búsqueda de productos
- Carrito de compras con control de cantidad
- Validación de stock en tiempo real
- Múltiples métodos de pago (efectivo, yape, plin, tarjeta)
- Registro de ventas usando `fn_registrar_venta`
- Descuento automático de stock mediante triggers

### ✅ Funciones RPC Implementadas
- `fn_validar_apertura_caja`: Verifica si hay apertura de caja
- `fn_registrar_venta`: Registra venta completa con detalle
- `fn_obtener_dashboard_caja`: Obtiene estadísticas del día

### ✅ Arquitectura
- **Hooks personalizados**: `useCaja`, `useVenta`, `useDashboard`
- **Tipos TypeScript**: Basados en la estructura de la BD
- **Componentes modulares**: Separación de responsabilidades
- **Validaciones**: Frontend y backend (triggers)

## 📁 Estructura del Proyecto

```
MODULO-2/
├── components/
│   ├── Login.tsx                 # Pantalla de login
│   ├── OpeningModal.tsx          # Modal de apertura de caja
│   ├── MainDashboard.tsx         # Dashboard principal
│   ├── DashboardStats.tsx        # Estadísticas de caja
│   ├── POSView.tsx               # Vista del punto de venta
│   ├── CashMovementModal.tsx     # Modal para ingresos/salidas
│   └── CloseCashModal.tsx        # Modal de cierre de caja
├── hooks/
│   ├── useCaja.ts                # Hook para gestión de caja
│   ├── useVenta.ts               # Hook para registro de ventas
│   └── useDashboard.ts           # Hook para dashboard
├── types/
│   └── database.types.ts         # Tipos TypeScript de la BD
├── lib/
│   └── supabaseClient.ts         # Cliente de Supabase
├── App.tsx                       # Componente principal
└── .env.local                    # Variables de entorno
```

## 🔧 Configuración

### 1. Variables de Entorno

Asegúrate de tener el archivo `.env.local` con:

```env
VITE_SUPABASE_URL=http://127.0.0.1:54321
VITE_SUPABASE_ANON_KEY=tu_anon_key_aqui
```

### 2. Iniciar Supabase CLI

```bash
cd ..
supabase start
```

### 3. Instalar Dependencias

```bash
cd MODULO-2
npm install
```

### 4. Iniciar el Frontend

```bash
npm run dev
```

## 📊 Base de Datos

### Tablas Principales

- **users**: Usuarios del sistema (admin, cajero)
- **products**: Catálogo de productos con stock
- **categories**: Categorías de productos
- **cash_movements**: Movimientos de caja (apertura, ingreso, salida, cierre)
- **sales_header**: Cabecera de ventas
- **sales_detail**: Detalle de ventas

### Funciones PostgreSQL

1. **fn_validar_apertura_caja(p_user_id, p_fecha)**
   - Verifica si el usuario tiene apertura de caja en la fecha
   - Retorna: boolean

2. **fn_registrar_venta(p_user_id, p_payment_method, p_items)**
   - Registra una venta completa con su detalle
   - Retorna: ID de la venta
   - Trigger automático descuenta stock

3. **fn_obtener_dashboard_caja(p_user_id, p_fecha)**
   - Obtiene estadísticas del día
   - Retorna: saldo_inicial, total_ingresos, total_salidas, total_ventas, saldo_final

### Triggers

- **trg_sales_detail_update_stock**: Descuenta stock automáticamente al registrar venta
- **trg_sales_header_correlativo**: Asigna correlativo automático a ventas

## 🔐 Seguridad

- Row Level Security (RLS) habilitado en todas las tablas
- Políticas de acceso por usuario
- Validación de stock antes de venta
- Constraints en base de datos

## 🎨 Mejoras Visuales

- Diseño moderno con Tailwind CSS
- Iconos con Lucide React
- Animaciones y transiciones suaves
- Responsive design
- Estados de carga y error
- Feedback visual en acciones

## 📝 Flujo de Uso

1. **Login**: Usuario ingresa con email y contraseña
2. **Validación**: Sistema verifica si hay apertura de caja
3. **Apertura**: Si no hay apertura, muestra modal para abrir caja
4. **Dashboard**: Muestra estadísticas del día en tiempo real
5. **POS**: Usuario puede registrar ventas
6. **Movimientos**: Registrar ingresos/salidas adicionales
7. **Cierre**: Al finalizar, cerrar caja con conteo físico

## 🧪 Datos de Prueba

Para probar el sistema, necesitas:

1. **Crear usuarios en Supabase Auth**
2. **Insertar el usuario en la tabla `users`**:
```sql
INSERT INTO users (id, email, role)
VALUES ('uuid-del-usuario-auth', 'cajero@ejemplo.com', 'cajero');
```

3. **Insertar categorías y productos**

## 🐛 Manejo de Errores

- Validación de stock insuficiente
- Mensajes de error claros
- Logs en consola para debugging
- Rollback automático en transacciones

## 🚀 Próximas Mejoras (Opcionales)

- [ ] Reportes de ventas por período
- [ ] Gestión de productos (CRUD)
- [ ] Historial de movimientos de caja
- [ ] Impresión de tickets
- [ ] Gráficos de ventas
- [ ] Exportación a Excel/PDF
- [ ] Modo offline con sincronización

## 📞 Soporte

Si encuentras algún problema:
1. Verifica que Supabase CLI esté corriendo
2. Revisa las variables de entorno
3. Verifica los logs en consola del navegador
4. Revisa los logs de Supabase CLI

---

**Versión**: 1.0.0  
**Última actualización**: 2025
