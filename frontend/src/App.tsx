import { Layout } from "@/components/layout"
import { Route, Routes } from "react-router-dom"
import { Login } from "./pages/login"
import { Signup } from "./pages/signup"

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </Layout>
  )
}

export default App
