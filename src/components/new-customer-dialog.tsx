"use client"

import { useState } from "react"
import { UserPlus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { NewCustomerForm } from "./new-customer-form"

type NewCustomerDialogProps = {
  onSuccess: () => void;
}

export function NewCustomerDialog({ onSuccess }: NewCustomerDialogProps) {
    const [open, setOpen] = useState(false)

    const handleSuccess = () => {
        onSuccess();
        setOpen(false);
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                 <Button variant="outline" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                    <UserPlus className="mr-2 h-4 w-4" />
                    Novo Cliente
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-4xl">
                <DialogHeader>
                    <DialogTitle>Adicionar Novo Cliente</DialogTitle>
                    <DialogDescription>
                        Insira os detalhes do novo cliente.
                    </DialogDescription>
                </DialogHeader>
                <NewCustomerForm onSuccess={handleSuccess} />
            </DialogContent>
        </Dialog>
    )
}
