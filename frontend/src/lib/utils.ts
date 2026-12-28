import { format, isValid, parseISO } from "date-fns"
import {
    CarFront,
    Utensils,
    ShoppingCart,
    House,
    BriefcaseBusiness,
    HeartPulse,
    PiggyBank,
    Ticket,
    ToolCase,
    PawPrint,
    Gift,
    Dumbbell,
    BookOpen,
    BaggageClaim,
    Mailbox,
    ReceiptText,
    CircleHelp
} from "lucide-react"

export const getInitials = (name?: string) => {
    if (!name) return ""
    const parts = name.trim().split(/\s+/)
    
    if (parts.length === 1) {
        return parts[0].slice(0, 2).toUpperCase()
    }
    
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

export const categoryIcons = [
    { name: "BriefcaseBusiness", component: BriefcaseBusiness },
    { name: "CarFront", component: CarFront },
    { name: "HeartPulse", component: HeartPulse },
    { name: "PiggyBank", component: PiggyBank },
    { name: "ShoppingCart", component: ShoppingCart },
    { name: "Ticket", component: Ticket },
    { name: "ToolCase", component: ToolCase },
    { name: "Utensils", component: Utensils },
    { name: "PawPrint", component: PawPrint },
    { name: "House", component: House },
    { name: "Gift", component: Gift },
    { name: "Dumbbell", component: Dumbbell },
    { name: "BookOpen", component: BookOpen },
    { name: "BaggageClaim", component: BaggageClaim },
    { name: "Mailbox", component: Mailbox },
    { name: "ReceiptText", component: ReceiptText }
]

export const categoryColors = [
    "green",
    "blue",
    "purple",
    "pink",
    "red",
    "orange",
    "yellow"
]

export function getCategoryIcon(name: string) {
    return categoryIcons.find((item) => item.name === name)?.component ?? CircleHelp
}

export const formatCurrency = (value: number, showSymbol = true) => {
    if (!showSymbol) {
        return new Intl.NumberFormat("pt-BR", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(value)
    }
    
    return new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(value)
}

export function toDateInputValue(value?: string | null): string {
    if (!value) return ""
    const trimmed = value.trim()
    if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return trimmed

    const parsed = parseISO(trimmed)
    return isValid(parsed) ? format(parsed, "yyyy-MM-dd") : ""
}