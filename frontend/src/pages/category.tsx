import { CategoryCard } from "@/components/categoryCard";
import { CategoryDialog } from "@/components/categoryDialog";
import { DeleteDialog } from "@/components/deleteDialog";
import { SummaryCard } from "@/components/summaryCard";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useCategories } from "@/hooks/useCategories";
import { useTransactions } from "@/hooks/useTransactions";
import { DELETE_CATEGORY } from "@/lib/graphql/mutations/category";
import { LIST_CATEGORIES } from "@/lib/graphql/queries/category";
import { getCategoryIcon } from "@/lib/utils";
import type { Category } from "@/types";
import { useMutation } from "@apollo/client/react";
import { ArrowUpDown, CircleHelp, Plus, Tag } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export function CategoryPage() {
    const [openDialog, setOpenDialog] = useState(false)
    const [openDeleteDialog, setOpenDeleteDialog] = useState(false)
    const [selectedCategory, setSelectedCategory] = useState<Category | null>(null)
    const { categories, loading: loadingCategories, refetch: refetchCategories } = useCategories()
    const { transactions, loading: loadingTransactions } = useTransactions()

    const transactionCounts = transactions.reduce<Record<string, number>>((acc, transaction) => {
        acc[transaction.categoryId] = (acc[transaction.categoryId] ?? 0) + 1
        return acc
    }, {})
    const mostUsedCategory = [...categories].sort((a, b) => (transactionCounts[b.id] ?? 0) - (transactionCounts[a.id] ?? 0))[0]

    const [deleteCategoryMutation, { loading: loadingDelete }] = useMutation(DELETE_CATEGORY, {
        onCompleted: () => {
            toast.success("Categoria excluída com sucesso")
            setOpenDeleteDialog(false)
            setSelectedCategory(null)
        },
        onError: (error) => {
            toast.error("Falha ao excluir a categoria")
            console.error(error)
        },
        refetchQueries: [LIST_CATEGORIES],
        awaitRefetchQueries: true,
    })

    async function handleDelete() {
        if (!selectedCategory || loadingDelete) return

        await deleteCategoryMutation({
            variables: {
                id: selectedCategory.id,
            },
        })
        
    }
    
    return (
    <div className="space-y-6">
        <div className="flex items-center justify-between">
            <div className="flex flex-col">
                <Label className="text-2xl font-bold text-gray-800">Categorias</Label>
                <span className="text-gray-600">Organize suas transações por categorias</span>
            </div>
            <Button onClick={() => {setOpenDialog(true); setSelectedCategory(null)}} className="items-center bg-brand-base hover:bg-brand-dark">
                <Plus className="w-4 h-4 text-gray-100" />
                Nova categoria
            </Button>
        </div>

        <div className="grid grid-cols-3 gap-6">
            <SummaryCard variant="secondary" title={String(categories.length)} value={"total de categorias"} icon={Tag} iconColor="text-gray-700" />
            <SummaryCard variant="secondary" title={String(transactions.length)} value={"total de transações"} icon={ArrowUpDown} iconColor="text-purple-base" />
            <SummaryCard variant="secondary" title={mostUsedCategory && (transactionCounts[mostUsedCategory.id] ?? 0) > 0 ? mostUsedCategory.name : "Nenhuma"} value={"categoria mais utilizada"} icon={mostUsedCategory ? getCategoryIcon(mostUsedCategory.icon) : CircleHelp } iconColor="text-blue-base" />
        </div>

        <div className="grid grid-cols-4 gap-4">
            {categories.map((category) => (
                <CategoryCard key={category.id} name={category.name} description={category.description ?? ""} icon={getCategoryIcon(category.icon)} color={category.color} items={transactionCounts[category.id] ?? 0} onEdit={() => {setSelectedCategory(category); setOpenDialog(true)}} onDelete={() => {setSelectedCategory(category); setOpenDeleteDialog(true)}} />
            ))}
        </div>

        <CategoryDialog open={openDialog} onOpenChange={setOpenDialog} category={selectedCategory} />
        <DeleteDialog open={openDeleteDialog} onOpenChange={setOpenDeleteDialog} title={selectedCategory?.name ?? ""} loading={loadingDelete} onDelete={handleDelete} />
    </div>
  )
}