import { ChevronRight } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

type Category = {
  name: string
  items: number
  amount: string
  color: string
  background: string
}

interface CategoryCardProps {
  categories: Category[]
  onManage?: () => void
}

export function CategoryCard({ categories, onManage }: CategoryCardProps) {
  return (
    <Card className="col-span-1 h-fit self-start rounded-xl gap-0 py-0">
        <CardHeader className="flex items-center justify-between border-b border-gray-200 py-5!">
          <CardTitle className="flex items-center gap-2 text-xs font-medium text-gray-500">CATEGORIAS</CardTitle>
          <Button onClick={onManage} className="flex items-center gap-1 text-sm font-medium text-brand-base hover:text-brand-base" variant="ghost" size="sm">
            Gerenciar
            <ChevronRight className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent className="flex flex-col gap-5 p-6">
            {categories.map((category) => (
                <div key={category.name} className="flex items-center gap-1">
                    <span className={`rounded-full px-3 py-1 text-sm font-medium ${category.background} ${category.color}`}>{category.name}</span>
                    <span className="flex-1 text-right text-sm text-gray-600">{category.items} itens</span>
                    <span className="text-right text-sm font-semibold text-gray-800 min-w-22">{category.amount}</span>
                </div>
            ))}
        </CardContent>
      </Card>
  )
}