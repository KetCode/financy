import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Label } from "./ui/label";
import { AlertCircle, Mail } from "lucide-react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { getInitials } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth";
import type { SubmitEvent } from "react"
import { useMutation } from "@apollo/client/react";
import { UPDATE_USER } from "@/lib/graphql/mutations/user";
import { toast } from "sonner";

interface ProfileDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
}

export function ProfileDialog({ open, onOpenChange }: ProfileDialogProps) {
    const { user, updateUser: updateUserStore } = useAuthStore()
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [errors, setErrors] = useState({ name: "" })
    const [updateUser] = useMutation(UPDATE_USER)

    const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()

        try {
            if (!user) return
            if (!validateForm()) return
            if (!user || !name.trim() || name.trim() === user.name) {
                onOpenChange(false)
                return
            }

            const { data } = await updateUser({
                variables: {
                    id: user.id,
                    data: {
                        name: name
                    }
                }
            })

            if (data?.updateUser) {
                updateUserStore(data.updateUser)
                toast.success("Perfil atualizado com sucesso!")
                onOpenChange(false)
            }
        } catch (error) {
            toast.error("Falha ao editar o perfil")
            console.log(error)
        }
    }

    const validateForm = () => {
        const newErrors = { name: "" };
        
        if (!name.trim()) {
            newErrors.name = "Nome é obrigatório";
        } else if (name.trim().length < 3) {
            newErrors.name = "Nome deve ter pelo menos 3 caracteres"
        }

        setErrors(newErrors);
        return !Object.values(newErrors).some(error => error !== "")
    }

    useEffect(() => {
        if (open && user?.name) {
            setName(user.name)
            setEmail(user.email)
            setErrors({ name: "" })
        }
    }, [open, user?.name])

    return (
        <Dialog open={open} onOpenChange={(value) => {onOpenChange(value)}}>
            <DialogContent>
                <DialogHeader className="gap-0.5">
                    <DialogTitle className="text-sm text-gray-800 font-semibold">Editar perfil</DialogTitle>
                </DialogHeader>
                
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <div className="flex flex-col space-y-4">
                        <div className="flex flex-col items-center justify-center gap-1">
                            <Avatar className="h-14 w-14 shrink-0">
                                <AvatarFallback className="bg-gray-300 text-gray-800">{getInitials(user?.name)}</AvatarFallback>
                            </Avatar>
                            <p className="text-xs text-gray-500">Sua conta</p>
                        </div>
                        <div className="flex flex-col gap-2 group">
                            <Label htmlFor="name" className={`text-sm font-medium group-focus-within:text-brand-base ${errors.name ? "text-danger" : "text-gray-700"}`}>Nome completo</Label>
                            <input id="name" className="w-full border border-gray-300 rounded-md h-12 px-3 py-3.5 focus:outline-none focus:ring-0 focus:caret-brand-base text-base placeholder:text-gray-400 not-placeholder-shown:text-gray-800" placeholder="Seu nome completo" value={name} onChange={(e) => setName(e.target.value)} />
                            {errors.name && (
                                <p className="flex items-center gap-1 text-xs text-danger">
                                    <AlertCircle className="h-3.5 w-3.5" />
                                    {errors.name}
                                </p>
                            )}
                        </div>
                        <div className="flex flex-col gap-2 group">
                            <Label htmlFor="name" className="text-sm text-gray-700 font-medium group-focus-within:text-brand-base">E-mail</Label>
                            <div className="flex items-center relative">
                                <input id="name" className="peer pl-10 w-full border border-gray-300 rounded-md h-12 px-3 py-3.5 focus:outline-none focus:ring-0 focus:caret-brand-base text-base placeholder:text-gray-400 not-placeholder-shown:text-gray-800 disabled:text-gray-500" placeholder="mail@examplo.com" value={email} disabled />
                                <Mail className="pointer-events-none absolute left-3 h-4 w-4 peer-disabled:text-gray-500" />
                            </div>
                            <p className="flex items-center gap-1 text-xs text-gray-500">
                                O e-mail não pode ser alterado
                            </p>
                        </div>
                    </div>
                    <Button type="submit" className="w-full bg-brand-base hover:bg-brand-dark">Salvar alterações</Button>
                </form>
            </DialogContent>
        </Dialog>
    )
}