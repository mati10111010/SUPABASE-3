import { useState, useCallback } from 'react'
import { supabase } from '../lib/supabaseClient'
import type { CashMovementType } from '../types/database.types'

export const useCaja = () => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Validar si hay apertura de caja
  const validarApertura = useCallback(async (userId: string, fecha?: string): Promise<boolean> => {
    try {
      setLoading(true)
      setError(null)

      const { data, error: rpcError } = await supabase.rpc('fn_validar_apertura_caja', {
        p_user_id: userId,
        p_fecha: fecha || new Date().toISOString().split('T')[0]
      })

      if (rpcError) {
        console.error('Error validando apertura:', rpcError)
        setError('No se pudo validar la apertura de caja')
        return false
      }

      return data as boolean
    } catch (err) {
      console.error('Error inesperado:', err)
      setError('Error inesperado al validar apertura')
      return false
    } finally {
      setLoading(false)
    }
  }, [])

  // Registrar movimiento de caja
  const registrarMovimiento = useCallback(async (
    userId: string,
    type: CashMovementType,
    amount: number,
    note?: string
  ): Promise<boolean> => {
    try {
      setLoading(true)
      setError(null)

      const { error: insertError } = await supabase
        .from('cash_movements')
        .insert({
          user_id: userId,
          type,
          amount,
          note: note || null
        })

      if (insertError) {
        console.error('Error registrando movimiento:', insertError)
        setError('No se pudo registrar el movimiento de caja')
        return false
      }

      return true
    } catch (err) {
      console.error('Error inesperado:', err)
      setError('Error inesperado al registrar movimiento')
      return false
    } finally {
      setLoading(false)
    }
  }, [])

  return {
    loading,
    error,
    validarApertura,
    registrarMovimiento
  }
}
