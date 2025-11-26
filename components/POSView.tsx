import React, { useEffect, useMemo, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { Search, ShoppingCart, Trash2, Plus, Minus, CheckCircle } from 'lucide-react'
import { useVenta } from '../hooks/useVenta'
import type { Product, Category, CartItem, PaymentMethod } from '../types/database.types'

type POSViewProps = {
  userId: string
  onSaleComplete: () => void
}

const CATEGORIES: Category[] = [
  { id: 1, name: 'Frutas', slug: 'frutas' },
  { id: 2, name: 'Verduras', slug: 'verduras' },
  { id: 3, name: 'Tubérculos', slug: 'tuberculos' },
  { id: 4, name: 'Frutales', slug: 'frutales' },
  { id: 5, name: 'Hortalizas', slug: 'hortalizas' },
  { id: 6, name: 'Bulbos', slug: 'bulbos' },
  { id: 7, name: 'Legumbres', slug: 'legumbres' },
  { id: 8, name: 'Cítricos', slug: 'citricos' },
  { id: 9, name: 'Tropicales', slug: 'tropicales' },
  { id: 10, name: 'Hierbas', slug: 'hierbas' }
]

const POSView: React.FC<POSViewProps> = ({ userId, onSaleComplete }) => {
  const [products, setProducts] = useState<Product[]>([])
  const [loadingProducts, setLoadingProducts] = useState(true)
  const [errorProducts, setErrorProducts] = useState<string | null>(null)

  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null)
  const [search, setSearch] = useState('')

  const [cart, setCart] = useState<CartItem[]>([])
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('efectivo')

  const { loading: savingSale, error: saleError, registrarVenta } = useVenta()
  const [saleSuccess, setSaleSuccess] = useState(false)

  // Cargar productos
  useEffect(() => {
    const loadProducts = async () => {
      setLoadingProducts(true)
      setErrorProducts(null)

      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('name', { ascending: true })

      if (error) {
        console.error('Error cargando productos:', error)
        setErrorProducts('No se pudieron cargar los productos')
        setLoadingProducts(false)
        return
      }

      setProducts((data || []) as Product[])
      setLoadingProducts(false)
    }

    loadProducts()
  }, [])

  // Productos filtrados
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchCategory = selectedCategoryId === null || p.category_id === selectedCategoryId
      const matchSearch = search.trim() === '' || p.name.toLowerCase().includes(search.toLowerCase())
      return matchCategory && matchSearch
    })
  }, [products, selectedCategoryId, search])

  // Manejo de carrito
  const addToCart = (product: Product) => {
    if (product.stock <= 0) {
      return
    }

    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id)
      if (existing) {
        const newQty = existing.quantity + 1
        if (newQty > product.stock) {
          return prev
        }
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: newQty } : item
        )
      }
      return [...prev, { product, quantity: 1 }]
    })
  }

  const updateQuantity = (productId: number, quantity: number) => {
    const product = products.find(p => p.id === productId)
    if (!product) return

    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.product.id !== productId))
      return
    }

    if (quantity > product.stock) {
      return
    }

    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    )
  }

  const removeFromCart = (productId: number) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId))
  }

  const clearCart = () => {
    setCart([])
    setSaleSuccess(false)
  }

  const total = useMemo(
    () => cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0),
    [cart]
  )

  // Confirmar venta usando RPC
  const handleConfirmSale = async () => {
    setSaleSuccess(false)

    if (cart.length === 0) {
      return
    }

    const items = cart.map((item) => ({
      product_id: item.product.id,
      quantity: item.quantity,
      unit_price: item.product.price
    }))

    const saleId = await registrarVenta(userId, paymentMethod, items)

    if (saleId) {
      setSaleSuccess(true)
      clearCart()
      onSaleComplete()

      // Recargar productos para actualizar stock
      const { data } = await supabase
        .from('products')
        .select('*')
        .order('name', { ascending: true })
      
      if (data) {
        setProducts(data as Product[])
      }

      setTimeout(() => setSaleSuccess(false), 3000)
    }
  }

  return (
    <div className="flex h-full w-full gap-6">
      {/* Columna izquierda: productos */}
      <div className="flex flex-col flex-1 bg-white rounded-2xl shadow-md p-4">
        {/* Buscador */}
        <div className="flex items-center gap-3 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar producto..."
              className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Filtro por categorías */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
          <button
            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
              selectedCategoryId === null
                ? 'bg-green-600 text-white border-green-600'
                : 'bg-white text-gray-700 border-gray-300 hover:border-green-500'
            }`}
            onClick={() => setSelectedCategoryId(null)}
          >
            Todas
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border whitespace-nowrap transition-colors ${
                selectedCategoryId === cat.id
                  ? 'bg-green-600 text-white border-green-600'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-green-500'
              }`}
              onClick={() => setSelectedCategoryId(cat.id)}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Grid de productos */}
        {loadingProducts ? (
          <div className="flex-1 flex items-center justify-center text-gray-500 text-sm">
            Cargando productos...
          </div>
        ) : errorProducts ? (
          <div className="flex-1 flex items-center justify-center text-red-500 text-sm">
            {errorProducts}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="flex-1 flex items-center justify-center text-gray-500 text-sm">
            No hay productos que coincidan
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 overflow-auto">
            {filteredProducts.map((product) => (
              <button
                key={product.id}
                className={`flex flex-col items-start border rounded-xl p-3 transition text-left ${
                  product.stock > 0
                    ? 'hover:shadow-md hover:border-green-500 cursor-pointer'
                    : 'opacity-50 cursor-not-allowed'
                }`}
                onClick={() => addToCart(product)}
                disabled={product.stock <= 0}
              >
                <div className="w-full h-24 bg-gray-100 rounded-lg mb-2 overflow-hidden flex items-center justify-center">
                  {product.image_url ? (
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="object-cover w-full h-full"
                    />
                  ) : (
                    <span className="text-xs text-gray-400">Sin imagen</span>
                  )}
                </div>
                <div className="text-sm font-semibold line-clamp-2 mb-1">
                  {product.name}
                </div>
                <div className="text-xs text-gray-500 mb-1">
                  S/ {product.price.toFixed(2)} / {product.unit}
                </div>
                <div className={`text-xs font-medium ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  Stock: {product.stock}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Columna derecha: carrito */}
      <div className="w-full max-w-md flex flex-col bg-white rounded-2xl shadow-md p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-lg flex items-center gap-2">
            <ShoppingCart className="h-5 w-5 text-green-600" />
            Carrito
          </h2>
          {cart.length > 0 && (
            <button
              onClick={clearCart}
              className="flex items-center gap-1 text-xs text-red-500 hover:text-red-700"
            >
              <Trash2 className="h-4 w-4" />
              Vaciar
            </button>
          )}
        </div>

        {/* Items del carrito */}
        <div className="flex-1 overflow-auto my-3">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400 text-sm">
              <ShoppingCart className="h-12 w-12 mb-2 opacity-50" />
              <p>No hay productos en el carrito</p>
            </div>
          ) : (
            <ul className="space-y-2">
              {cart.map((item) => (
                <li
                  key={item.product.id}
                  className="flex items-center gap-2 border-b pb-2"
                >
                  <div className="flex-1">
                    <div className="text-sm font-medium">{item.product.name}</div>
                    <div className="text-xs text-gray-500">
                      S/ {item.product.price.toFixed(2)} x {item.quantity} {item.product.unit}
                    </div>
                    <div className="text-xs font-semibold text-green-600 mt-0.5">
                      S/ {(item.product.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      className="p-1 border rounded hover:bg-gray-100"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <input
                      type="number"
                      min={1}
                      max={item.product.stock}
                      className="w-12 border rounded px-1 py-0.5 text-sm text-center"
                      value={item.quantity}
                      onChange={(e) =>
                        updateQuantity(item.product.id, Number(e.target.value) || 1)
                      }
                    />
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      className="p-1 border rounded hover:bg-gray-100"
                      disabled={item.quantity >= item.product.stock}
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="p-1 text-red-500 hover:bg-red-50 rounded ml-1"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Resumen y confirmar */}
        <div className="border-t pt-3 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-lg font-semibold">Total</span>
            <span className="text-2xl font-bold text-green-600">
              S/ {total.toFixed(2)}
            </span>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-gray-700">Método de pago</label>
            <select
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
            >
              <option value="efectivo">Efectivo</option>
              <option value="yape">Yape</option>
              <option value="plin">Plin</option>
              <option value="tarjeta">Tarjeta</option>
            </select>
          </div>

          {saleError && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded-lg text-xs">
              {saleError}
            </div>
          )}

          {saleSuccess && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-3 py-2 rounded-lg text-xs flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              Venta registrada correctamente
            </div>
          )}

          <button
            onClick={handleConfirmSale}
            disabled={savingSale || cart.length === 0}
            className="w-full py-3 rounded-lg text-sm font-semibold bg-green-600 text-white hover:bg-green-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            {savingSale ? 'Procesando...' : 'Confirmar Venta'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default POSView
