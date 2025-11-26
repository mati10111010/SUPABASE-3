// Tipos basados en la estructura de la base de datos

export type UserRole = 'admin' | 'cajero'

export type CashMovementType = 'apertura' | 'ingreso' | 'salida' | 'cierre'

export type PaymentMethod = 'efectivo' | 'yape' | 'plin' | 'tarjeta'

export interface User {
  id: string
  email: string
  role: UserRole
  created_at: string
}

export interface Category {
  id: number
  name: string
  slug: string
}

export interface Product {
  id: number
  name: string
  price: number
  unit: string
  category_id: number
  image_url: string | null
  stock: number
  created_at: string
}

export interface CashMovement {
  id: number
  user_id: string
  type: CashMovementType
  amount: number
  note: string | null
  created_at: string
}

export interface SalesHeader {
  id: number
  user_id: string
  total: number
  payment_method: PaymentMethod
  created_at: string
  correlativo: number | null
}

export interface SalesDetail {
  id: number
  sale_id: number
  product_id: number
  quantity: number
  unit_price: number
  subtotal: number
}

// Tipos para el carrito
export interface CartItem {
  product: Product
  quantity: number
}

// Tipos para las funciones RPC
export interface DashboardData {
  saldo_inicial: number
  total_ingresos: number
  total_salidas: number
  total_ventas: number
  saldo_final: number
}

export interface SaleItem {
  product_id: number
  quantity: number
  unit_price: number
}
