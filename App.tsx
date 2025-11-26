import React, { useEffect, useState } from 'react'
import OpeningModal from './components/OpeningModal'
import MainDashboard from './components/MainDashboard'
import { Login } from './components/Login'
import { supabase } from './lib/supabaseClient'
import { useCaja } from './hooks/useCaja'
import type { Session } from '@supabase/supabase-js'

const App: React.FC = () => {
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)
  const [hasCajaAbierta, setHasCajaAbierta] = useState(false)
  const [checkingCaja, setCheckingCaja] = useState(false)

  const { validarApertura } = useCaja()

  // Cargar sesión inicial y escuchar cambios de auth
  useEffect(() => {
    const getSession = async () => {
      const { data } = await supabase.auth.getSession()
      setSession(data.session)
      setLoading(false)
    }

    getSession()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession)
      if (!newSession) {
        setHasCajaAbierta(false)
      }
    })

    return () => {
      subscription.unsubscribe()
    }
  }, [])

  // Validar apertura de caja cuando hay sesión
  useEffect(() => {
    const checkApertura = async () => {
      if (!session?.user?.id) return

      setCheckingCaja(true)
      const tieneApertura = await validarApertura(session.user.id)
      setHasCajaAbierta(tieneApertura)
      setCheckingCaja(false)
    }

    if (session) {
      checkApertura()
    }
  }, [session, validarApertura])

  const handleOpenRegister = async () => {
    if (session?.user?.id) {
      const tieneApertura = await validarApertura(session.user.id)
      setHasCajaAbierta(tieneApertura)
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    setHasCajaAbierta(false)
  }

  // Loading inicial
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando...</p>
        </div>
      </div>
    )
  }

  // Si NO hay sesión -> mostrar login
  if (!session) {
    return <Login onLoginSuccess={() => {}} />
  }

  // Verificando apertura de caja
  if (checkingCaja) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Verificando estado de caja...</p>
        </div>
      </div>
    )
  }

  // Si NO tiene caja abierta -> mostrar modal de apertura
  if (!hasCajaAbierta) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-50">
        <OpeningModal
          userId={session.user.id}
          onOpenRegister={handleOpenRegister}
          onDiscard={handleLogout}
        />
      </div>
    )
  }

  // Si tiene caja abierta -> mostrar dashboard completo
  return (
    <MainDashboard
      userId={session.user.id}
      userEmail={session.user.email || ''}
      onLogout={handleLogout}
    />
  )
}

export default App
