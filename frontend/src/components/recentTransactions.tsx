import { ChevronRight, CircleArrowDown, CircleArrowUp, Plus } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";

type Transaction = {
  id: number
  title: string
  category: string
  date: string
  amount: string
  type: "income" | "expense"
  icon: React.ElementType
  iconColor: string
  iconBackground: string
  categoryColor: string
  categoryBackground: string
}

interface RecentTransactionsProps {
  transactions: Transaction[]
  onViewAll?: () => void
  onNewTransaction?: () => void
}

export function RecentTransactions({ transactions, onViewAll, onNewTransaction }: RecentTransactionsProps) {
  return (
    <Card className="col-span-2 rounded-xl gap-0 py-0">
        <CardHeader className="flex items-center justify-between border-b border-gray-200 py-5!">
          <CardTitle className="flex items-center gap-2 text-xs font-medium text-gray-500">TRANSAÇÕES RECENTES</CardTitle>
          <Button onClick={onViewAll} className="flex items-center gap-1 text-sm font-medium text-brand-base hover:text-brand-base" variant="ghost" size="sm">
            Ver todas
            <ChevronRight className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent className="flex flex-col gap-0 px-0">
            {transactions.map((transaction) => {
                const Icon = transaction.icon
                const AmountIcon = transaction.type === "income" ? CircleArrowUp : CircleArrowDown
                
                return (
                    <div key={transaction.id} className="flex min-h-20 items-center border-b border-gray-200">
                        <div className="flex flex-1 items-center gap-4 px-6">
                            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${transaction.iconBackground}`}>
                                <Icon className={`h-4 w-4 ${transaction.iconColor}`} />
                            </div>
                            <div className="flex flex-col gap-0.5">
                                <span className="text-base font-medium text-gray-800">{transaction.title}</span>
                                <span className="text-sm text-gray-600">{transaction.date}</span>
                            </div>
                        </div>

                        {/* Category Section */}
                        <div className="flex px-6 w-40 justify-center">
                            <span className={`rounded-full px-3 py-1 text-sm font-medium whitespace-nowrap ${transaction.categoryBackground} ${transaction.categoryColor}`}>{transaction.category}</span>
                        </div>

                        {/* Amount Section */}
                        <div className="flex items-center justify-end gap-2 px-6 w-40">
                            <span className="text-sm font-semibold text-gray-800 whitespace-nowrap">{transaction.type === "income" ? "+" : "-"}{" "}{transaction.amount}</span>
                            <AmountIcon className={`h-4 w-4 shrink-0 ${transaction.type === "income" ? "text-brand-base" : "text-red-base"}`} />
                        </div>
                    </div>
                )
            })}
        </CardContent>

        <CardFooter className="flex items-center justify-center border-t border-gray-200 py-5!">
            <Button onClick={onNewTransaction} className="flex items-center gap-1 text-sm font-medium text-brand-base hover:text-brand-base" variant="ghost" size="sm">
                <Plus className="h-5 w-5" />
                Nova transação
            </Button>
        </CardFooter>
      </Card>
  )
}