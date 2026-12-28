import { CategoryList } from "@/components/categoriesList";
import { RecentTransactions } from "@/components/recentTransactions";
import { SummaryCard } from "@/components/summaryCard";
import { TransactionDialog } from "@/components/transactionDialog";
import { CircleArrowDown, CircleArrowUp, Wallet } from "lucide-react";
import { useState } from "react";
import { useCategories } from "@/hooks/useCategories";
import { useTransactions } from "@/hooks/useTransactions";
import { TransactionType } from "@/types";
import { formatCurrency } from "@/lib/utils";

export function Dashboard() {
    const [openDialog, setOpenDialog] = useState(false)
    const { categories, loading: loadingCategories, refetch: refetchCategories } = useCategories()
    const { transactions, loading: loadingTransactions } = useTransactions()
    
    const transactionCounts = transactions.reduce<Record<string, number>>((acc, transaction) => {
        acc[transaction.categoryId] = (acc[transaction.categoryId] ?? 0) + 1
        return acc
    }, {})

    const transactionAmounts = (transactions ?? []).reduce<Record<string, number>>((acc, transaction) => {
        acc[transaction.categoryId] = (acc[transaction.categoryId] ?? 0) + Number(transaction.amount)
        return acc
    }, {})

    const totals = (transactions ?? []).reduce(
        (acc, transaction) => {
            const amount = Number(transaction.amount) || 0

            switch (transaction.type) {
                case TransactionType.income:
                    acc.income += amount
                    acc.incomeCount += 1
                    break
                case TransactionType.expense:
                    acc.expense += amount
                    acc.expenseCount += 1
                    break
                default:
                    break
            }
            return acc
        }, { income: 0, expense: 0, incomeCount: 0, expenseCount: 0 }
    )

    const balance = totals.income - totals.expense
    const balanceColor = balance > 0 ? "text-green-dark" : balance < 0 ? "text-red-dark" : "text-gray-800"

  return (
    <div className="grid grid-cols-3 gap-6 items-start bg-gray-100">
      <SummaryCard title="Saldo total" value={formatCurrency(Math.abs(balance))} icon={Wallet} iconColor="text-purple-base" valueColor={balanceColor} />
      <SummaryCard title="Receitas do mês" value={formatCurrency(totals.income)} icon={CircleArrowUp} iconColor="text-brand-base" />
      <SummaryCard title="Despesas do mês" value={formatCurrency(totals.expense)} icon={CircleArrowDown} iconColor="text-red-base" />

      <RecentTransactions transactions={transactions} onViewAll={() => {}} onNewTransaction={() => setOpenDialog(true)} />
      <CategoryList categories={categories} transactionCounts={transactionCounts} transactionAmounts={transactionAmounts} />

      <TransactionDialog open={openDialog} onOpenChange={setOpenDialog} />
    </div>
  )
}