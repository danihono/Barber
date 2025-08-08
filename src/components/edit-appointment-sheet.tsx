"use client"

import { useEffect } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { DollarSign, Trash2, UserX, MessageCircle } from "lucide-react"
import { format, parseISO } from "date-fns"
import { ptBR } from "date-fns/locale"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetFooter, SheetClose } from "@/components/ui/sheet"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { customers, barbers, services, Appointment } from "@/lib/data"
import { Input } from "./ui/input"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger, } from "@/components/ui/alert-dialog"
import { MultiSelect, Option } from "./ui/multi-select"

const editAppointmentSchema = z.object({
  id: z.string(),
  customerId: z.string().min(1, "Por favor, selecione um cliente."),
  barberId: z.string().min(1, "Por favor, selecione um barbeiro."),
  serviceIds: z.array(z.string()).min(1, "Por favor, selecione pelo menos um serviço."),
  date: z.any({ required_error: "A data é obrigatória." }),
  time: z.string().min(1, "Por favor, selecione um horário."),
  duration: z.coerce.number().min(10, "A duração deve ser de pelo menos 10 minutos."),
  status: z.enum(["agendado", "concluido", "cancelado", "nao_compareceu", "bloqueado"]),
  amountPaid: z.coerce.number().optional(),
  paymentMethod: z.enum(["dinheiro", "cartao_credito", "cartao_debito", "pix", "pendente", "outros_plano"]).optional(),
})

export type EditAppointmentFormValues = z.infer<typeof editAppointmentSchema>

const serviceOptions: Option[] = services.map(service => ({
    value: service.id,
    label: service.name
}));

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

    const selectedServiceIds = form.watch("serviceIds");

    useEffect(() => {
        if (selectedServiceIds) {
            const totalDuration = selectedServiceIds.reduce((acc, serviceId) => {
                const service = services.find(s => s.id === serviceId);
                return acc + (service?.duration || 0);
            }, 0);
            const totalPrice = selectedServiceIds.reduce((acc, serviceId) => {
                const service = services.find(s => s.id === serviceId);
                return acc + (service?.price || 0);
            }, 0);
            form.setValue("duration", totalDuration);
            form.setValue("amountPaid", totalPrice);
        }
    }, [selectedServiceIds, form]);

    useEffect(() => {
        if (appointment) {
            form.reset({
                ...appointment,
                date: parseISO(appointment.date),
                amountPaid: appointment.amountPaid ?? 0,
                paymentMethod: appointment.paymentMethod ?? "pendente",
            });
        }
    }, [appointment, form]);


    if (!appointment) return null;
    
    const customer = customers.find(c => c.id === appointment.customerId);
    const barber = barbers.find(b => b.id === appointment.barberId);

    const handleUpdate = (data: EditAppointmentFormValues) => {
        const submissionData = { ...data, date: format(data.date, 'yyyy-MM-dd') };
        onUpdate?.(submissionData as any);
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
        if (!customer || !appointment) return;

        const serviceNames = appointment.serviceIds.map(id => services.find(s => s.id === id)?.name).filter(Boolean).join(', ');
        const phoneNumber = customer.phone.replace(/\D/g, '');
        const customerName = customer.name.split(' ')[0];
        const appointmentDate = format(form.getValues('date'), "dd/MM/yyyy", { locale: ptBR });
        const appointmentTime = form.getValues('time');
        const barberName = barber?.name;

        const message = encodeURIComponent(
            `Olá, ${customerName}! Gostaríamos de confirmar seu agendamento para o(s) serviço(s) de *${serviceNames}* com *${barberName}* no dia *${appointmentDate}* às *${appointmentTime}h*. Por favor, responda com "SIM" para confirmar. Obrigado!`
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
                            name="serviceIds"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Serviços</FormLabel>
                                    <MultiSelect
                                        options={serviceOptions}
                                        selected={field.value}
                                        onChange={field.onChange}
                                        placeholder="Selecione os serviços"
                                    />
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
                                                <Input type="number" placeholder="0.00" className="pl-8" {...field} value={field.value || ''}/>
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
                                        <Select onValueChange={field.onChange} value={field.value}>
                                            <FormControl>
                                                <SelectTrigger><SelectValue placeholder="Selecione..." /></SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                <SelectItem value="dinheiro">Dinheiro</SelectItem>
                                                <SelectItem value="cartao_credito">Cartão de Crédito</SelectItem>
                                                <SelectItem value="cartao_debito">Cartão de Débito</SelectItem>
                                                <SelectItem value="pix">PIX</SelectItem>
                                                <SelectItem value="pendente">Pendente</SelectItem>
                                                <SelectItem value="outros_plano">Outros (plano)</SelectItem>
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
                                <Button type="button" variant="secondary" onClick={form.handleSubmit(onNoShow)}>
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
