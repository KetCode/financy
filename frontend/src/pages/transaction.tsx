import { DeleteDialog } from "@/components/deleteDialog";
import { TransactionDialog } from "@/components/transactionDialog";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useCategories } from "@/hooks/useCategories";
import { useTransactions } from "@/hooks/useTransactions";
import { DELETE_TRANSACTION } from "@/lib/graphql/mutations/transaction";
import { LIST_TRANSACTIONS } from "@/lib/graphql/queries/transaction";
import { formatCurrency, getCategoryIcon } from "@/lib/utils";
import type { Transaction } from "@/types";
import { useMutation } from "@apollo/client/react";
import { format, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";
import { ChevronLeft, ChevronRight, CircleArrowDown, CircleArrowUp, Plus, Search, SquarePen, Trash, X } from "lucide-react";
import { useState } from "react";
import type { DateRange } from "react-day-picker";
import { toast } from "sonner";

export function TransactionPage() {
    const [type, setType] = useState<string | null>("all")
    const [category, setCategory] = useState<string | null>("all")
    const [search, setSearch] = useState("")
    const [date, setDate] = useState<DateRange | undefined>({from: undefined, to: undefined})
    const [calendarOpen, setCalendarOpen] = useState(false)
    const [openDialog, setOpenDialog] = useState(false)
    const [openDeleteDialog, setOpenDeleteDialog] = useState(false)
    const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null)
    const { categories } = useCategories()
    const { transactions } = useTransactions()
    const selectedCategory = categories.find((item) => item.id === category)

    const filteredTransactions = transactions.filter((transaction) => {
        const matchesSearch = !search.trim() || transaction.description.toLowerCase().includes(search.toLowerCase())
        const matchesType = !type || type === "all" || transaction.type === type
        const matchesCategory = !category || category === "all" || transaction.categoryId === category
        
        let matchesDate = true
        if (date?.from || date?.to) {
            const txDate = parseISO(transaction.date)
            if (Number.isNaN(txDate.getTime())) matchesDate = false
            else {
                const txTime = txDate.getTime()

                if(date.from) {
                    const start = new Date(date.from)
                    start.setHours(0, 0, 0, 0)
                    if (txTime < start.getTime()) matchesDate = false
                }

                if(date.to) {
                    const end = new Date(date.to)
                    end.setHours(23, 59, 59, 999)
                    if (txTime > end.getTime()) matchesDate = false
                }
            }
        }

        return matchesSearch && matchesType && matchesCategory && matchesDate
    })

    const [page, setPage] = useState(1)
    const pageSize = 10
    const totalResults = filteredTransactions.length
    const totalPages = Math.max(1, Math.ceil(totalResults / pageSize))
    const safePage = Math.min(page, totalPages)
    const startIndex = (safePage - 1) * pageSize
    const endIndex = Math.min(startIndex + pageSize, totalResults)
    const paginatedTransactions = filteredTransactions.slice(startIndex, endIndex)

    const [deleteTransactionMutation, { loading: loadingDelete }] = useMutation(DELETE_TRANSACTION, {
        onCompleted: () => {
            toast.success("Transação excluída com sucesso")
            setOpenDeleteDialog(false)
            setSelectedTransaction(null)
        },
        onError: (error) => {
            toast.error("Falha ao excluir a transação")
            console.error(error)
        },
        refetchQueries: [LIST_TRANSACTIONS],
        awaitRefetchQueries: true,
    })

    async function onDelete() {
        if (!selectedTransaction || loadingDelete) return

        await deleteTransactionMutation({
            variables: {
                id: selectedTransaction.id,
            },
        })
    }

    return (
    <div className="space-y-8">
        <div className="flex items-center justify-between">
            <div className="flex flex-col">
                <Label className="text-2xl font-bold text-gray-800">Transações</Label>
                <span className="text-gray-600">Gerencie todas as suas transações financeiras</span>
            </div>
            <Button onClick={() => {setOpenDialog(true); setSelectedTransaction(null)}} className="items-center bg-brand-base hover:bg-brand-dark">
                <Plus className="w-4 h-4 text-gray-100" />
                Nova transação
            </Button>
        </div>

        <Card className="flex w-full flex-row gap-4 rounded-xl px-6 py-5">
            <div className="flex flex-1 flex-col justify-center gap-2">
                <p className="font-medium text-gray-700">
                    Buscar
                </p>
                <div className="relative flex items-center text-gray-400">
                    <Search className="w-4 h-4 absolute left-3" />
                    <Input type="text" value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10! border-gray-300 h-12 px-3 py-3.5 shadow-none focus:outline-none focus:ring-0 focus-visible:ring-0 focus:caret-brand-base placeholder:text-gray-400 not-placeholder-shown:text-gray-800" placeholder="Buscar por descrição" />
                </div>
            </div>
            <div className="flex flex-1 flex-col justify-center gap-2">
                <p className="font-medium text-gray-700">
                    Tipo
                </p>
                <Select value={type} onValueChange={(value) => { setType(value); setPage(1) }}>
                    <SelectTrigger className="w-full shrink-0 border-gray-300 h-12! px-3">
                        <SelectValue placeholder="Todos">{type === "income" ? "Entrada" : type === "expense" ? "Saída" : "Todos"}</SelectValue>
                    </SelectTrigger>
                    <SelectContent side="bottom" align="start" alignItemWithTrigger={false} className="w-67">
                        <SelectItem value="all">Todos</SelectItem>
                        <SelectItem value="income">Entrada</SelectItem>
                        <SelectItem value="expense">Saída</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="flex flex-1 flex-col justify-center gap-2">
                <p className="font-medium text-gray-700">
                    Categoria
                </p>
                <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger className="w-full shrink-0 border-gray-300 h-12! px-3">
                        <SelectValue placeholder="Todos">{category === "all" ? "Todas" : selectedCategory?.name}</SelectValue>
                    </SelectTrigger>
                    <SelectContent side="bottom" align="start" alignItemWithTrigger={false} className="w-67">
                        <SelectItem value="all">Todas</SelectItem>
                        {categories.map((category) => (
                                <SelectItem key={category.id} value={category.id}>{category.name}</SelectItem>
                            )
                        )}
                    </SelectContent>
                </Select>
            </div>
            <div className="flex flex-1 flex-col justify-center gap-2 relative">
                <p className="font-medium text-gray-700">
                    Período
                </p>
                <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
                    <PopoverTrigger render={
                        <Button variant="ghost" className="w-full border border-gray-300 rounded-md h-12 px-3 py-3.5 text-gray-800 focus:outline-none focus:ring-0 text-sm font-normal text-left justify-start">
                            {date?.from ? (date.to ? (<>{format(date.from, "dd/MM/yy")} -{" "}{format(date.to, "dd/MM/yy")}</>): (format(date.from, "dd/MM/yy"))): ("Selecione um período")}
                        </Button>} />
                        {(date?.from || date?.to) && (
                            <Button type="button" variant="ghost" size="icon-sm" onClick={() => {setDate({ from: undefined, to: undefined }); setPage(1); setCalendarOpen(false)}} className="absolute right-2 bottom-2">
                                <X />
                            </Button>
                        )}
                    <PopoverContent>
                        <Calendar mode="range" selected={date} onSelect={(range) => {setDate(range); setPage(1)}} locale={ptBR} disabled={(date) => date > new Date()} />
                    </PopoverContent>
                </Popover>
            </div>
        </Card>

        <div className="border border-gray-200 rounded-[12px] overflow-hidden">
            <Table className="bg-white">
                <TableHeader>
                    <TableRow className="text-xs font-medium">
                        <TableHead className="w-103.5 px-6 py-5 text-gray-500">{"Descrição".toUpperCase()}</TableHead>
                        <TableHead className="w-28 px-6 py-5 text-gray-500 text-center">{"Data".toUpperCase()}</TableHead>
                        <TableHead className="w-50 px-6 py-5 text-gray-500 text-center">{"Categoria".toUpperCase()}</TableHead>
                        <TableHead className="w-34 px-6 py-5 text-gray-500 text-center">{"Tipo".toUpperCase()}</TableHead>
                        <TableHead className="w-50 px-6 py-5 text-gray-500 text-right">{"Valor".toUpperCase()}</TableHead>
                        <TableHead className="w-30 px-6 py-5 text-gray-500 text-right">{"Ações".toUpperCase()}</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {paginatedTransactions.map((transaction) => {
                        const Icon: React.ElementType = getCategoryIcon(transaction.category?.icon ?? "")
                        const AmountIcon = transaction.type === "income" ? CircleArrowUp : CircleArrowDown
                        
                        return (
                            <TableRow key={transaction.id}>
                                <TableCell className="text-gray-800 font-medium text-base flex flex-row items-center px-6 py-0 h-18 gap-4">
                                    <div 
                                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                                        style={{
                                            backgroundColor: `var(--color-${transaction.category?.color.trim().toLowerCase()}-light)`,
                                            color: `var(--color-${transaction.category?.color.trim().toLowerCase()}-base)`
                                        }}
                                    >
                                        <Icon className="w-4 h-4" />
                                    </div>
                                    {transaction.description}
                                </TableCell>
                                <TableCell className="text-center text-gray-600 px-6 py-0">{format(parseISO(transaction.date), "dd/MM/yy")}</TableCell>
                                <TableCell className="text-center px-6 py-0">
                                    <div className="flex px-6 w-40 justify-center">
                                        <span 
                                            className="rounded-full px-3 py-1 text-sm font-medium whitespace-nowrap"
                                            style={{
                                                backgroundColor: `var(--color-${transaction.category?.color.trim().toLowerCase()}-light)`,
                                                color: `var(--color-${transaction.category?.color.trim().toLowerCase()}-dark)`
                                            }}
                                        >{transaction.category?.name}</span>
                                    </div>
                                </TableCell>
                                <TableCell className="text-center px-6 py-0 flex items-center justify-center gap-2 font-medium">
                                    <AmountIcon className={`h-4 w-4 shrink-0 ${transaction.type === "income" ? "text-brand-base" : "text-red-base"}`} />
                                    <span className={`${transaction.type === "income" ? "text-brand-base" : "text-red-base"}`}>{transaction.type === "income" ? "Entrada" : "Saída"}</span>
                                </TableCell>
                                <TableCell className="text-right font-semibold px-6 py-0">
                                    {transaction.type === "income" ? "+" : "-"}{" "}{formatCurrency(transaction.amount)}
                                </TableCell>
                                <TableCell className="text-center px-6 py-0 gap-2 flex flex-row">
                                    <Button onClick={() => {setSelectedTransaction(transaction); setOpenDeleteDialog(true)}} className="flex items-center p-2 text-sm font-medium text-danger hover:text-danger" variant="outline" size="sm">
                                        <Trash className="h-4 w-4" />
                                    </Button>
                                    <Button onClick={() => {setSelectedTransaction(transaction); setOpenDialog(true)}} className="flex items-center p-2 text-sm font-medium text-gray-700 hover:text-gray-700" variant="outline" size="sm">
                                        <SquarePen className="h-4 w-4" />
                                    </Button>
                                </TableCell>
                            </TableRow>
                        )
                    })}
                </TableBody>
            </Table>
            <div className="flex h-18 w-full bg-white items-center justify-between border-t border-gray-200 px-6 py-5">
                <span className="text-sm text-gray-700">{totalResults === 0 ? ("0 resultados") : (
                    <div className="flex gap-1">
                        <span className="font-medium">{startIndex + 1}</span>
                        {" a "}
                        <span className="font-medium">{endIndex}</span>
                        <span>|</span>
                        <span className="font-medium">{totalResults}</span>
                        <span>resultados</span>
                    </div>
                )}</span>

                <div className="flex items-center gap-2">
                    <Button type="button" variant="outline" size="icon-sm" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={safePage === 1} className="border-gray-300 text-gray-700" aria-label="Página anterior">
                        <ChevronLeft className="h-4 w-4" />
                    </Button>

                    {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => {
                        const isActive = pageNumber === safePage
                        return (
                            <Button 
                                key={pageNumber}
                                type="button"
                                size="icon-sm"
                                variant="outline"
                                onClick={() => setPage(pageNumber)}
                                aria-current={isActive ? "page" : undefined}
                                className={`font-medium ${isActive ? "bg-brand-base text-white" : "text-gray-700"}`}
                            
                            >
                                {pageNumber}
                            </Button>
                        )
                    })}
                    
                    <Button type="button" variant="outline" size="icon-sm" onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={safePage === totalPages} className="border-gray-300 text-gray-700" aria-label="Próxima página">
                        <ChevronRight className="h-4 w-4" />
                    </Button>
                </div>
            </div>
        </div>

      <TransactionDialog open={openDialog} onOpenChange={setOpenDialog} transaction={selectedTransaction} />
      <DeleteDialog open={openDeleteDialog} onOpenChange={setOpenDeleteDialog} title={selectedTransaction?.description ?? ""} loading={loadingDelete} onDelete={onDelete} />
    </div>
  )
}