"use client"

import { useEffect, useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { CalendarIcon, PlusCircle } from "lucide-react"
import { format } from "date-fns"
import { ptBR } from "date-fns/locale"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger, SheetFooter, SheetClose } from "@/components/ui/sheet"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { useToast } from "@/hooks/use-toast"
import { customers, barbers, services, Customer, addAppointment } from "@/lib/data"
import { cn } from "@/lib/utils"
import { Input } from "./ui/input"
import { Badge } from "./ui/badge"

const appointmentSchema = z.object({
  customerId: z.string().min(1, "Por favor, selecione um cliente."),
  barberId: z.string().min(1, "Por favor, selecione um barbeiro."),
  serviceId: z.string().min(1, "Por favor, selecione um serviço."),
  date: z.date({ required_error: "A data é obrigatória." }),
  time: z.string().min(1, "Por favor, selecione um horário."),
  duration: z.coerce.number().min(10, "A duração deve ser de pelo menos 10 minutos."),
})

export type AppointmentFormValues = z.infer<typeof appointmentSchema>

const timeSlots = Array.from({ length: (20 - 9) * 6 - 3 }, (_, i) => {
    const hour = Math.floor(i / 6) + 9;
    const minute = (i % 6) * 10;
    if (hour >= 20 || (hour === 19 && minute > 30)) return null;
    return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
}).filter(Boolean) as string[];

type NewAppointmentSheetProps = {
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    children?: React.ReactNode;
    defaultValues?: Partial<AppointmentFormValues> | null;
    onSuccess?: (data: AppointmentFormValues) => void;
}


export function NewAppointmentSheet({ open, onOpenChange, children, defaultValues, onSuccess }: NewAppointmentSheetProps) {
    const { toast } = useToast()
    const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

    const form = useForm<AppointmentFormValues>({
        resolver: zodResolver(appointmentSchema),
        defaultValues: {
            customerId: "",
            barberId: "",
            serviceId: "",
            time: "",
            duration: 30,
            ...defaultValues,
        },
    })
    
    const selectedServiceId = form.watch("serviceId");
    const selectedCustomerId = form.watch("customerId");

    useEffect(() => {
        if (selectedServiceId) {
            const service = services.find(s => s.id === selectedServiceId);
            if (service) {
                form.setValue("duration", service.duration);
            }
        }
    }, [selectedServiceId, form]);

    useEffect(() => {
        if(selectedCustomerId) {
            const customer = customers.find(c => c.id === selectedCustomerId);
            setSelectedCustomer(customer || null);
        } else {
            setSelectedCustomer(null);
        }
    }, [selectedCustomerId]);

    useEffect(() => {
        if (defaultValues) {
            const service = defaultValues.serviceId ? services.find(s => s.id === defaultValues.serviceId) : undefined;
            const customer = defaultValues.customerId ? customers.find(c => c.id === defaultValues.customerId) : undefined;
            form.reset({
                customerId: "",
                serviceId: "",
                barberId: "",
                ...defaultValues,
                duration: service?.duration || defaultValues.duration || 30,
            });
            setSelectedCustomer(customer || null);
        }
    }, [defaultValues, form]);


    function onSubmit(data: AppointmentFormValues) {
        addAppointment({
            id: `app-${Date.now()}-${Math.random()}`,
            customerId: data.customerId,
            barberId: data.barberId,
            serviceId: data.serviceId,
            date: format(data.date, 'yyyy-MM-dd'),
            time: data.time,
            duration: data.duration,
            status: 'agendado',
        });
        toast({
            title: "Agendamento Criado",
            description: "O novo agendamento foi adicionado à agenda.",
        })
        form.reset()
        if (onOpenChange) {
            onOpenChange(false)
        }
    }

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            {children ?? (
                <SheetTrigger asChild>
                    <Button variant="outline" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Novo Agendamento
                    </Button>
                </SheetTrigger>
            )}
            <SheetContent className="sm:max-w-lg">
                <SheetHeader>
                    <SheetTitle>Criar Novo Agendamento</SheetTitle>
                    <SheetDescription>
                        Preencha os detalhes para marcar um novo agendamento.
                    </SheetDescription>
                </SheetHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-8">
                        <FormField
                            control={form.control}
                            name="customerId"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Cliente</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                            <SelectTrigger><SelectValue placeholder="Selecione um cliente" /></SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {customers.map(customer => (
                                                <SelectItem key={customer.id} value={customer.id}>{customer.name}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {selectedCustomer && selectedCustomer.plan !== 'Nenhum' && (
                                        <div className="pt-2">
                                            <Badge variant="secondary">Plano: {selectedCustomer.plan}</Badge>
                                        </div>
                                    )}
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="barberId"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Barbeiro</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                            <SelectTrigger><SelectValue placeholder="Selecione um barbeiro" /></SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {barbers.map(barber => (
                                                <SelectItem key={barber.id} value={barber.id}>{barber.name}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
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
                        <div className="grid grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name="date"
                                render={({ field }) => (
                                    <FormItem className="flex flex-col pt-2">
                                        <FormLabel>Data</FormLabel>
                                        <Popover>
                                            <PopoverTrigger asChild>
                                                <FormControl>
                                                    <Button variant={"outline"} className={cn("pl-3 text-left font-normal", !field.value && "text-muted-foreground")}>
                                                        {field.value ? (format(field.value, "PPP", { locale: ptBR })) : (<span>Escolha uma data</span>)}
                                                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                                    </Button>
                                                </FormControl>
                                            </PopoverTrigger>
                                            <PopoverContent className="w-auto p-0" align="start">
                                                <Calendar locale={ptBR} mode="single" selected={field.value} onSelect={field.onChange} disabled={(date) => date < new Date(new Date().setHours(0,0,0,0))} initialFocus />
                                            </PopoverContent>
                                        </Popover>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="time"
                                render={({ field }) => (
                                    <FormItem className="pt-2">
                                        <FormLabel>Hora</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                                <SelectTrigger><SelectValue placeholder="Selecione a hora" /></SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                {timeSlots.map(time => (
                                                    <SelectItem key={time} value={time}>{time}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                        <SheetFooter className="pt-8">
                             <SheetClose asChild>
                                <Button type="button" variant="ghost">Cancelar</Button>
                            </SheetClose>
                            <Button type="submit" className="bg-accent hover:bg-accent/90 text-accent-foreground">Criar Agendamento</Button>
                        </SheetFooter>
                    </form>
                </Form>
            </SheetContent>
        </Sheet>
    )
}
