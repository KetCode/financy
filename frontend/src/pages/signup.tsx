import { useState } from "react"
import logo from "../assets/logo.svg"
import type { SubmitEvent } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { AlertCircle, Eye, EyeClosed, Lock, LogIn, Mail, UserRound } from "lucide-react"
import { Link } from "react-router-dom"
import { useAuthStore } from "@/stores/auth"
import { toast } from "sonner"

export function Signup() {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false)
    const [errors, setErrors] = useState({
        name: "",
        email: "",
        password: ""
    })

    const signup = useAuthStore((state) => state.signup)

    const validateForm = () => {
        const newErrors = { name: "", email: "", password: "" };

        if (!name.trim()) {
            newErrors.name = "Nome é obrigatório";
        } else if (name.trim().length < 3) {
            newErrors.name = "Nome deve ter pelo menos 3 caracteres"
        }

        if (!email.trim()) {
            newErrors.email = "E-mail é obrigatório";
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = "E-mail inválido";
        }

        if (!password.trim()) {
            newErrors.password = "Senha é obrigatória";
        } else if (password.length < 8) {
            newErrors.password = "Senha deve ter pelo menos 8 caracteres";
        }

        setErrors(newErrors);
        return !Object.values(newErrors).some(error => error !== "")
    }

    const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (!validateForm()) return
        setLoading(true)

        try {
            const signupMutate = await signup({ name, email, password })
            if(signupMutate) {
                toast.success("Cadastro realizado com sucesso!")
            }
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : ""
            toast.error("Erro ao realizar cadastro")
            console.log("Erro ao cadastrar", error)

            if (errorMessage.toLowerCase().includes("email") || errorMessage.toLowerCase().includes("cadastrado")) setErrors((prev) => ({...prev, email: "Este e-mail já está cadastrado"}))
            else toast.error(errorMessage || "Erro ao criar conta")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="flex flex-col min-h-[calc(100vh-4rem)] items-center justify-center gap-8">
            <img src={logo} alt="Financy Logo" className="" />
            <Card className="w-full max-w-md rounded-[12px] px-2 py-8">
                <CardHeader className="text-center pb-2">
                    <CardTitle className="text-xl font-bold text-gray-800">Criar conta</CardTitle>
                    <CardDescription className="text-gray-600">Comece a controlar suas finanças ainda hoje</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                        <div className="space-y-2 group">
                            <Label htmlFor="name" className="block text-sm font-medium text-gray-700 group-focus-within:text-brand-base">Nome completo</Label>
                            <div className="flex items-center relative">
                                <input
                                    id="name"
                                    type="text"
                                    value={name}
                                    placeholder="Seu nome completo"
                                    onChange={(e) => {
                                        setName(e.target.value)
                                        if (errors.name) setErrors((prev) => ({ ...prev, name: ""}))
                                    }}
                                    className="peer w-full border border-gray-300 rounded-md h-12 pl-10 focus:outline-none focus:ring-0 focus:caret-brand-base text-base placeholder:text-gray-400 not-placeholder-shown:text-gray-800"
                                />
                                <UserRound className={`pointer-events-none absolute left-3 h-4 w-4 ${errors.name ? "text-danger" : "text-gray-400 group-focus-within:text-brand-base peer-not-placeholder-shown:text-gray-800"}`} />
                            </div>
                            {errors.name && (
                                <p className="flex items-center gap-1 text-xs text-danger">
                                    <AlertCircle className="h-3.5 w-3.5" />
                                    {errors.name}
                                </p>
                            )}
                        </div>
                        <div className="space-y-2 group">
                            <Label htmlFor="email" className="block text-sm font-medium text-gray-700 group-focus-within:text-brand-base">E-mail</Label>
                            <div className="flex items-center relative">
                                <input
                                    id="email"
                                    type="email"
                                    value={email}
                                    placeholder="mail@examplo.com"
                                    onChange={(e) => {
                                        setEmail(e.target.value)
                                        if (errors.email) setErrors((prev) => ({ ...prev, email: ""}))
                                    }}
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
                                    onChange={(e) => {
                                        setPassword(e.target.value)
                                        if (errors.password) setErrors((prev) => ({ ...prev, password: ""}))
                                    }}
                                    className="peer w-full border border-gray-300 rounded-md h-12 pl-10 pr-12 focus:outline-none focus:ring-0 focus:caret-brand-base text-base placeholder:text-gray-400 not-placeholder-shown:text-gray-800"
                                />
                                <Lock className={`pointer-events-none absolute left-3 h-4 w-4 ${errors.password ? "text-danger" : "text-gray-400 group-focus-within:text-brand-base peer-not-placeholder-shown:text-gray-800"}`} />
                                <Button type="button" variant="ghost" size="icon" className="absolute right-1 bg-transparent hover:bg-transparent text-gray-700 hover:text-brand-base cursor-pointer focus-visible:ring-0" onClick={() => setShowPassword(!showPassword)}>
                                    {showPassword ? (<EyeClosed className="h-4 w-4" />) : (<Eye className="h-4 w-4" />)}
                                </Button>
                            </div>
                            <p className={`text-xs ${errors.password ? "text-danger flex items-center gap-1" : "text-gray-500"}`}>
                                {errors.password && <AlertCircle className="h-3.5 w-3.5" />}
                                {errors.password || "A senha deve ter no mínimo 8 caracteres"}
                            </p>
                        </div>

                        <div className="flex justify-between items-center pb-2">
                            <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-600">
                                <input type="checkbox" className="h-4 w-4 cursor-pointer rounded border-gray-300 focus:ring-0 focus:ring-offset-0 accent-brand-base" />
                                Lembrar-me
                            </label>
                            <a href="#" className="text-sm text-brand-base hover:underline">Recuperar senha</a>
                        </div>

                        <Button type="submit" className="w-full bg-brand-base hover:bg-brand-dark h-12" disabled={loading}>Cadastrar</Button>

                        <div className="my-2 flex items-center gap-3">
                            <div className="h-px flex-1 items-center gap-3 border-b border-gray-300" />
                            <span className="text-sm text-gray-500">ou</span>
                            <div className="h-px flex-1 items-center gap-3 border-b border-gray-300" />
                        </div>

                        <div className="flex flex-col gap-4 mt-6">
                            <CardFooter className="flex flex-col gap-2 text-gray-600">Já tem uma conta?</CardFooter>
                            <Link to="/login">
                                <Button variant="outline" className="w-full border border-gray-300 hover:bg-gray-200 h-12 text-gray-700">
                                    <LogIn className="h-4.5 w-4.5" />
                                    Fazer login
                                </Button>
                            </Link>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}