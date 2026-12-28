import { useEffect, useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog"
import currency from "../assets/currency.svg"
import { Label } from "./ui/label"
import { Button } from "./ui/button"
import type { SubmitEvent } from "react"
import { useMutation } from "@apollo/client/react"
import { CircleArrowDown, CircleArrowUp, LoaderCircle } from "lucide-react"
import { CREATE_TRANSACTION, UPDATE_TRANSACTION } from "@/lib/graphql/mutations/transaction"
import { TransactionType, type Transaction } from "@/types"
import { toast } from "sonner"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover"
import { Calendar } from "./ui/calendar"
import { format, isValid } from "date-fns"
import { useCategories } from "@/hooks/useCategories"
import { LIST_TRANSACTIONS } from "@/lib/graphql/queries/transaction"
import { formatCurrency, toDateInputValue } from "@/lib/utils"

interface TransactionDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    transaction?: Transaction | null
}


export function TransactionDialog ({ open, onOpenChange, transaction }: TransactionDialogProps) {
    const [type, setType] = useState<TransactionType>(TransactionType.expense)
    const [description, setDescription] = useState("")
    const [date, setDate] = useState("")
    const [calendarOpen, setCalendarOpen] = useState(false)
    const [amount, setAmount] = useState("")
    const [category, setCategory] = useState<string | null>(null)
    const { categories } = useCategories()
    const selectedCategory = categories.find((item) => item.id === category)
    const [errors, setErrors] = useState({
        description: "",
        amount: "",
        category: ""
    })

    const isEditing = !!transaction?.id

    const dateValue = toDateInputValue(date)
    const parsedDate = dateValue ? new Date(`${dateValue}T12:00:00`) : undefined
    const selectedDate = parsedDate && isValid(parsedDate) ? parsedDate : undefined
    
    const [createTransaction, { loading: creating }] = useMutation(CREATE_TRANSACTION, {
        onCompleted({ createTransaction }) {
            if(createTransaction) {
                toast.success("Transação criada com sucesso!")
                resetForm()
                onOpenChange(false)
            }
        },
        onError(error) {
            toast.error("Falha ao criar a transação")
            console.log(error)
        },
        refetchQueries: [LIST_TRANSACTIONS],
        awaitRefetchQueries: true,
    })

    const [updateTransaction, { loading: updating }] = useMutation(UPDATE_TRANSACTION, {
            onCompleted: () => {
                    toast.success("Transação atualizada com sucesso!")
                    onOpenChange(false)
            },
            onError(error) {
                toast.error("Falha ao editar a Transação")
                console.error(error)
            },
            refetchQueries: [LIST_TRANSACTIONS],
            awaitRefetchQueries: true,
        })

    const isLoading = creating || updating

    const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (!validateForm()) return

        const data = {
            description,
            amount: Number(amount.replace(/\./g, "").replace(",", ".")),
            type,
            categoryId: category ?? "",
            ...(toDateInputValue(date) ? {date: `${toDateInputValue(date)}T12:00:00.000Z`} : {})
        }

        if(transaction?.id) {
            await updateTransaction({
                variables: {
                    id: transaction.id,
                    data
                }
            })
        } else {
            await createTransaction({
                variables: {
                    data
                }
            })
        }
    }

    const resetForm = () => {
        setType(TransactionType.expense)
        setDescription("")
        setDate("")
        setAmount("")
        setCategory(null)
        setErrors({
            description: "",
            amount: "",
            category: ""
        })
    }

    const validateForm = () => {
        const newErrors = { description: "", amount: "", category: "" };

        if (!description.trim()) {
            newErrors.description = "Descrição é obrigatória";
        }

        if (!amount.trim()) {
            newErrors.amount = "Valor é obrigatório";
        }

        if (!category) {
            newErrors.category = "Categoria é obrigatória";
        }

        setErrors(newErrors);
        return !Object.values(newErrors).some(error => error !== "")
    }

    useEffect(() => {
            if (!open) return
            if (transaction) {
                setType(transaction.type)
                setDescription(transaction.description)
                setDate(toDateInputValue(transaction.date))
                setAmount(formatCurrency(transaction.amount, false))
                setCategory(transaction.categoryId)
            } else {
                resetForm()
            }
        }, [open, transaction])

    return (
        <Dialog open={open} onOpenChange={(value) => {onOpenChange(value); if(!value) resetForm()}}>
            <DialogContent>
                <DialogHeader className="gap-0.5">
                    <DialogTitle className="text-sm text-gray-800 font-semibold">{isEditing? "Editar transação" : "Nova transação"}</DialogTitle>
                    <DialogDescription className="text-sm text-gray-600">Registre sua despesa ou receita</DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="flex border border-gray-200 rounded-[12px] p-2">
                        <Button type="button" onClick={() => setType(TransactionType.expense)} className={`flex flex-1 min-h-11.5 ${type === TransactionType.expense ? "border border-red-base bg-gray-100 text-gray-800" : "text-gray-600"}`} variant="ghost">
                            <CircleArrowDown className={`w-4 h-4 ${type === TransactionType.expense ? "text-red-base" : "text-gray-400"}`} />
                            Despesa
                        </Button>
                        <Button type="button" onClick={() => setType(TransactionType.income)} className={`flex flex-1 min-h-11.5 ${type === TransactionType.income ? "border border-green-base bg-gray-100 text-gray-800" : "text-gray-600"}`} variant="ghost">
                            <CircleArrowUp className={`w-4 h-4 ${type === TransactionType.income ? "text-green-base" : "text-gray-400"}`} />
                            Receita
                        </Button>
                    </div>
                    <div className="flex flex-col space-y-4">
                        <div className="space-y-1 group">
                            <Label htmlFor="description" className="text-sm text-gray-700 font-medium group-focus-within:text-brand-base">Descrição</Label>
                            <input id="description" className="w-full border border-gray-300 rounded-md h-12 px-3 py-3.5 focus:outline-none focus:ring-0 focus:caret-brand-base text-base placeholder:text-gray-400 not-placeholder-shown:text-gray-800" placeholder="Ex. Almoço no restaurante" value={description} onChange={(e) => setDescription(e.target.value)} />
                        </div>
                        <div className="flex gap-4">
                            <div className="space-y-1 group flex-1">
                                <Label htmlFor="date" className="text-sm text-gray-700 font-medium">Data</Label>
                                <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
                                    <PopoverTrigger render={
                                        <Button variant="ghost" className="w-full border border-gray-300 rounded-md h-12 px-3 py-3.5 focus:outline-none focus:ring-0 text-sm font-normal text-left justify-start">
                                            <span className={selectedDate ? "text-gray-800" : "text-gray-400"}>{selectedDate ? format(selectedDate, "dd/MM/yy") : "Selecione"}</span>
                                        </Button>} />
                                    <PopoverContent>
                                        <Calendar mode="single" selected={selectedDate} onSelect={(picked) => { if(picked) setDate(format(picked, "yyyy-MM-dd")); setCalendarOpen(false)}} />
                                    </PopoverContent>
                                </Popover>
                            </div>
                            <div className="space-y-1 group max-w-48">
                                <Label htmlFor="amount" className="text-sm text-gray-700 font-medium group-focus-within:text-brand-base">Valor</Label>
                                <div className="flex items-center relative">
                                    <img src={currency} alt="currency" className={`pointer-events-none absolute left-3 h-4 w-4 ${errors.amount ? "text-danger" : "text-gray-400 group-focus-within:text-brand-base peer-not-placeholder-shown:text-gray-800"}`} />
                                    <input id="amount" placeholder="0,00" className="w-full border border-gray-300 rounded-md h-12 pl-8.5 px-3 py-3.5 focus:outline-none focus:ring-0 focus:caret-brand-base text-base placeholder:text-gray-800 not-placeholder-shown:text-gray-800" value={amount} onChange={(e) => {const value = e.target.value.replace(/[^0-9,]/g, ""); setAmount(value)}} />
                                </div>
                            </div>
                        </div>
                        <div className="space-y-1">
                            <Label htmlFor="category" className="text-sm text-gray-700 font-medium">Categoria</Label>
                            <Select value={category} onValueChange={setCategory}>
                                <SelectTrigger id="category" className="h-12! w-full border-gray-300 rounded-md px-3 py-3.5 ">
                                    <SelectValue placeholder="Selecione">
                                        {selectedCategory?.name}
                                    </SelectValue>
                                </SelectTrigger>
                                <SelectContent className="rounded-lg border-gray-300 bg-white p-3" side="bottom" align="start" alignItemWithTrigger={false}>
                                    {categories.map((item) => (
                                        <SelectItem key={item.id} value={item.id} className="cursor-pointer rounded-md py-2 text-base text-gray-800 [&_svg]:text-success [&_svg]:stroke-success">
                                            {item.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <Button type="submit" className="w-full bg-brand-base hover:bg-brand-dark">
                        {isLoading && <LoaderCircle className="h-4 w-4 animate-spin" />}
                        {isLoading ? "Salvando..." : "Salvar"}
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    )
}