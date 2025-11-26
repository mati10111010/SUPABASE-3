import { useState, useCallback } from 'react'
import { supabase } from '../lib/supabaseClient'
import type { DashboardData } from '../types/database.types'

export const useDashboard = () => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [data, setData] = useState<DashboardData | null>(null)

  const obtenerDashboard = useCallback(async (userId: string, fecha?: string) => {
    try {
      setLoading(true)
      setError(null)

      const { data: dashboardData, error: rpcError } = await supabase.rpc('fn_obtener_dashboard_caja', {
        p_user_id: userId,
        p_fecha: fecha || new Date().toISOString().split('T')[0]
      })

      if (rpcError) {
        console.error('Error obteniendo dashboard:', rpcError)
        setError('No se pudo obtener el dashboard')
        return null
      }

      // La función RPC devuelve un array con un solo elemento
      const result = Array.isArray(dashboardData) ? dashboardData[0] : dashboardData
      setData(result as DashboardData)
      return result as DashboardData
    } catch (err) {
      console.error('Error inesperado:', err)
      setError('Error inesperado al obtener dashboard')
      return null
    } finally {
      setLoading(false)
    }
  }, [])

  return {
    loading,
    error,
    data,
    obtenerDashboard
  }
}
