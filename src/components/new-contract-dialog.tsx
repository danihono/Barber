"use client"

import { useState } from "react"
import { FileSignature } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { NewContractForm } from "./new-contract-form"

type NewContractDialogProps = {
  onSuccess: () => void;
}

export function NewContractDialog({ onSuccess }: NewContractDialogProps) {
    const [open, setOpen] = useState(false)

    const handleSuccess = () => {
        onSuccess();
        setOpen(false);
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                 <Button variant="outline" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                    <FileSignature className="mr-2 h-4 w-4" />
                    Novo Contrato
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-2xl">
                <DialogHeader>
                    <DialogTitle>Cadastrar Novo Contrato/Plano</DialogTitle>
                    <DialogDescription>
                        Preencha os detalhes para registrar um novo plano para um cliente.
                    </DialogDescription>
                </DialogHeader>
                <NewContractForm onSuccess={handleSuccess} />
            </DialogContent>
        </Dialog>
    )
}
