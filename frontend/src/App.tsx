import { Layout } from "@/components/layout"
import { Navigate, Route, Routes, useLocation } from "react-router-dom"
import { Login } from "./pages/login"
import { Signup } from "./pages/signup"
import { useAuthStore } from "./stores/auth"
import { Dashboard } from "./pages/dashboard"
import { TransactionPage } from "./pages/transaction"
import { CategoryPage } from "./pages/category"
import { useEffect, useState } from "react"
import { toast } from "sonner"
import { ensureValidSession } from "./lib/auth"
import { LoaderCircle } from "lucide-react"

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  const location = useLocation()
  const [checking, setChecking] = useState(true)
  const [allowed, setAllowed] = useState(false)

  useEffect(() => {
    let active = true

    async function verify() {
      if (!isAuthenticated) {
        if (active) {
          setAllowed(false)
          setChecking(false)
        }
        return
      }

      setChecking(true)
      const ok = await ensureValidSession()

      if (!active) return

      if (!ok) {
        toast.error("Sessão expirada. Faça login novamente.")
      }

      setAllowed(ok)
      setChecking(false)
    }
    verify()

    return () => {
      active = false
    }
  }, [isAuthenticated, location.pathname])

  if (!isAuthenticated || (!checking && !allowed)) {
    return <Navigate to="/login" replace />
  }

  if (checking) return <LoaderCircle />

  return <>{children}</>
}

function PublicRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore()
  return !isAuthenticated ? <>{children}</> : <Navigate to="/" replace />
}

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
        <Route path="/signup" element={<PublicRoute><Signup /></PublicRoute>} />
        <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/transactions" element={<ProtectedRoute><TransactionPage /></ProtectedRoute>} />
        <Route path="/categories" element={<ProtectedRoute><CategoryPage /></ProtectedRoute>} />
      </Routes>
    </Layout>
  )
}

export default App
