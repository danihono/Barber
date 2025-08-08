"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { NewCustomerForm } from "./new-customer-form"
import type { Customer } from "@/lib/data"

type EditCustomerDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  customer: Customer | null
  onSuccess: () => void;
}

export function EditCustomerDialog({
  open,
  onOpenChange,
  customer,
  onSuccess
}: EditCustomerDialogProps) {
  if (!customer) return null

  const handleSuccess = () => {
    onSuccess();
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>Editar Cliente</DialogTitle>
          <DialogDescription>
            Altere as informações do cliente abaixo.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
            <NewCustomerForm customer={customer} onSuccess={handleSuccess} />
        </div>
      </DialogContent>
    </Dialog>
  )
}
