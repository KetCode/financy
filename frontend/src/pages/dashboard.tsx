import { CategoryCard } from "@/components/categoriesCard";
import { RecentTransactions } from "@/components/recentTransactions";
import { SummaryCard } from "@/components/summaryCard";
import { CircleArrowDown, CircleArrowUp, Wallet } from "lucide-react";

export function Dashboard() {

    const categories = [
        {
            name: "Alimentação",
            items: 12,
            amount: "R$ 542,30",
            color: "text-blue-700",
            background: "bg-blue-100",
        },
        {
            name: "Transporte",
            items: 8,
            amount: "R$ 385,50",
            color: "text-purple-700",
            background: "bg-purple-100",
        },
        {
            name: "Mercado",
            items: 3,
            amount: "R$ 298,75",
            color: "text-orange-700",
            background: "bg-orange-100",
        },
        {
            name: "Entretenimento",
            items: 2,
            amount: "R$ 186,20",
            color: "text-pink-700",
            background: "bg-pink-100",
        },
        {
            name: "Utilidades",
            items: 7,
            amount: "R$ 245,80",
            color: "text-yellow-700",
            background: "bg-yellow-100",
        },
    ];

    const transactions = [
        {
            id: 1,
            title: "Pagamento de Salário",
            category: "Receita",
            date: "01/12/25",
            amount: "R$ 4.250,00",
            type: "income" as const,
            icon: Wallet,
            iconColor: "text-green-600",
            iconBackground: "bg-green-100",
            categoryColor: "text-green-700",
            categoryBackground: "bg-green-100",
        },
        {
            id: 2,
            title: "Jantar no Restaurante",
            category: "Alimentação",
            date: "30/11/25",
            amount: "R$ 89,50",
            type: "expense" as const,
            icon: Wallet,
            iconColor: "text-blue-600",
            iconBackground: "bg-blue-100",
            categoryColor: "text-blue-700",
            categoryBackground: "bg-blue-100",
        },
        {
            id: 3,
            title: "Posto de Gasolina",
            category: "Transporte",
            date: "29/11/25",
            amount: "R$ 100,00",
            type: "expense" as const,
            icon: Wallet,
            iconColor: "text-purple-600",
            iconBackground: "bg-purple-100",
            categoryColor: "text-purple-700",
            categoryBackground: "bg-purple-100",
        },
        {
            id: 4,
            title: "Compras no Mercado",
            category: "Mercado",
            date: "28/11/25",
            amount: "R$ 156,80",
            type: "expense" as const,
            icon: Wallet,
            iconColor: "text-orange-600",
            iconBackground: "bg-orange-100",
            categoryColor: "text-orange-700",
            categoryBackground: "bg-orange-100",
        },
        {
            id: 5,
            title: "Retorno de Investimento",
            category: "Investimento",
            date: "26/11/25",
            amount: "R$ 340,25",
            type: "income" as const,
            icon: Wallet,
            iconColor: "text-green-600",
            iconBackground: "bg-green-100",
            categoryColor: "text-green-700",
            categoryBackground: "bg-green-100",
        },
    ];

  return (
    <div className="grid grid-cols-3 gap-6 bg-gray-100">
      <SummaryCard title="Saldo total" value="R$ 1.000,00" icon={Wallet} iconColor="text-purple-base" />
      <SummaryCard title="Receitas do mês" value="R$ 1.000,00" icon={CircleArrowUp} iconColor="text-brand-base" />
      <SummaryCard title="Despesas do mês" value="R$ 1.000,00" icon={CircleArrowDown} iconColor="text-red-base" />

      <RecentTransactions transactions={transactions} onViewAll={() => {}} onNewTransaction={() => {}} />
      <CategoryCard categories={categories} onManage={() => {}} />
    </div>
  )
}