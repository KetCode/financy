import { useAuthStore } from "@/stores/auth"
import logo from "@/assets/logo.svg"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { Button } from "./ui/button"
import { Avatar, AvatarFallback } from "./ui/avatar"
import { getInitials } from "@/lib/utils"
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "./ui/dropdown-menu"
import { LogOut, Settings, UserRound } from "lucide-react"
import { apolloClient } from "@/lib/graphql/apollo"
import { ProfileDialog } from "./profileDialog"
import { useState } from "react"

export function Header() {
    const { user, isAuthenticated } = useAuthStore()
    const location = useLocation()
    const navigate = useNavigate()
    const [openDialog, setOpenDialog] = useState(false)
    const isDashboardPage = location.pathname === "/"
    const isTransactionsPage = location.pathname === "/transactions"
    const isCategoriesPage = location.pathname === "/categories"
    const logout = useAuthStore((state) => state.logout)

    async function handleLogout() {
        logout()
        await apolloClient.clearStore()
        navigate("/login", { replace: true })
    }

    return (
        isAuthenticated && (
            <header className="w-ful px-12 py-4 bg-white border-b border-gray-200">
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
                        <DropdownMenu>
                            <DropdownMenuTrigger>
                                <Avatar className="h-9 w-9 shrink-0">
                                    <AvatarFallback className="bg-gray-300 text-gray-800">{getInitials(user?.name)}</AvatarFallback>
                                </Avatar>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="w-56">
                                <DropdownMenuGroup>
                                    <DropdownMenuLabel>
                                        <div className="flex items-center gap-2">
                                            <Avatar className="h-9 w-9 shrink-0">
                                                <AvatarFallback className="bg-gray-300 text-gray-800">{getInitials(user?.name)}</AvatarFallback>
                                            </Avatar>
                                            <div className="flex flex-col min-w-0">
                                                <p className="text-gray-800 text-base truncate">{user?.name}</p>
                                                <p>{user?.email}</p>
                                            </div>
                                        </div>
                                    </DropdownMenuLabel>
                                </DropdownMenuGroup>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem onClick={() => setOpenDialog(true)}>
                                    <UserRound className="w-4 h-4" />
                                    Editar perfil
                                </DropdownMenuItem>
                                <DropdownMenuItem disabled={true}>
                                    <Settings className="w-4 h-4" />
                                    Configurações
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem variant="destructive" onClick={handleLogout}>
                                    <LogOut className="w-4 h-4" />
                                    Sair da conta
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>
                <ProfileDialog open={openDialog} onOpenChange={setOpenDialog} />
            </header>
        )
    )
}