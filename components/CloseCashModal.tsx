import React, { useState, useEffect } from 'react'
import { X, Lock, AlertCircle } from 'lucide-react'
import { useCaja } from '../hooks/useCaja'
import { useDashboard } from '../hooks/useDashboard'

type CloseCashModalProps = {
  userId: string
  onClose: () => void
  onSuccess: () => void
}

const CloseCashModal: React.FC<CloseCashModalProps> = ({
  userId,
  onClose,
  onSuccess
}) => {
  const [note, setNote] = useState('')
  const [physicalAmount, setPhysicalAmount] = useState('')
  const { loading: loadingMovement, error: errorMovement, registrarMovimiento } = useCaja()
  const { data: dashboardData, obtenerDashboard } = useDashboard()

  useEffect(() => {
    obtenerDashboard(userId)
  }, [userId, obtenerDashboard])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!dashboardData) return

    const numericPhysical = Number(physicalAmount.replace(',', '.'))
    if (isNaN(numericPhysical) || numericPhysical < 0) {
      return
    }

    const difference = numericPhysical - dashboardData.saldo_final
    const noteWithDiff = `${note || 'Cierre de caja'} | Esperado: S/ ${dashboardData.saldo_final.toFixed(2)} | Físico: S/ ${numericPhysical.toFixed(2)} | Diferencia: S/ ${difference.toFixed(2)}`

    const success = await registrarMovimiento(userId, 'cierre', numericPhysical, noteWithDiff)

    if (success) {
      onSuccess()
      onClose()
    }
  }

  const difference = dashboardData && physicalAmount
    ? Number(physicalAmount.replace(',', '.')) - dashboardData.saldo_final
    : 0

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="bg-orange-100 p-2 rounded-lg">
              <Lock className="h-5 w-5 text-orange-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-800">
              Cierre de Caja
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        {dashboardData && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
            <div className="text-xs font-medium text-blue-800 mb-2">Resumen del día</div>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Saldo inicial:</span>
                <span className="font-medium">S/ {dashboardData.saldo_inicial.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Ventas:</span>
                <span className="font-medium text-green-600">+ S/ {dashboardData.total_ventas.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Ingresos:</span>
                <span className="font-medium text-green-600">+ S/ {dashboardData.total_ingresos.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Salidas:</span>
                <span className="font-medium text-red-600">- S/ {dashboardData.total_salidas.toFixed(2)}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-blue-300">
                <span className="font-semibold text-gray-800">Saldo esperado:</span>
                <span className="font-bold text-blue-600">S/ {dashboardData.saldo_final.toFixed(2)}</span>
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1.5 text-gray-700">
              Monto físico en caja (S/)
            </label>
            <input
              type="number"
              min={0}
              step="0.01"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              value={physicalAmount}
              onChange={(e) => setPhysicalAmount(e.target.value)}
              placeholder="0.00"
              required
              autoFocus
            />
          </div>

          {physicalAmount && dashboardData && (
            <div className={`flex items-center gap-2 p-3 rounded-lg ${
              Math.abs(difference) < 0.01
                ? 'bg-green-50 border border-green-200'
                : 'bg-yellow-50 border border-yellow-200'
            }`}>
              <AlertCircle className={`h-4 w-4 ${
                Math.abs(difference) < 0.01 ? 'text-green-600' : 'text-yellow-600'
              }`} />
              <div className="text-sm">
                <span className="font-medium">Diferencia: </span>
                <span className={`font-bold ${
                  Math.abs(difference) < 0.01
                    ? 'text-green-600'
                    : difference > 0
                    ? 'text-green-600'
                    : 'text-red-600'
                }`}>
                  S/ {difference.toFixed(2)}
                </span>
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-1.5 text-gray-700">
              Observaciones
            </label>
            <textarea
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none resize-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Ej. Cierre turno tarde"
            />
          </div>

          {errorMovement && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded-lg text-sm">
              {errorMovement}
            </div>
          )}

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              disabled={loadingMovement}
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loadingMovement || !physicalAmount}
              className="flex-1 px-4 py-2 text-sm rounded-lg bg-orange-600 text-white hover:bg-orange-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              {loadingMovement ? 'Cerrando...' : 'Cerrar Caja'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CloseCashModal
