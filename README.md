# 🛒 POS Verdulería - Sistema de Punto de Venta

Sistema completo de Punto de Venta (POS) para verdulería, construido con React, TypeScript y Supabase CLI local.

## ✨ Características

### 🔐 Autenticación
- Login con Supabase Auth
- Validación de usuarios en base de datos
- Sesión persistente
- Control de roles (admin/cajero)

### 💰 Gestión de Caja
- Apertura de caja con monto inicial
- Validación automática de apertura
- Registro de ingresos y salidas
- Cierre de caja con validación de diferencias
- Dashboard en tiempo real con estadísticas

### 🛍️ Punto de Venta
- Catálogo de productos con imágenes
- Filtrado por 10 categorías
- Búsqueda de productos
- Carrito de compras inteligente
- Control de stock en tiempo real
- Múltiples métodos de pago
- Descuento automático de stock

### 📊 Dashboard
- Saldo inicial del día
- Total de ingresos
- Total de salidas
- Total de ventas
- Saldo final calculado

## 🚀 Stack Tecnológico

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Base de Datos**: PostgreSQL (Supabase CLI)
- **Autenticación**: Supabase Auth
- **Estilos**: Tailwind CSS
- **Iconos**: Lucide React
- **Funciones**: PostgreSQL RPC Functions

## 📦 Instalación Rápida

### 1. Iniciar Supabase CLI
```bash
cd ..
supabase start
```

### 2. Configurar Variables de Entorno
Edita `MODULO-2/.env.local`:
```env
VITE_SUPABASE_URL=http://127.0.0.1:54321
VITE_SUPABASE_ANON_KEY=tu_anon_key_aqui
```

### 3. Crear Usuario de Prueba
1. Abre http://127.0.0.1:54323 (Supabase Studio)
2. Ve a Authentication → Users → Add user
3. Crea usuario: `cajero@test.com` / `123456`
4. Copia el UUID del usuario

### 4. Insertar Usuario en BD
En SQL Editor:
```sql
INSERT INTO public.users (id, email, role)
VALUES ('UUID_COPIADO', 'cajero@test.com', 'cajero');
```

### 5. Insertar Datos de Prueba
Ejecuta el contenido de `seed-data.sql` en SQL Editor

### 6. Iniciar Frontend
```bash
cd MODULO-2
npm install
npm run dev
```

Abre: http://localhost:5173

## 📁 Estructura del Proyecto

```
MODULO-2/
├── components/          # Componentes React
│   ├── Login.tsx
│   ├── OpeningModal.tsx
│   ├── MainDashboard.tsx
│   ├── DashboardStats.tsx
│   ├── POSView.tsx
│   ├── CashMovementModal.tsx
│   └── CloseCashModal.tsx
├── hooks/              # Hooks personalizados
│   ├── useCaja.ts
│   ├── useVenta.ts
│   └── useDashboard.ts
├── types/              # Tipos TypeScript
│   └── database.types.ts
├── lib/                # Configuración
│   └── supabaseClient.ts
├── App.tsx             # Componente principal
└── index.tsx           # Entry point
```

## 🔧 Funciones RPC Implementadas

### fn_validar_apertura_caja
Verifica si hay apertura de caja para un usuario en una fecha.
```typescript
const tieneApertura = await validarApertura(userId)
```

### fn_registrar_venta
Registra una venta completa con descuento automático de stock.
```typescript
const saleId = await registrarVenta(userId, 'efectivo', items)
```

### fn_obtener_dashboard_caja
Obtiene estadísticas del día en tiempo real.
```typescript
const dashboard = await obtenerDashboard(userId)
```

## 📚 Documentación

- **[GUIA_RAPIDA.md](./GUIA_RAPIDA.md)**: Guía paso a paso para configurar
- **[README_IMPLEMENTACION.md](./README_IMPLEMENTACION.md)**: Documentación técnica completa
- **[EJEMPLOS_RPC.md](./EJEMPLOS_RPC.md)**: Ejemplos de uso de funciones RPC
- **[CAMBIOS_TECNICOS.md](./CAMBIOS_TECNICOS.md)**: Resumen de cambios técnicos
- **[COMANDOS_UTILES.md](./COMANDOS_UTILES.md)**: Comandos útiles para desarrollo

## 🎯 Flujo de Uso

1. **Login** → Usuario ingresa credenciales
2. **Validación** → Sistema verifica apertura de caja
3. **Apertura** → Si no hay apertura, muestra modal
4. **Dashboard** → Muestra estadísticas en tiempo real
5. **Ventas** → Registra ventas con descuento automático de stock
6. **Movimientos** → Registra ingresos/salidas adicionales
7. **Cierre** → Cierra caja con validación de diferencias

## 🔐 Seguridad

- Row Level Security (RLS) habilitado
- Políticas de acceso por usuario
- Validación de stock en triggers
- Constraints en base de datos
- Sesiones seguras con Supabase Auth

## 🧪 Testing

### Credenciales de Prueba
- Email: `cajero@test.com`
- Password: `123456`

### Flujo de Prueba
1. Login con credenciales
2. Abrir caja con S/ 100.00
3. Realizar ventas de productos
4. Registrar ingreso de S/ 50.00
5. Registrar salida de S/ 30.00
6. Cerrar caja y verificar diferencia

## 🐛 Solución de Problemas

### Error: "No se pudo obtener el usuario"
- Verifica que Supabase CLI esté corriendo: `supabase status`
- Verifica las variables de entorno en `.env.local`

### Error: "Usuario no registrado"
- Asegúrate de insertar el usuario en la tabla `users`
- Verifica que el UUID coincida con Supabase Auth

### No aparecen productos
- Ejecuta el script `seed-data.sql`
- Verifica la consola del navegador

## 📊 Comandos Útiles

```bash
# Iniciar Supabase
supabase start

# Ver estado
supabase status

# Detener Supabase
supabase stop

# Resetear BD (limpia datos)
supabase db reset

# Ver logs
supabase logs --follow

# Iniciar frontend
npm run dev

# Build para producción
npm run build
```

## 🚀 Próximas Mejoras

- [ ] Reportes de ventas por período
- [ ] Gestión de productos (CRUD)
- [ ] Historial de movimientos
- [ ] Impresión de tickets
- [ ] Gráficos de ventas
- [ ] Exportación a Excel/PDF
- [ ] Modo offline

## 📝 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor, abre un issue o pull request.

---

**Versión**: 1.0.0  
**Última actualización**: Noviembre 2025  
**Desarrollado con**: ❤️ y ☕
