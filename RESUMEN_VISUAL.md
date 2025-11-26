# 🎨 Resumen Visual - POS Verdulería

## 📱 Pantallas Implementadas

### 1. Login
```
┌─────────────────────────────────────┐
│         🔐 POS Verdulería          │
│                                     │
│  ┌───────────────────────────────┐ │
│  │ Correo electrónico            │ │
│  │ [usuario@ejemplo.com        ] │ │
│  └───────────────────────────────┘ │
│                                     │
│  ┌───────────────────────────────┐ │
│  │ Contraseña                    │ │
│  │ [••••••••                   ] │ │
│  └───────────────────────────────┘ │
│                                     │
│  ┌───────────────────────────────┐ │
│  │    [Iniciar sesión]           │ │
│  └───────────────────────────────┘ │
└─────────────────────────────────────┘
```

### 2. Modal de Apertura de Caja
```
┌─────────────────────────────────────┐
│    💰 Apertura de Caja             │
│                                     │
│  Monto inicial (S/)                │
│  ┌───────────────────────────────┐ │
│  │ [100.00                     ] │ │
│  └───────────────────────────────┘ │
│                                     │
│  Nota / Observaciones              │
│  ┌───────────────────────────────┐ │
│  │ Apertura turno mañana         │ │
│  │                               │ │
│  └───────────────────────────────┘ │
│                                     │
│  [Cancelar]      [Abrir Caja]      │
└─────────────────────────────────────┘
```

### 3. Dashboard Principal
```
┌──────────────────────────────────────────────────────────────────┐
│ POS Verdulería                    [↑Ingreso][↓Salida][🔒Cerrar] │
│ usuario@ejemplo.com                                      [Salir] │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐                  │
│ │💰    │ │📈    │ │📉    │ │💵    │ │💰    │                  │
│ │Saldo │ │Ingre │ │Sali  │ │Ven   │ │Saldo │                  │
│ │Inic. │ │sos   │ │das   │ │tas   │ │Final │                  │
│ │100.00│ │50.00 │ │20.00 │ │150.00│ │280.00│                  │
│ └──────┘ └──────┘ └──────┘ └──────┘ └──────┘                  │
│                                                                  │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  [PUNTO DE VENTA - Ver abajo]                                   │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

### 4. Punto de Venta (POS)
```
┌────────────────────────────────────────────────────────────────────────┐
│ PRODUCTOS                                    │ CARRITO                 │
├──────────────────────────────────────────────┼─────────────────────────┤
│ 🔍 [Buscar producto...              ]        │ 🛒 Carrito      [🗑️]    │
│                                              │                         │
│ [Todas][Frutas][Verduras][Tubérculos]...    │ Manzana x2              │
│                                              │ S/ 3.50 x 2 = S/ 7.00   │
│ ┌────┐ ┌────┐ ┌────┐ ┌────┐                │ [-][2][+][🗑️]          │
│ │🍎  │ │🍌  │ │🍊  │ │🍇  │                │                         │
│ │Manz│ │Plát│ │Nara│ │Uva │                │ Plátano x1              │
│ │ana │ │ano │ │nja │ │    │                │ S/ 2.80 x 1 = S/ 2.80   │
│ │3.50│ │2.80│ │3.00│ │8.50│                │ [-][1][+][🗑️]          │
│ │kg  │ │kg  │ │kg  │ │kg  │                │                         │
│ │📦50│ │📦80│ │📦60│ │📦30│                │ ─────────────────────   │
│ └────┘ └────┘ └────┘ └────┘                │ Total: S/ 9.80          │
│                                              │                         │
│ ┌────┐ ┌────┐ ┌────┐ ┌────┐                │ Método de pago:         │
│ │🥕  │ │🥬  │ │🥦  │ │🍅  │                │ [Efectivo ▼]            │
│ │Zana│ │Lech│ │Bróc│ │Toma│                │                         │
│ │hori│ │uga │ │oli │ │te  │                │ [Confirmar Venta]       │
│ │3.20│ │2.50│ │5.00│ │4.50│                │                         │
│ │kg  │ │und │ │kg  │ │kg  │                │                         │
│ │📦55│ │📦40│ │📦35│ │📦70│                │                         │
│ └────┘ └────┘ └────┘ └────┘                │                         │
└──────────────────────────────────────────────┴─────────────────────────┘
```

### 5. Modal de Movimiento (Ingreso/Salida)
```
┌─────────────────────────────────────┐
│    📈 Registrar Ingreso            │
│                                     │
│  Monto (S/)                        │
│  ┌───────────────────────────────┐ │
│  │ [50.00                      ] │ │
│  └───────────────────────────────┘ │
│                                     │
│  Motivo / Descripción              │
│  ┌───────────────────────────────┐ │
│  │ Ingreso por venta externa     │ │
│  │                               │ │
│  └───────────────────────────────┘ │
│                                     │
│  [Cancelar]      [Registrar]       │
└─────────────────────────────────────┘
```

### 6. Modal de Cierre de Caja
```
┌─────────────────────────────────────┐
│    🔒 Cierre de Caja               │
│                                     │
│  ┌─ Resumen del día ──────────────┐│
│  │ Saldo inicial:    S/ 100.00    ││
│  │ Ventas:         + S/ 150.00    ││
│  │ Ingresos:       + S/  50.00    ││
│  │ Salidas:        - S/  20.00    ││
│  │ ─────────────────────────────  ││
│  │ Saldo esperado:   S/ 280.00    ││
│  └────────────────────────────────┘│
│                                     │
│  Monto físico en caja (S/)         │
│  ┌───────────────────────────────┐ │
│  │ [280.00                     ] │ │
│  └───────────────────────────────┘ │
│                                     │
│  ✅ Diferencia: S/ 0.00            │
│                                     │
│  Observaciones                     │
│  ┌───────────────────────────────┐ │
│  │ Cierre turno tarde            │ │
│  └───────────────────────────────┘ │
│                                     │
│  [Cancelar]      [Cerrar Caja]     │
└─────────────────────────────────────┘
```

## 🎨 Paleta de Colores

### Colores Principales
```
Verde (Acciones positivas)
  ├─ bg-green-600    #059669  ■ Botones principales
  ├─ bg-green-100    #D1FAE5  ■ Fondos suaves
  └─ text-green-600  #059669  ■ Textos

Rojo (Acciones negativas)
  ├─ bg-red-600      #DC2626  ■ Salidas, eliminar
  ├─ bg-red-100      #FEE2E2  ■ Fondos de error
  └─ text-red-600    #DC2626  ■ Textos de error

Naranja (Cierre)
  ├─ bg-orange-600   #EA580C  ■ Botón cerrar caja
  ├─ bg-orange-100   #FFEDD5  ■ Fondo modal cierre
  └─ text-orange-600 #EA580C  ■ Texto cierre

Azul (Información)
  ├─ bg-blue-600     #2563EB  ■ Información
  ├─ bg-blue-100     #DBEAFE  ■ Fondos info
  └─ text-blue-600   #2563EB  ■ Textos info

Gris (Neutral)
  ├─ bg-gray-50      #F9FAFB  ■ Fondo general
  ├─ bg-gray-100     #F3F4F6  ■ Fondos secundarios
  └─ text-gray-600   #4B5563  ■ Textos secundarios
```

## 🔤 Tipografía

```
Títulos principales:    text-2xl font-bold
Títulos secundarios:    text-xl font-semibold
Subtítulos:            text-lg font-semibold
Texto normal:          text-sm
Texto pequeño:         text-xs
```

## 📐 Espaciado

```
Padding contenedores:   p-4, p-6
Gaps entre elementos:   gap-2, gap-3, gap-4
Margin bottom:          mb-2, mb-4, mb-6
Rounded corners:        rounded-lg, rounded-xl, rounded-2xl
```

## 🎭 Iconos Utilizados

```
Login:           LogIn
Apertura:        DollarSign
Dashboard:       Wallet, TrendingUp, TrendingDown
Productos:       Search, ShoppingCart
Carrito:         Plus, Minus, Trash2
Acciones:        TrendingUp, TrendingDown, Lock
Éxito:           CheckCircle
Error:           AlertCircle
Cerrar:          X, LogOut
```

## 📊 Componentes UI

### Botones
```
Primario (Verde):
  bg-green-600 hover:bg-green-700 text-white

Secundario (Borde):
  border border-gray-300 hover:bg-gray-50

Peligro (Rojo):
  bg-red-600 hover:bg-red-700 text-white

Deshabilitado:
  bg-gray-300 cursor-not-allowed opacity-60
```

### Inputs
```
Normal:
  border border-gray-300 rounded-lg px-3 py-2
  focus:ring-2 focus:ring-green-500

Con icono:
  pl-9 (para dejar espacio al icono)

Textarea:
  resize-none rows={3}
```

### Tarjetas
```
Estadísticas:
  bg-white rounded-xl shadow-sm p-4
  hover:shadow-md transition-shadow

Productos:
  border rounded-xl p-3
  hover:shadow-md hover:border-green-500
```

### Modales
```
Overlay:
  fixed inset-0 bg-black/40 backdrop-blur-sm

Contenido:
  bg-white rounded-2xl shadow-xl p-6
  max-w-md
```

## 🎬 Animaciones

### Transiciones
```
Botones:        transition-colors
Tarjetas:       transition-shadow
Modales:        backdrop-blur-sm
Loading:        animate-spin
```

### Estados
```
Hover:          hover:bg-*, hover:shadow-*
Focus:          focus:ring-2, focus:ring-*
Disabled:       disabled:opacity-60, disabled:cursor-not-allowed
Active:         active:scale-95
```

## 📱 Responsive Design

### Breakpoints
```
Mobile:         < 768px   (1 columna)
Tablet:         768px+    (2 columnas)
Desktop:        1024px+   (3-4 columnas)
Large:          1280px+   (4+ columnas)
```

### Grid de Productos
```
Mobile:         grid-cols-2
Tablet:         lg:grid-cols-3
Desktop:        xl:grid-cols-4
```

## 🎯 Estados Visuales

### Éxito
```
bg-green-50 border-green-200 text-green-700
✅ Venta registrada correctamente
```

### Error
```
bg-red-50 border-red-200 text-red-700
❌ No se pudo registrar la venta
```

### Advertencia
```
bg-yellow-50 border-yellow-200 text-yellow-700
⚠️ Diferencia detectada en cierre
```

### Información
```
bg-blue-50 border-blue-200 text-blue-700
ℹ️ Resumen del día
```

## 🔄 Flujo Visual

```
1. LOGIN
   ↓
2. VALIDACIÓN
   ↓
3. ¿Tiene apertura?
   ├─ NO → MODAL APERTURA → DASHBOARD
   └─ SÍ → DASHBOARD
   
4. DASHBOARD
   ├─ Ver estadísticas
   ├─ Realizar ventas
   ├─ Registrar movimientos
   └─ Cerrar caja → LOGOUT
```

## 📸 Capturas de Pantalla (Conceptual)

### Vista Desktop
```
┌────────────────────────────────────────────────────────────┐
│ Header: Logo + Usuario + Botones de acción                │
├────────────────────────────────────────────────────────────┤
│ Dashboard: 5 tarjetas de estadísticas                      │
├────────────────────────────────────────────────────────────┤
│ POS: Productos (70%) | Carrito (30%)                       │
│                                                            │
│ ┌──────────────────────┐  ┌──────────────┐               │
│ │                      │  │              │               │
│ │   Grid Productos     │  │   Carrito    │               │
│ │                      │  │              │               │
│ └──────────────────────┘  └──────────────┘               │
└────────────────────────────────────────────────────────────┘
```

### Vista Mobile
```
┌──────────────────┐
│ Header compacto  │
├──────────────────┤
│ Stats (scroll →) │
├──────────────────┤
│                  │
│   Productos      │
│   (2 columnas)   │
│                  │
├──────────────────┤
│   Carrito        │
│   (expandible)   │
└──────────────────┘
```

---

**Nota**: Este es un resumen visual conceptual. El diseño real puede variar ligeramente según el navegador y dispositivo.
