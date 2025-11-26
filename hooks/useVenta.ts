import { useState, useCallback } from 'react'
import { supabase } from '../lib/supabaseClient'
import type { SaleItem, PaymentMethod } from '../types/database.types'

export const useVenta = () => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const registrarVenta = useCallback(async (
    userId: string,
    paymentMethod: PaymentMethod,
    items: SaleItem[]
  ): Promise<number | null> => {
    try {
      setLoading(true)
      setError(null)

      const { data, error: rpcError } = await supabase.rpc('fn_registrar_venta', {
        p_user_id: userId,
        p_payment_method: paymentMethod,
        p_items: items
      })

      if (rpcError) {
        console.error('Error registrando venta:', rpcError)
        
        // Verificar si es error de stock
        if (rpcError.message.includes('Stock insuficiente')) {
          setError(rpcError.message)
        } else {
          setError('No se pudo registrar la venta')
        }
        return null
      }

      return data as number
    } catch (err: any) {
      console.error('Error inesperado:', err)
      if (err?.message?.includes('Stock insuficiente')) {
        setError(err.message)
      } else {
        setError('Error inesperado al registrar venta')
      }
      return null
    } finally {
      setLoading(false)
    }
  }, [])

  return {
    loading,
    error,
    registrarVenta
  }
}
