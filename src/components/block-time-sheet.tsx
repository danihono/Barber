"use client"

import { useEffect } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Lock } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetFooter, SheetClose } from "@/components/ui/sheet"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { useToast } from "@/hooks/use-toast"
import { Input } from "./ui/input"
import { Appointment } from "@/lib/data"

const blockTimeSchema = z.object({
  barberId: z.string(),
  date: z.date(),
  time: z.string(),
  duration: z.coerce.number().min(10, "A duração deve ser de pelo menos 10 minutos."),
  status: z.literal('bloqueado'),
})

export type BlockTimeFormValues = z.infer<typeof blockTimeSchema>

type BlockTimeSheetProps = {
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    defaultValues?: Partial<BlockTimeFormValues> | null;
    onSuccess?: (data: BlockTimeFormValues) => void;
}

export function BlockTimeSheet({ open, onOpenChange, defaultValues, onSuccess }: BlockTimeSheetProps) {
    const { toast } = useToast()

    const form = useForm<BlockTimeFormValues>({
        resolver: zodResolver(blockTimeSchema),
        defaultValues: {
            duration: 30,
            status: 'bloqueado',
            ...defaultValues,
        },
    })
    
    useEffect(() => {
        if (defaultValues) {
            form.reset({
                duration: 30,
                status: 'bloqueado',
                ...defaultValues
            });
        }
    }, [defaultValues, form]);


    function onSubmit(data: BlockTimeFormValues) {
        onSuccess?.(data);
        toast({
            title: "Horário Bloqueado",
            description: "O período selecionado foi bloqueado na sua agenda.",
        })
        form.reset()
        if (onOpenChange) {
            onOpenChange(false)
        }
    }

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent className="sm:max-w-md">
                <SheetHeader>
                    <SheetTitle>Bloquear Horário</SheetTitle>
                    <SheetDescription>
                        Defina por quanto tempo você deseja bloquear a agenda a partir do horário selecionado.
                    </SheetDescription>
                </SheetHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 py-8">
                         <FormField
                            control={form.control}
                            name="duration"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Duração do bloqueio (minutos)</FormLabel>
                                    <FormControl>
                                        <Input type="number" placeholder="30" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <SheetFooter className="pt-8">
                             <SheetClose asChild>
                                <Button type="button" variant="ghost">Cancelar</Button>
                            </SheetClose>
                            <Button type="submit" variant="destructive">
                               <Lock className="mr-2 h-4 w-4" /> Bloquear Horário
                            </Button>
                        </SheetFooter>
                    </form>
                </Form>
            </SheetContent>
        </Sheet>
    )
}
