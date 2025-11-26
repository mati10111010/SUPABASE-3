import React, { useState } from 'react'
import { X, TrendingUp, TrendingDown } from 'lucide-react'
import { useCaja } from '../hooks/useCaja'
import type { CashMovementType } from '../types/database.types'

type CashMovementModalProps = {
  userId: string
  type: 'ingreso' | 'salida'
  onClose: () => void
  onSuccess: () => void
}

const CashMovementModal: React.FC<CashMovementModalProps> = ({
  userId,
  type,
  onClose,
  onSuccess
}) => {
  const [amount, setAmount] = useState('')
  const [note, setNote] = useState('')
  const { loading, error, registrarMovimiento } = useCaja()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const numericAmount = Number(amount.replace(',', '.'))
    if (isNaN(numericAmount) || numericAmount <= 0) {
      return
    }

    const success = await registrarMovimiento(userId, type as CashMovementType, numericAmount, note)

    if (success) {
      onSuccess()
      onClose()
    }
  }

  const isIngreso = type === 'ingreso'

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            {isIngreso ? (
              <div className="bg-green-100 p-2 rounded-lg">
                <TrendingUp className="h-5 w-5 text-green-600" />
              </div>
            ) : (
              <div className="bg-red-100 p-2 rounded-lg">
                <TrendingDown className="h-5 w-5 text-red-600" />
              </div>
            )}
            <h2 className="text-xl font-semibold text-gray-800">
              {isIngreso ? 'Registrar Ingreso' : 'Registrar Salida'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1.5 text-gray-700">
              Monto (S/)
            </label>
            <input
              type="number"
              min={0}
              step="0.01"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              required
              autoFocus
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5 text-gray-700">
              Motivo / Descripción
            </label>
            <textarea
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none resize-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={isIngreso ? 'Ej. Ingreso por...' : 'Ej. Pago de...'}
              required
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded-lg text-sm">
              {error}
            </div>
          )}

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              disabled={loading}
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading || !amount || !note}
              className={`flex-1 px-4 py-2 text-sm rounded-lg text-white transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed ${
                isIngreso
                  ? 'bg-green-600 hover:bg-green-700'
                  : 'bg-red-600 hover:bg-red-700'
              }`}
            >
              {loading ? 'Guardando...' : 'Registrar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CashMovementModal
