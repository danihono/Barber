"use client"

import { useEffect } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { CalendarIcon, DollarSign, Trash2 } from "lucide-react"
import { format } from "date-fns"
import { ptBR } from "date-fns/locale"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetFooter, SheetClose } from "@/components/ui/sheet"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { useToast } from "@/hooks/use-toast"
import { customers, barbers, services, Appointment } from "@/lib/data"
import { cn } from "@/lib/utils"
import { Input } from "./ui/input"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger, } from "@/components/ui/alert-dialog"

const editAppointmentSchema = z.object({
  id: z.string(),
  customerId: z.string().min(1, "Por favor, selecione um cliente."),
  barberId: z.string().min(1, "Por favor, selecione um barbeiro."),
  serviceId: z.string().min(1, "Por favor, selecione um serviço."),
  date: z.date({ required_error: "A data é obrigatória." }),
  time: z.string().min(1, "Por favor, selecione um horário."),
  duration: z.coerce.number().min(10, "A duração deve ser de pelo menos 10 minutos."),
  status: z.enum(["agendado", "concluido", "cancelado"]),
  amountPaid: z.coerce.number().optional(),
  paymentMethod: z.enum(["dinheiro", "cartao_credito", "cartao_debito", "pix"]).optional(),
})

export type EditAppointmentFormValues = z.infer<typeof editAppointmentSchema>

const timeSlots = Array.from({ length: (21 - 9) * 6 }, (_, i) => {
    const hour = Math.floor(i / 6) + 9;
    const minute = (i % 6) * 10;
    return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
});

type EditAppointmentSheetProps = {
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    appointment: Appointment | null;
}

export function EditAppointmentSheet({ open, onOpenChange, appointment }: EditAppointmentSheetProps) {
    const { toast } = useToast()

    const form = useForm<EditAppointmentFormValues>({
        resolver: zodResolver(editAppointmentSchema),
    })

    const selectedServiceId = form.watch("serviceId");

    useEffect(() => {
        if (selectedServiceId) {
            const service = services.find(s => s.id === selectedServiceId);
            if (service) {
                form.setValue("duration", service.duration);
                form.setValue("amountPaid", service.price);
            }
        }
    }, [selectedServiceId, form]);

    useEffect(() => {
        if (appointment) {
            form.reset({
                ...appointment,
                date: new Date(appointment.date),
                amountPaid: appointment.amountPaid ?? services.find(s => s.id === appointment.serviceId)?.price
            });
        }
    }, [appointment, form]);

    if (!appointment) return null;

    const customer = customers.find(c => c.id === appointment.customerId);
    const service = services.find(s => s.id === appointment.serviceId);

    function onCheckout(data: EditAppointmentFormValues) {
        console.log("Checkout:", data);
        toast({
            title: "Agendamento Concluído",
            description: "O agendamento foi marcado como concluído e o pagamento foi registrado.",
        })
        if (onOpenChange) onOpenChange(false);
    }
    
    function onSave(data: EditAppointmentFormValues) {
        console.log("Save:", data);
        toast({
            title: "Agendamento Atualizado",
            description: "As informações do agendamento foram salvas.",
        })
        if (onOpenChange) onOpenChange(false);
    }
    
    function onDelete() {
        console.log("Delete:", appointment?.id);
        toast({
            variant: "destructive",
            title: "Agendamento Excluído",
            description: "O agendamento foi removido da agenda.",
        })
        if (onOpenChange) onOpenChange(false);
    }

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent className="sm:max-w-lg">
                <SheetHeader>
                    <SheetTitle>Editar Agendamento</SheetTitle>
                    <SheetDescription>
                       Cliente: <span className="font-semibold">{customer?.name}</span> | 
                       Serviço: <span className="font-semibold">{service?.name}</span>
                    </SheetDescription>
                </SheetHeader>
                <Form {...form}>
                    <form className="space-y-4 py-8">
                        <div className="grid grid-cols-2 gap-4">
                             <FormField
                                control={form.control}
                                name="status"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Status</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                                <SelectTrigger><SelectValue /></SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                <SelectItem value="agendado">Agendado</SelectItem>
                                                <SelectItem value="concluido">Concluído</SelectItem>
                                                <SelectItem value="cancelado">Cancelado</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                             <FormField
                                control={form.control}
                                name="duration"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Duração (minutos)</FormLabel>
                                        <FormControl>
                                            <Input type="number" placeholder="30" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                         <FormField
                            control={form.control}
                            name="serviceId"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Serviço</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                            <SelectTrigger><SelectValue placeholder="Selecione um serviço" /></SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {services.map(service => (
                                                <SelectItem key={service.id} value={service.id}>{service.name}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        
                        <div className="grid grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name="amountPaid"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Valor Pago</FormLabel>
                                        <FormControl>
                                            <div className="relative">
                                                <DollarSign className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                                <Input type="number" placeholder="0.00" className="pl-8" {...field} />
                                            </div>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                             <FormField
                                control={form.control}
                                name="paymentMethod"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Forma de Pagamento</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                                <SelectTrigger><SelectValue placeholder="Selecione..." /></SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                <SelectItem value="dinheiro">Dinheiro</SelectItem>
                                                <SelectItem value="cartao_credito">Cartão de Crédito</SelectItem>
                                                <SelectItem value="cartao_debito">Cartão de Débito</SelectItem>
                                                <SelectItem value="pix">PIX</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <SheetFooter className="pt-8">
                             <AlertDialog>
                                <AlertDialogTrigger asChild>
                                    <Button type="button" variant="destructive" className="mr-auto">
                                        <Trash2 className="mr-2 h-4 w-4" />
                                        Excluir
                                    </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                    <AlertDialogHeader>
                                    <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        Essa ação não pode ser desfeita. Isso irá excluir permanentemente o agendamento.
                                    </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                    <AlertDialogCancel>Cancelar</AlertDialogCancel>
                                    <AlertDialogAction onClick={onDelete}>Confirmar</AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>

                             <SheetClose asChild>
                                <Button type="button" variant="ghost">Cancelar</Button>
                            </SheetClose>
                             <Button type="button" variant="outline" onClick={form.handleSubmit(onSave)}>Salvar Alterações</Button>
                            <Button type="button" onClick={form.handleSubmit(onCheckout)} className="bg-green-600 hover:bg-green-700 text-white">Concluir e Cobrar</Button>
                        </SheetFooter>
                    </form>
                </Form>
            </SheetContent>
        </Sheet>
    )
}
