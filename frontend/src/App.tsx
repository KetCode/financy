import { Layout } from "@/components/layout"
import { Navigate, Route, Routes } from "react-router-dom"
import { Login } from "./pages/login"
import { Signup } from "./pages/signup"
import { useAuthStore } from "./stores/auth"
import { Dashboard } from "./pages/dashboard"
import { TransactionPage } from "./pages/transaction"
import { CategoryPage } from "./pages/category"

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore()
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />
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
