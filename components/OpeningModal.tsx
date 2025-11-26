import React, { useState } from 'react'
import { DollarSign } from 'lucide-react'
import { useCaja } from '../hooks/useCaja'

type OpeningModalProps = {
  userId: string
  onOpenRegister: () => void
  onDiscard: () => void
}

const OpeningModal: React.FC<OpeningModalProps> = ({
  userId,
  onOpenRegister,
  onDiscard,
}) => {
  const [amount, setAmount] = useState('')
  const [note, setNote] = useState('')
  const { loading, error, registrarMovimiento } = useCaja()

  const handleConfirm = async () => {
    const numericAmount = Number(amount.replace(',', '.'))

    if (isNaN(numericAmount) || numericAmount < 0) {
      return
    }

    const success = await registrarMovimiento(
      userId,
      'apertura',
      numericAmount,
      note || 'Apertura de caja'
    )

    if (success) {
      onOpenRegister()
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md">
      <div className="flex items-center justify-center mb-4">
        <div className="bg-green-100 p-3 rounded-full">
          <DollarSign className="h-6 w-6 text-green-600" />
        </div>
      </div>

      <h2 className="text-xl font-semibold mb-2 text-center text-gray-800">
        Apertura de Caja
      </h2>
      <p className="text-sm text-gray-500 text-center mb-4">
        Registra el monto inicial para comenzar tu turno
      </p>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1.5 text-gray-700">
            Monto inicial (S/)
          </label>
          <input
            type="number"
            min={0}
            step="0.01"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            autoFocus
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5 text-gray-700">
            Nota / Observaciones
          </label>
          <textarea
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none resize-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Ej. Apertura turno mañana"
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
            onClick={onDiscard}
            className="flex-1 px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-60"
            disabled={loading}
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={loading || !amount}
            className="flex-1 px-4 py-2 text-sm rounded-lg bg-green-600 text-white hover:bg-green-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            {loading ? 'Abriendo...' : 'Abrir Caja'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default OpeningModal
