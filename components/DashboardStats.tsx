import React, { useEffect } from 'react'
import { DollarSign, TrendingUp, TrendingDown, Wallet } from 'lucide-react'
import { useDashboard } from '../hooks/useDashboard'

type DashboardStatsProps = {
  userId: string
}

const DashboardStats: React.FC<DashboardStatsProps> = ({ userId }) => {
  const { loading, error, data, obtenerDashboard } = useDashboard()

  useEffect(() => {
    obtenerDashboard(userId)
  }, [userId, obtenerDashboard])

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="bg-white rounded-xl shadow-sm p-4 animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-20 mb-2"></div>
            <div className="h-6 bg-gray-200 rounded w-24"></div>
          </div>
        ))}
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6 text-sm">
        {error || 'No se pudo cargar el dashboard'}
      </div>
    )
  }

  const stats = [
    {
      label: 'Saldo Inicial',
      value: data.saldo_inicial,
      icon: Wallet,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      label: 'Ingresos',
      value: data.total_ingresos,
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      label: 'Salidas',
      value: data.total_salidas,
      icon: TrendingDown,
      color: 'text-red-600',
      bgColor: 'bg-red-100'
    },
    {
      label: 'Ventas',
      value: data.total_ventas,
      icon: DollarSign,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      label: 'Saldo Final',
      value: data.saldo_final,
      icon: Wallet,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-100'
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
      {stats.map((stat, index) => (
        <div key={index} className="bg-white rounded-xl shadow-sm p-4 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-gray-600">{stat.label}</span>
            <div className={`${stat.bgColor} p-2 rounded-lg`}>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </div>
          </div>
          <div className={`text-2xl font-bold ${stat.color}`}>
            S/ {stat.value.toFixed(2)}
          </div>
        </div>
      ))}
    </div>
  )
}

export default DashboardStats
