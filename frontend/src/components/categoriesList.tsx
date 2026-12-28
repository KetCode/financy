import { ChevronRight } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import type { Category } from "@/types";
import { Link } from "react-router-dom";
import { formatCurrency } from "@/lib/utils";

interface CategoryListProps {
  categories: Category[]
  transactionCounts: Record<string, number>
  transactionAmounts: Record<string, number>
} 

export function CategoryList({ categories, transactionCounts, transactionAmounts }: CategoryListProps) {
  return (
    <Card className="col-span-1 h-fit self-start rounded-xl gap-0 py-0">
      <CardHeader className="flex items-center justify-between border-b border-gray-200 py-5!">
        <CardTitle className="flex items-center gap-2 text-xs font-medium text-gray-500">CATEGORIAS</CardTitle>
        <Link to="/categories">
          <Button className="flex items-center gap-1 text-sm font-medium text-brand-base hover:text-brand-base" variant="ghost" size="sm">
            Gerenciar
            <ChevronRight className="h-4 w-4" />
          </Button>
        </Link>
      </CardHeader>
      <CardContent className="flex flex-col gap-5 p-6">
        {categories.length === 0 ? (
          <p>Nenhuma categoria cadastrada.</p>
        ) : (
          categories.map((category) => (
            <div key={category.id} className="flex items-center gap-1">
              <span className="rounded-full px-3 py-1 text-sm font-medium" style={{backgroundColor: `var(--color-${category.color.trim().toLowerCase()}-light)`, color: `var(--color-${category.color.trim().toLowerCase()}-dark)`}}>{category.name}</span>
              <span className="flex-1 text-right text-sm text-gray-600">{transactionCounts[category.id] ?? 0} {(transactionCounts[category.id] ?? 0) === 1 ? "item" : "itens"}</span>
              <span className="text-right text-sm font-semibold text-gray-800 min-w-22">{formatCurrency(transactionAmounts[category.id] ?? 0)}</span>
            </div>
          ))
        )}
      </CardContent>
      </Card>
  )
}