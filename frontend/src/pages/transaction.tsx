import { TransactionDialog } from "@/components/transactionDialog";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Transaction } from "@/types";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Plus, Search } from "lucide-react";
import { useState } from "react";
import type { DateRange } from "react-day-picker";

export function TransactionPage() {
    const [type, setType] = useState<string | null>("Todos")
    const [category, setCategory] = useState<string | null>("Todas")
    const [date, setDate] = useState<DateRange | undefined>({from: undefined, to: undefined})
    const [calendarOpen, setCalendarOpen] = useState(false)
    const [openDialog, setOpenDialog] = useState(false)
    const [openDeleteDialog, setOpenDeleteDialog] = useState(false)
    const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null)
    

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
                    <Input type="text" className="pl-10! border-gray-300 h-12 px-3 py-3.5 shadow-none focus:outline-none focus:ring-0 focus-visible:ring-0 focus:caret-brand-base placeholder:text-gray-400 not-placeholder-shown:text-gray-800" placeholder="Buscar por descrição" />
                </div>
            </div>
            <div className="flex flex-1 flex-col justify-center gap-2">
                <p className="font-medium text-gray-700">
                    Tipo
                </p>
                <Select value={type} onValueChange={setType}>
                    <SelectTrigger className="w-full shrink-0 border-gray-300 h-12! px-3">
                        <SelectValue placeholder="Todos" />
                    </SelectTrigger>
                    <SelectContent side="bottom" align="start" alignItemWithTrigger={false} className="w-67">
                        <SelectItem value="Todos">Todos</SelectItem>
                        <SelectItem value="Uva">Uva</SelectItem>
                        <SelectItem value="Maçã">Maçã</SelectItem>
                        <SelectItem value="Salada">Salada</SelectItem>
                        <SelectItem value="Mista">Mista</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="flex flex-1 flex-col justify-center gap-2">
                <p className="font-medium text-gray-700">
                    Categoria
                </p>
                <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger className="w-full shrink-0 border-gray-300 h-12! px-3">
                        <SelectValue placeholder="Todos" />
                    </SelectTrigger>
                    <SelectContent side="bottom" align="start" alignItemWithTrigger={false} className="w-67">
                        <SelectItem value="Todas">Todas</SelectItem>
                        <SelectItem value="Uva">Uva</SelectItem>
                        <SelectItem value="Maçã">Maçã</SelectItem>
                        <SelectItem value="Salada">Salada</SelectItem>
                        <SelectItem value="Mista">Mista</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="flex flex-1 flex-col justify-center gap-2">
                <p className="font-medium text-gray-700">
                    Período
                </p>
                <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
                    <PopoverTrigger render={
                        <Button variant="ghost" className="w-full border border-gray-300 rounded-md h-12 px-3 py-3.5 text-gray-800 focus:outline-none focus:ring-0 text-sm font-normal text-left justify-start">
                            {date?.from ? (date.to ? (<>{format(date.from, "dd/MM/yyyy")} -{" "}{format(date.to, "dd/MM/yyyy")}</>): (format(date.from, "dd/MM/yyyy"))): ("Selecione um período")}
                        </Button>} />
                    <PopoverContent>
                        <Calendar mode="range" selected={date} onSelect={setDate} locale={ptBR} disabled={(date) => date > new Date()} />
                    </PopoverContent>
                </Popover>
            </div>
        </Card>

      <TransactionDialog open={openDialog} onOpenChange={setOpenDialog} />
    </div>
  )
}