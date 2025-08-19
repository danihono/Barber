"use client"

import { useEffect, useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { PlusCircle, Check, ChevronsUpDown } from "lucide-react"
import { format } from "date-fns"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger, SheetFooter, SheetClose } from "@/components/ui/sheet"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { fetchCustomers, barbers, services, Customer, addAppointment, Appointment } from "@/lib/data"
import { Input } from "./ui/input"
import { Badge } from "./ui/badge"
import { MultiSelect, Option } from "./ui/multi-select"
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "./ui/command"
import { cn } from "@/lib/utils"

const appointmentSchema = z.object({
  customerId: z.string().min(1, "Por favor, selecione um cliente."),
  barberId: z.string().min(1, "Por favor, selecione um barbeiro."),
  serviceIds: z.array(z.string()).min(1, "Por favor, selecione pelo menos um serviço."),
  date: z.date({ required_error: "A data é obrigatória." }),
  time: z.string().min(1, "Por favor, selecione um horário."),
  duration: z.coerce.number().min(10, "A duração deve ser de pelo menos 10 minutos."),
  origin: z.enum(["app", "reception", "other"]).default("reception"),
})

export type AppointmentFormValues = z.infer<typeof appointmentSchema>

const serviceOptions: Option[] = services.map(service => ({
    value: service.id,
    label: service.name
}));

type NewAppointmentSheetProps = {
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    children?: React.ReactNode;
    defaultValues?: Partial<AppointmentFormValues> & { date: Date, time: string, barberId: string };
    onSuccess?: (data?: Appointment) => void;
}


export function NewAppointmentSheet({ open, onOpenChange, children, defaultValues, onSuccess }: NewAppointmentSheetProps) {
    const { toast } = useToast()
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
    const [popoverOpen, setPopoverOpen] = useState(false)

     useEffect(() => {
        const loadCustomers = async () => {
            if (open) {
                const fetchedCustomers = await fetchCustomers();
                setCustomers(fetchedCustomers);
            }
        };
        loadCustomers();
    }, [open]);

    const form = useForm<AppointmentFormValues>({
        resolver: zodResolver(appointmentSchema),
        defaultValues: {
            customerId: "",
            barberId: "",
            serviceIds: [],
            time: "",
            duration: 30,
            origin: "reception",
            ...defaultValues,
        },
    })
    
    const selectedServiceIds = form.watch("serviceIds");
    const selectedCustomerId = form.watch("customerId");

    useEffect(() => {
        if (selectedServiceIds && selectedServiceIds.length > 0) {
            const totalDuration = selectedServiceIds.reduce((acc, serviceId) => {
                const service = services.find(s => s.id === serviceId);
                return acc + (service?.duration || 0);
            }, 0);
            form.setValue("duration", totalDuration > 0 ? totalDuration : 30);
        } else {
            form.setValue("duration", 30);
        }
    }, [selectedServiceIds, form]);

    useEffect(() => {
        if(selectedCustomerId) {
            const customer = customers.find(c => c.id === selectedCustomerId);
            setSelectedCustomer(customer || null);
        } else {
            setSelectedCustomer(null);
        }
    }, [selectedCustomerId, customers]);

    useEffect(() => {
        if (defaultValues) {
            form.reset({
                ...defaultValues,
                serviceIds: defaultValues.serviceIds || [],
                duration: defaultValues.duration || 30,
                origin: defaultValues.origin || "reception",
            });
            if (defaultValues.customerId) {
                const customer = customers.find(c => c.id === defaultValues.customerId);
                setSelectedCustomer(customer || null);
            }
        }
    }, [defaultValues, form, customers]);


    async function onSubmit(data: AppointmentFormValues) {
        try {
            const newAppointment = await addAppointment({
                ...data,
                status: 'agendado',
            });
            toast({
                title: "Agendamento Criado",
                description: "O novo agendamento foi adicionado à agenda.",
            })
            form.reset({
                ...defaultValues,
                customerId: "",
                serviceIds: [],
            })
            if (onOpenChange) {
                onOpenChange(false)
            }
            if (onSuccess) {
                onSuccess(newAppointment);
            }
        } catch (error) {
             toast({
                variant: "destructive",
                title: "Erro ao Agendar",
                description: "Não foi possível criar o agendamento. Tente novamente.",
            });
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
                                <FormItem className="flex flex-col">
                                    <FormLabel>Cliente</FormLabel>
                                    <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
                                        <PopoverTrigger asChild>
                                            <FormControl>
                                                <Button
                                                    variant="outline"
                                                    role="combobox"
                                                    className={cn(
                                                        "w-full justify-between",
                                                        !field.value && "text-muted-foreground"
                                                    )}
                                                >
                                                    {field.value
                                                        ? customers.find(
                                                            (customer) => customer.id === field.value
                                                        )?.name
                                                        : "Selecione um cliente"}
                                                    <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                                </Button>
                                            </FormControl>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-[--radix-popover-trigger-width] p-0" align="start" onMouseDown={(e) => e.preventDefault()}>
                                            <Command>
                                                <CommandInput placeholder="Pesquisar cliente..."/>
                                                <CommandEmpty>Nenhum cliente encontrado.</CommandEmpty>
                                                <CommandList>
                                                    <CommandGroup>
                                                        {customers.map((customer) => (
                                                            <CommandItem
                                                                value={customer.name}
                                                                key={customer.id}
                                                                onSelect={() => {
                                                                    form.setValue("customerId", customer.id)
                                                                    setPopoverOpen(false)
                                                                }}
                                                            >
                                                                <Check
                                                                    className={cn(
                                                                        "mr-2 h-4 w-4",
                                                                        customer.id === field.value
                                                                            ? "opacity-100"
                                                                            : "opacity-0"
                                                                    )}
                                                                />
                                                                {customer.name}
                                                            </CommandItem>
                                                        ))}
                                                    </CommandGroup>
                                                </CommandList>
                                            </Command>
                                        </PopoverContent>
                                    </Popover>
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
                                        <Input type="date" {...field} value={field.value ? format(field.value, 'yyyy-MM-dd') : ''} onChange={(e) => field.onChange(e.target.valueAsDate)} />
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
                                                {Array.from({ length: (20 - 9) * 4 }, (_, i) => {
                                                    const hour = Math.floor(i / 4) + 9;
                                                    const minute = (i % 4) * 15;
                                                    if (hour >= 20) return null;
                                                    return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
                                                }).filter(Boolean).map(time => (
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
