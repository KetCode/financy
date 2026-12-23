import { useAuthStore } from "@/stores/auth"
import logo from "@/assets/logo.svg"
import { Link, useLocation } from "react-router-dom"
import { Button } from "./ui/button"
import { Avatar, AvatarFallback } from "./ui/avatar"
import { getInitials } from "@/lib/utils"

export function Header() {
    const { user, isAuthenticated } = useAuthStore()
    const location = useLocation()
    const isDashboardPage = location.pathname === "/"
    const isTransactionsPage = location.pathname === "/transactions"
    const isCategoriesPage = location.pathname === "/categories"

    return (
        <header className="w-ful px-12 py-4 bg-white border-b border-gray-200">
            {isAuthenticated && (
                <div className="flex justify-between items-center w-full">
                    <Link to="/" className="min-w-25 flex items-center">
                        <img src={logo} alt="logo" className="h-6 w-auto" />
                    </Link>
                    <div className="flex items-center gap-2">
                        <Link to="/"><Button size="default" className={`gap-2 bg-transparent ${isDashboardPage ? "text-brand-base font-semibold hover:text-brand-base" : "font-normal"}`} variant="ghost">Dashboard</Button></Link>
                        <Link to="/transactions"><Button size="default" className={`gap-2 bg-transparent ${isTransactionsPage ? "text-brand-base font-semibold hover:text-brand-base" : "font-normal"}`} variant="ghost">Transações</Button></Link>
                        <Link to="/categories"><Button size="default" className={`gap-2 bg-transparent ${isCategoriesPage ? "text-brand-base font-semibold hover:text-brand-base" : "font-normal"}`} variant="ghost">Categorias</Button></Link>
                    </div>

                    <div className="flex items-center gap-2">
                        <Avatar className="h-9 w-9 shrink-0">
                            <AvatarFallback className="bg-gray-300 text-gray-800">{getInitials(user?.name)}</AvatarFallback>
                        </Avatar>
                    </div>
                </div>
            )}
        </header>
    )
}