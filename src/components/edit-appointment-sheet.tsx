"use client"

import { useEffect } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { CalendarIcon, DollarSign, Trash2, UserX, MessageCircle } from "lucide-react"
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
  status: z.enum(["agendado", "concluido", "cancelado", "nao_compareceu"]),
  amountPaid: z.coerce.number().optional(),
  paymentMethod: z.enum(["dinheiro", "cartao_credito", "cartao_debito", "pix", "pendente"]).optional(),
})

export type EditAppointmentFormValues = z.infer<typeof editAppointmentSchema>

const timeSlots = Array.from({ length: (20 - 9) * 6 - 3 }, (_, i) => {
    const hour = Math.floor(i / 6) + 9;
    const minute = (i % 6) * 10;
    if (hour >= 20 || (hour === 19 && minute > 30)) return null;
    return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
}).filter(Boolean) as string[];

type EditAppointmentSheetProps = {
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    appointment: Appointment | null;
    onUpdate?: (appointment: EditAppointmentFormValues) => void;
    onDelete?: (appointmentId: string) => void;
}

export function EditAppointmentSheet({ open, onOpenChange, appointment, onUpdate, onDelete: onDeleteProp }: EditAppointmentSheetProps) {
    const { toast } = useToast()

    const form = useForm<EditAppointmentFormValues>({
        resolver: zodResolver(editAppointmentSchema),
    })

    const selectedServiceId = form.watch("serviceId");

    useEffect(() => {
        const service = services.find(s => s.id === selectedServiceId);
        if (service) {
            const currentValues = form.getValues();
            // Only update if the service is different from what might have been manually set
            // for the same serviceId before. This check is simplistic.
            // A more robust way might involve tracking the original service of the appointment.
            if (currentValues.serviceId === selectedServiceId) {
                 form.setValue("duration", service.duration);
                 form.setValue("amountPaid", service.price);
            }
        }
    }, [selectedServiceId, form]);

    useEffect(() => {
        if (appointment) {
            const service = services.find(s => s.id === appointment.serviceId);
            form.reset({
                ...appointment,
                date: new Date(appointment.date + 'T00:00:00'), // Ensure date is parsed correctly in local timezone
                amountPaid: appointment.amountPaid ?? service?.price ?? 0,
                duration: appointment.duration ?? service?.duration ?? 30,
            });
        }
    }, [appointment, form]);


    if (!appointment) return null;
    
    const customer = customers.find(c => c.id === appointment.customerId);
    const service = services.find(s => s.id === form.getValues('serviceId'));
    const barber = barbers.find(b => b.id === appointment.barberId);

    const handleUpdate = (data: EditAppointmentFormValues) => {
        onUpdate?.(data);
        if (onOpenChange) onOpenChange(false);
    }
    
    function onFinalize(data: EditAppointmentFormValues) {
        handleUpdate({ ...data, status: 'concluido' });
        toast({
            title: "Agendamento Finalizado",
            description: "O agendamento foi marcado como concluído e o pagamento foi registrado.",
        })
    }
    
    function onSave(data: EditAppointmentFormValues) {
        handleUpdate(data);
        toast({
            title: "Agendamento Atualizado",
            description: "As informações do agendamento foram salvas.",
        })
    }
    
    function onDelete() {
        if (!appointment) return;
        onDeleteProp?.(appointment.id);
        toast({
            variant: "destructive",
            title: "Agendamento Excluído",
            description: "O agendamento foi removido da agenda.",
        })
        if (onOpenChange) onOpenChange(false);
    }

    function onNoShow() {
        const values = form.getValues();
        handleUpdate({ ...values, status: 'nao_compareceu' });
        toast({
            variant: "destructive",
            title: "Cliente Não Compareceu",
            description: "O agendamento foi marcado como 'não compareceu'.",
        })
    }

    function onSendWhatsAppConfirmation() {
        if (!customer || !service || !appointment) return;

        const phoneNumber = customer.phone.replace(/\D/g, '');
        const customerName = customer.name.split(' ')[0];
        const serviceName = service.name;
        const appointmentDate = format(form.getValues('date'), "dd/MM/yyyy", { locale: ptBR });
        const appointmentTime = form.getValues('time');
        const barberName = barber?.name;

        const message = encodeURIComponent(
            `Olá, ${customerName}! Gostaríamos de confirmar seu agendamento para o serviço de *${serviceName}* com *${barberName}* no dia *${appointmentDate}* às *${appointmentTime}h*. Por favor, responda com "SIM" para confirmar. Obrigado!`
        );
        
        const whatsappUrl = `https://wa.me/55${phoneNumber}?text=${message}`;

        window.open(whatsappUrl, '_blank');

        toast({
            title: "Confirmação Enviada",
            description: `A mensagem de confirmação foi aberta no WhatsApp para ${customer.name}.`,
        });
    }


    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent className="sm:max-w-lg">
                <SheetHeader>
                    <SheetTitle>Editar Agendamento</SheetTitle>
                    <SheetDescription>
                       Cliente: <span className="font-semibold">{customer?.name}</span>
                       {customer?.plan !== 'Nenhum' && <span className="font-semibold text-primary"> | Plano: {customer?.plan}</span>}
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
                                                <SelectItem value="nao_compareceu">Não Compareceu</SelectItem>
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
                                                <SelectItem value="pendente">Pendente</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                        
                        <Button type="button" variant="outline" className="w-full" onClick={onSendWhatsAppConfirmation}>
                            <MessageCircle className="mr-2 h-4 w-4" />
                            Confirmar Presença (WhatsApp)
                        </Button>

                        <SheetFooter className="pt-8 flex-col sm:flex-col sm:space-x-0 gap-2">
                            <div className="flex flex-col sm:flex-row sm:justify-end gap-2">
                                <Button type="button" variant="outline" onClick={form.handleSubmit(onSave)}>Salvar</Button>
                                <Button type="button" onClick={form.handleSubmit(onFinalize)} className="bg-green-600 hover:bg-green-700 text-white">Finalizar Atendimento</Button>
                            </div>
                            <div className="flex flex-col sm:flex-row sm:justify-start gap-2 pt-4">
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
                                <Button type="button" variant="secondary" onClick={onNoShow}>
                                    <UserX className="mr-2 h-4 w-4" />
                                    Cliente Faltou
                                </Button>
                                <SheetClose asChild>
                                    <Button type="button" variant="ghost" className="sm:ml-auto">Cancelar</Button>
                                </SheetClose>
                            </div>
                        </SheetFooter>
                    </form>
                </Form>
            </SheetContent>
        </Sheet>
    )
}
