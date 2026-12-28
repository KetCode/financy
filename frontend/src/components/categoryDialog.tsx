import { useEffect, useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog"
import { Label } from "./ui/label"
import { Button } from "./ui/button"
import type { SubmitEvent } from "react"
import { useMutation } from "@apollo/client/react"
import { toast } from "sonner"
import { CREATE_CATEGORY, UPDATE_CATEGORY } from "@/lib/graphql/mutations/category"
import { categoryColors, categoryIcons } from "@/lib/utils"
import { AlertCircle, LoaderCircle } from "lucide-react"
import { LIST_CATEGORIES } from "@/lib/graphql/queries/category"
import type { Category } from "@/types"

interface CategoryDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    category?: Category | null
}

export function CategoryDialog ({ open, onOpenChange, category }: CategoryDialogProps) {
    const [name, setName] = useState("")
    const [description, setDescription] = useState("")
    const [icon, setIcon] = useState(categoryIcons[0].name)
    const [color, setColor] = useState(categoryColors[0])
    const [errors, setErrors] = useState({ name: "" })
    const isEditing = !!category
    
    const [createCategory, { loading: creating }] = useMutation(CREATE_CATEGORY, {
        onCompleted() {
                toast.success("Categoria criada com sucesso!")
                onOpenChange(false)
        },
        onError(error) {
            toast.error("Falha ao criar a categoria")
            console.error(error)
        },
        refetchQueries: [LIST_CATEGORIES],
        awaitRefetchQueries: true,
    })

    const [updateCategory, { loading: updating }] = useMutation(UPDATE_CATEGORY, {
        onCompleted: () => {
                toast.success("Categoria atualizada com sucesso!")
                onOpenChange(false)
        },
        onError(error) {
            toast.error("Falha ao editar a categoria")
            console.error(error)
        },
        refetchQueries: [LIST_CATEGORIES],
        awaitRefetchQueries: true,
    })

    const isLoading = creating || updating

    const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (!validateForm()) return

        const data = {
            name,
            description,
            icon,
            color
        }
        if (category?.id) {
            console.log(category.id)
            console.log(data)
            await updateCategory({
                variables: {
                    id: category.id,
                    data
                }
            })
        } else {
            await createCategory({
                variables: {
                    data
                }
            })
        }
    }

    const resetForm = () => {
        setName("")
        setDescription("")
        setIcon(categoryIcons[0]?.name ?? "")
        setColor(categoryColors[0] ?? "")
        setErrors({ name: "" })
    }

    const validateForm = () => {
        const newErrors = { name: "" };

        if (!name.trim()) {
            newErrors.name = "Título é obrigatório";
        }

        setErrors(newErrors);
        return !Object.values(newErrors).some(error => error !== "")
    }

    useEffect(() => {
        if (!open) return
        if (category) {
            setName(category.name)
            setDescription(category.description || "")
            setIcon(category.icon)
            setColor(category.color)
        } else {
            resetForm()
        }
    }, [open, category])

    return (
        <Dialog open={open} onOpenChange={(value) => {onOpenChange(value); if(!value) resetForm()}}>
            <DialogContent>
                <DialogHeader className="gap-0.5">
                    <DialogTitle className="text-sm text-gray-800 font-semibold">{isEditing? "Editar categoria" : "Nova categoria"}</DialogTitle>
                    <DialogDescription className="text-sm text-gray-600">Organize suas transações com categorias</DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="flex flex-col space-y-4">
                        <div className="flex flex-col gap-2 group">
                            <Label htmlFor="name" className={`text-sm font-medium group-focus-within:text-brand-base ${errors.name ? "text-danger" : "text-gray-700"}`}>Título</Label>
                            <input id="name" className="w-full border border-gray-300 rounded-md h-12 px-3 py-3.5 focus:outline-none focus:ring-0 focus:caret-brand-base text-base placeholder:text-gray-400 not-placeholder-shown:text-gray-800" placeholder="Ex. Alimentação" value={name} onChange={(e) => setName(e.target.value)} />
                            {errors.name && (
                                <p className="flex items-center gap-1 text-xs text-danger">
                                    <AlertCircle className="h-3.5 w-3.5" />
                                    {errors.name}
                                </p>
                            )}
                        </div>
                        <div className="flex flex-col gap-2 group">
                            <Label htmlFor="description" className="text-sm font-medium text-gray-700 group-focus-within:text-brand-base">Descrição</Label>
                            <input id="description" className="w-full border border-gray-300 rounded-md h-12 px-3 py-3.5 focus:outline-none focus:ring-0 focus:caret-brand-base text-base placeholder:text-gray-400 not-placeholder-shown:text-gray-800" placeholder="Descrição da categoria" value={description} onChange={(e) => setDescription(e.target.value)} />
                            <p className="text-xs text-gray-500 ">Opcional</p>
                        </div>
                        <div className="space-y-1">
                            <Label htmlFor="category" className="text-sm text-gray-700 font-medium">Ícone</Label>
                            <div className="flex flex-wrap gap-2">
                                {categoryIcons.map(({name: iconName, component: Icon}) => (
                                    <Button key={iconName} type="button" variant="ghost" size="icon-lg" onClick={() => setIcon(iconName)} className={`w-10.5 h-10.5 border text-gray-500 ${icon === iconName ? "border-brand-base ring-brand-base" : "border-gray-300"}`}>
                                        <Icon className="w-5 h-5" />
                                    </Button>
                                ))}
                            </div>
                        </div>
                        <div className="space-y-1">
                            <Label htmlFor="category" className="text-sm text-gray-700 font-medium">Cor</Label>
                            <div className="flex flex-wrap gap-2">
                                {categoryColors.map((item) => (
                                    <Button key={item} type="button" variant="ghost" onClick={() => setColor(item)} className={`h-7.5 w-12.5 p-1 border border-gray-300 ${color === item ? "border-brand-base ring-1 ring-brand-base" : "border-gray-300"}`}>
                                        <span
                                            className="h-5 w-10 rounded-[4px]"
                                            style={{
                                                backgroundColor: `var(--color-${item}-base)`
                                            }}
                                        />
                                    </Button>
                                ))}
                            </div>
                        </div>
                    </div>
                    <Button type="submit" disabled={isLoading} className="w-full bg-brand-base hover:bg-brand-dark">
                        {isLoading && <LoaderCircle className="h-4 w-4 animate-spin" />}
                        {isLoading ? "Salvando..." : "Salvar"}
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    )
}