import { useState } from "react"
import logo from "../assets/logo.svg"
import type { SubmitEvent } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { AlertCircle, Eye, EyeClosed, Lock, Mail, UserRoundPlus } from "lucide-react"
import { Link } from "react-router-dom"
import { useAuthStore } from "@/stores/auth"
import { toast } from "sonner"

export function Login() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({
        email: "",
        password: ""
    })

    const login = useAuthStore((state) => state.login)

    const validateForm = () => {
        const newErrors = { email: "", password: "" };

        if (!email.trim()) {
            newErrors.email = "E-mail é obrigatório";
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = "E-mail inválido";
        }

        if (!password.trim()) {
            newErrors.password = "Senha é obrigatória";
        }

        setErrors(newErrors);
        return !Object.values(newErrors).some(error => error !== "")
    }

    const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (!validateForm()) return
        setLoading(true)

        try{
            const loginMutate = await login({ email, password })
            if(loginMutate) {
                toast.success("Login realizado com sucesso!")
            }
        } catch (error) {
            toast.error("Falha ao realizar o login")
            console.error("Erro ao logar:", error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="flex flex-col min-h-[calc(100vh-4rem)] items-center justify-center gap-8">
            <img src={logo} alt="Financy Logo" className="" />
            <Card className="w-full max-w-md rounded-[12px] px-2 py-8">
                <CardHeader className="text-center pb-2">
                    <CardTitle className="text-xl font-bold text-gray-800">Fazer login</CardTitle>
                    <CardDescription className="text-gray-600">Entre na sua conta para continuar</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} noValidate className="space-y-4">
                        <div className="space-y-2 group">
                            <Label htmlFor="email" className="block text-sm font-medium text-gray-700 group-focus-within:text-brand-base">E-mail</Label>
                            <div className="flex items-center relative">
                                <input
                                    id="email"
                                    type="email"
                                    value={email}
                                    placeholder="mail@examplo.com"
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="peer w-full border border-gray-300 rounded-md h-12 pl-10 focus:outline-none focus:ring-0 focus:caret-brand-base text-base placeholder:text-gray-400 not-placeholder-shown:text-gray-800"
                                />
                                <Mail className={`pointer-events-none absolute left-3 h-4 w-4 ${errors.email ? "text-danger" : "text-gray-400 group-focus-within:text-brand-base peer-not-placeholder-shown:text-gray-800"}`} />
                            </div>
                            {errors.email && (
                                <p className="flex items-center gap-1 text-xs text-danger">
                                    <AlertCircle className="h-3.5 w-3.5" />
                                    {errors.email}
                                </p>
                            )}
                        </div>
                        <div className="space-y-2 group">
                            <Label htmlFor="password" className="block text-sm font-medium text-gray-700 group-focus-within:text-brand-base">Senha</Label>
                            <div className="flex items-center relative">
                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    placeholder="Digite sua senha"
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="peer w-full border border-gray-300 rounded-md h-12 pl-10 pr-12 focus:outline-none focus:ring-0 focus:caret-brand-base text-base placeholder:text-gray-400 not-placeholder-shown:text-gray-800"
                                />
                                <Lock className={`pointer-events-none absolute left-3 h-4 w-4 ${errors.password ? "text-danger" : "text-gray-400 group-focus-within:text-brand-base peer-not-placeholder-shown:text-gray-800"}`} />
                                <Button type="button" variant="ghost" size="icon" className="absolute right-1 bg-transparent hover:bg-transparent text-gray-700 hover:text-brand-base cursor-pointer focus-visible:ring-0" onClick={() => setShowPassword(!showPassword)}>
                                    {showPassword ? (<EyeClosed className="h-4 w-4" />) : (<Eye className="h-4 w-4" />)}
                                </Button>
                            </div>
                            {errors.password && (
                                <p className="flex items-center gap-1 text-xs text-danger">
                                    <AlertCircle className="h-3.5 w-3.5" />
                                    {errors.password}
                                </p>
                            )}
                        </div>

                        <div className="flex justify-between items-center pb-2">
                            <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-600">
                                <input type="checkbox" className="h-4 w-4 cursor-pointer rounded border-gray-300 focus:ring-0 focus:ring-offset-0 accent-brand-base" />
                                Lembrar-me
                            </label>
                            <a href="#" className="text-sm text-brand-base hover:underline">Recuperar senha</a>
                        </div>

                        <Button type="submit" className="w-full bg-brand-base hover:bg-brand-dark h-12" disabled={loading}>Entrar</Button>

                        <div className="my-2 flex items-center gap-3">
                            <div className="h-px flex-1 items-center gap-3 border-b border-gray-300" />
                            <span className="text-sm text-gray-500">ou</span>
                            <div className="h-px flex-1 items-center gap-3 border-b border-gray-300" />
                        </div>

                        <div className="flex flex-col gap-4 mt-6">
                            <CardFooter className="flex flex-col gap-2 text-gray-600">Ainda não tem uma conta?</CardFooter>
                            <Link to="/signup">
                                <Button variant="outline" className="w-full border border-gray-300 hover:bg-gray-200 h-12 text-gray-700">
                                    <UserRoundPlus className="h-4.5 w-4.5" />
                                    Criar conta
                                </Button>
                            </Link>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}