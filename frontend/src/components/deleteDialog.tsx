import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "./ui/dialog";

interface DeleteDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    title: string
    loading: boolean
    onDelete: () => void
}

export function DeleteDialog({open, onOpenChange, title, loading, onDelete}: DeleteDialogProps) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle className="font-semibold">Confirmar exclusão</DialogTitle>
                </DialogHeader>
                    <span className="text-sm text-gray-600">
                    Tem certeza que deseja remover
                    <span className="font-medium"> {title}</span>? 
                    <br></br>
                    <span className="text-xs text-gray-400">Essa ação não poderá ser desfeita.</span>
                    </span>
                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)} disabled={loading}> Cancelar </Button>
                    <Button variant="destructive" onClick={onDelete} disabled={loading || !title}>Remover</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}