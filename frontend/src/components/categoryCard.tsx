import { SquarePen, Trash } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";

interface CategoryCardProps {
    name: string
    description: string
    icon: React.ElementType
    color: string
    items: number
    onEdit: () => void
    onDelete: () => void
}

export function CategoryCard({name, description, icon: Icon, color, items, onEdit, onDelete}: CategoryCardProps) {
    return (
        <Card className="col-span-1 h-fit self-start rounded-xl gap-0 py-0">
            <CardHeader className="flex flex-row items-center justify-between py-5!">
                <CardTitle 
                    className="flex items-center justify-center gap-2 rounded-md w-10 h-10"
                    style={{
                        backgroundColor: `var(--color-${color.trim().toLowerCase()}-light)`,
                        color: `var(--color-${color.trim().toLowerCase()}-base)`
                    }}
                >
                    <Icon className="h-4 w-4" />
                </CardTitle>
                <div className="flex gap-2">
                    <Button onClick={() => {onDelete()}} className="flex items-center p-2 text-sm font-medium text-danger hover:text-danger" variant="outline" size="sm">
                        <Trash className="h-4 w-4" />
                    </Button>
                    <Button onClick={() => {onEdit()}} className="flex items-center p-2 text-sm font-medium text-gray-700 hover:text-gray-700" variant="outline" size="sm">
                        <SquarePen className="h-4 w-4" />
                    </Button>
                </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-0 pb-5">
                <span className="text-base font-semibold">{name}</span>
                <span className="text-sm text-gray-600 min-h-10">{description}</span>
            </CardContent>
            <CardFooter className="pb-6">
                    <span 
                        className=" rounded-full px-3 py-1 text-sm font-semibold"
                        style={{
                            backgroundColor: `var(--color-${color.trim().toLowerCase()}-light)`,
                            color: `var(--color-${color.trim().toLowerCase()}-dark)`
                        }}
                    >
                        {name}
                    </span>
                    <span className="flex-1 text-right text-sm text-gray-600">{items} {items < 2 ? "item" : "itens"}</span>
            </CardFooter>
        </Card>
    )
}