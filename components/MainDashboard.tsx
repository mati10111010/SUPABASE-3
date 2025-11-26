import React, { useState } from 'react'
import { LogOut, TrendingUp, TrendingDown, Lock } from 'lucide-react'
import DashboardStats from './DashboardStats'
import POSView from './POSView'
import CashMovementModal from './CashMovementModal'
import CloseCashModal from './CloseCashModal'

type MainDashboardProps = {
  userId: string
  userEmail: string
  onLogout: () => void
}

const MainDashboard: React.FC<MainDashboardProps> = ({
  userId,
  userEmail,
  onLogout
}) => {
  const [showIngresoModal, setShowIngresoModal] = useState(false)
  const [showSalidaModal, setShowSalidaModal] = useState(false)
  const [showCloseModal, setShowCloseModal] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)

  const handleMovementSuccess = () => {
    setRefreshKey(prev => prev + 1)
  }

  const handleCloseSuccess = () => {
    setRefreshKey(prev => prev + 1)
    onLogout()
  }

  return (
    <div className="h-screen w-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 px-6 py-3">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-800">POS Verdulería</h1>
            <p className="text-xs text-gray-500">{userEmail}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowIngresoModal(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm border border-green-300 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors"
            >
              <TrendingUp className="h-4 w-4" />
              Ingreso
            </button>
            <button
              onClick={() => setShowSalidaModal(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm border border-red-300 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors"
            >
              <TrendingDown className="h-4 w-4" />
              Salida
            </button>
            <button
              onClick={() => setShowCloseModal(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm border border-orange-300 bg-orange-50 text-orange-700 rounded-lg hover:bg-orange-100 transition-colors"
            >
              <Lock className="h-4 w-4" />
              Cerrar Caja
            </button>
            <button
              onClick={onLogout}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <LogOut className="h-4 w-4" />
              Salir
            </button>
          </div>
        </div>
      </div>

      {/* Dashboard Stats */}
      <div className="px-6 pt-6">
        <DashboardStats key={refreshKey} userId={userId} />
      </div>

      {/* POS View */}
      <div className="flex-1 px-6 pb-6 overflow-hidden">
        <POSView userId={userId} onSaleComplete={handleMovementSuccess} />
      </div>

      {/* Modals */}
      {showIngresoModal && (
        <CashMovementModal
          userId={userId}
          type="ingreso"
          onClose={() => setShowIngresoModal(false)}
          onSuccess={handleMovementSuccess}
        />
      )}

      {showSalidaModal && (
        <CashMovementModal
          userId={userId}
          type="salida"
          onClose={() => setShowSalidaModal(false)}
          onSuccess={handleMovementSuccess}
        />
      )}

      {showCloseModal && (
        <CloseCashModal
          userId={userId}
          onClose={() => setShowCloseModal(false)}
          onSuccess={handleCloseSuccess}
        />
      )}
    </div>
  )
}

export default MainDashboard
