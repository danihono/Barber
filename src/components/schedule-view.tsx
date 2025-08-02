"use client"
import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { appointments as initialAppointments, barbers, customers, services, Appointment, Customer } from "@/lib/data";
import { NewAppointmentSheet, AppointmentFormValues } from "./new-appointment-sheet";
import { EditAppointmentSheet } from "./edit-appointment-sheet";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarIcon, CheckCircle2, UserX, GripVertical } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format, parse, addMinutes, isBefore, setHours, setMinutes } from "date-fns";
import { ptBR } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";

const planColors: Record<string, string> = {
    'PREMIUM GOLD': 'bg-plan-premium-gold/80 border-plan-premium-gold text-plan-premium-gold-foreground',
    'MEDIO GOLD': 'bg-plan-medio-gold/80 border-plan-medio-gold text-plan-medio-gold-foreground',
    'CABELO GOLD': 'bg-plan-cabelo-gold/80 border-plan-cabelo-gold text-plan-cabelo-gold-foreground',
    'PLANO BARBA GOLD': 'bg-plan-barba-gold/80 border-plan-barba-gold text-plan-barba-gold-foreground',
};

const planLegend = [
    { name: 'Premium Gold', color: 'bg-plan-premium-gold' },
    { name: 'Medio Gold', color: 'bg-plan-medio-gold' },
    { name: 'Cabelo Gold', color: 'bg-plan-cabelo-gold' },
    { name: 'Barba Gold', color: 'bg-plan-barba-gold' },
    { name: 'Agendado', color: 'bg-sky-100' },
];

const SLOT_DURATION_MIN = 10;
const SLOT_HEIGHT_REM = 1.25; // h-5 in tailwind

export function ScheduleView() {
    const [appointments, setAppointments] = React.useState<Appointment[]>(initialAppointments);
    const [selectedDate, setSelectedDate] = React.useState<Date | undefined>(undefined);
    const [isNewSheetOpen, setIsNewSheetOpen] = React.useState(false);
    const [isEditSheetOpen, setIsEditSheetOpen] = React.useState(false);
    const [newAppointmentSlot, setNewAppointmentSlot] = React.useState<Partial<AppointmentFormValues> | null>(null);
    const [selectedAppointment, setSelectedAppointment] = React.useState<Appointment | null>(null);
    const scheduleContainerRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        if (typeof window !== 'undefined') {
            setSelectedDate(new Date());
        }
    }, []);

    const timeSlots = Array.from({ length: (20 - 9) * 6 }, (_, i) => {
        const hour = Math.floor(i / 6) + 9;
        const minute = (i % 6) * 10;
        if (hour >= 20 || (hour === 19 && minute > 30)) return null;
        return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
    }).filter(Boolean) as string[];

    const handleSlotClick = (time: string, barberId: string) => {
        if (!selectedDate) return;
        setNewAppointmentSlot({
            date: selectedDate,
            time,
            barberId,
        });
        setIsNewSheetOpen(true);
    };

    const handleAppointmentClick = (appointment: Appointment) => {
        setSelectedAppointment(appointment);
        setIsEditSheetOpen(true);
    }
    
    const handleAddAppointment = (data: AppointmentFormValues) => {
        const newAppointment: Appointment = {
            id: `app-${Date.now()}`,
            ...data,
            date: format(data.date, 'yyyy-MM-dd'),
            status: 'agendado'
        };
        setAppointments(prev => [...prev, newAppointment]);
        setIsNewSheetOpen(false);
    }
    
    const handleUpdateAppointment = (updatedAppointment: Appointment) => {
        setAppointments(prev => prev.map(app => app.id === updatedAppointment.id ? updatedAppointment : app));
    }
    
    const handleDeleteAppointment = (appointmentId: string) => {
        setAppointments(prev => prev.filter(app => app.id !== appointmentId));
    }

    const getAppointmentClasses = (appointment: Appointment | undefined, customer: Customer | null | undefined) => {
        if (!appointment) return '';
        if (customer && customer.plan && planColors[customer.plan]) {
            return planColors[customer.plan];
        }

        switch (appointment.status) {
            case 'agendado': return "bg-sky-100 border-sky-200 text-sky-900";
            case 'concluido': return "bg-green-100 border-green-200 text-green-900";
            case 'cancelado': return "bg-red-100 border-red-200 text-red-900";
            case 'nao_compareceu': return "bg-yellow-100 border-yellow-200 text-yellow-900";
            default: return '';
        }
    };

    const getAppointmentsForBarber = (date: Date, barberId: string) => {
        const dateString = format(date, 'yyyy-MM-dd');
        return appointments
            .filter(app => app.date === dateString && app.barberId === barberId)
            .sort((a, b) => a.time.localeCompare(b.time));
    };

    return (
        <>
            <Card className="shadow-lg h-full flex flex-col">
                <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center sm:justify-between gap-4">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                        <CardTitle className="font-headline">Agenda do Dia</CardTitle>
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                variant={"outline"}
                                className={cn(
                                    "w-full sm:w-[280px] justify-start text-left font-normal",
                                    !selectedDate && "text-muted-foreground"
                                )}
                                >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {selectedDate ? format(selectedDate, "PPP", { locale: ptBR }) : <span>Escolha uma data</span>}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                                <Calendar
                                    locale={ptBR}
                                    mode="single"
                                    selected={selectedDate}
                                    onSelect={(date) => setSelectedDate(date || new Date())}
                                    initialFocus
                                />
                            </PopoverContent>
                        </Popover>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
                        {planLegend.map(item => (
                            <div key={item.name} className="flex items-center gap-2">
                                <div className={cn("h-3 w-3 rounded-full", item.color)} />
                                <span>{item.name}</span>
                            </div>
                        ))}
                    </div>
                     <NewAppointmentSheet 
                        open={isNewSheetOpen} 
                        onOpenChange={setIsNewSheetOpen} 
                        defaultValues={newAppointmentSlot}
                        onSuccess={handleAddAppointment}
                     />
                </CardHeader>
                <CardContent className="flex-grow p-0 sm:p-6">
                    <ScrollArea className="h-full w-full" ref={scheduleContainerRef}>
                        <div className="relative">
                            <Table className="min-w-max table-fixed">
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-24 text-muted-foreground">Hora</TableHead>
                                        {barbers.map(barber => (
                                            <TableHead key={barber.id} className="text-center w-72">
                                                {barber.name}
                                            </TableHead>
                                        ))}
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {timeSlots.map(time => {
                                        if (!time) return null;
                                        const isHalfHour = time.endsWith('00') || time.endsWith('30');
                                        return (
                                        <TableRow key={time} className="h-5">
                                            <TableCell className={cn("font-medium text-muted-foreground align-top pt-1", isHalfHour ? "text-sm" : "text-xs opacity-70")}>{time}</TableCell>
                                            {barbers.map(barber => (
                                                <TableCell 
                                                    key={barber.id} 
                                                    className={cn("p-0 align-top border-l relative", (time.endsWith('00')) && "border-b-2 border-dashed")} 
                                                    onClick={() => handleSlotClick(time, barber.id)}
                                                >
                                                    <div className="h-full cursor-pointer hover:bg-muted/50 rounded-sm"></div>
                                                </TableCell>
                                            ))}
                                        </TableRow>
                                    )})}
                                </TableBody>
                            </Table>
                             <div className="absolute top-[3.0rem] left-0 right-0 bottom-0 pointer-events-none">
                                <div className="grid grid-cols-[6rem_1fr_1fr_1fr] h-full">
                                    <div/>
                                    {barbers.map(barber => {
                                        if (!selectedDate) return <div key={barber.id} />
                                        const barberAppointments = getAppointmentsForBarber(selectedDate, barber.id);
                                        return (
                                            <div key={barber.id} className="relative border-l">
                                                {barberAppointments.map(appointment => {
                                                    const customer = customers.find(c => c.id === appointment.customerId);
                                                    const service = services.find(s => s.id === appointment.serviceId);
                                                    const [startHour, startMinute] = appointment.time.split(':').map(Number);
                                                    const topPosition = ((startHour - 9) * 60 + startMinute) / SLOT_DURATION_MIN * SLOT_HEIGHT_REM;
                                                    const height = (appointment.duration / SLOT_DURATION_MIN) * SLOT_HEIGHT_REM;
                                                    return(
                                                        <div
                                                            key={appointment.id}
                                                            className={cn(
                                                                "absolute w-full p-2 flex flex-col rounded-lg shadow-sm transition-all z-10 overflow-hidden cursor-pointer pointer-events-auto",
                                                                getAppointmentClasses(appointment, customer)
                                                            )}
                                                            style={{
                                                                top: `${topPosition}rem`,
                                                                height: `${height}rem`,
                                                                left: '1px',
                                                                right: '1px'
                                                            }}
                                                            onClick={() => handleAppointmentClick(appointment)}
                                                        >
                                                           <p className="font-semibold text-sm leading-tight">{customer?.name}</p>
                                                           <p className="text-xs opacity-75 leading-tight">{service?.name}</p>
                                                           {customer?.plan && customer.plan !== "Nenhum" && (
                                                               <p className="text-xs font-bold opacity-85 mt-1 leading-tight">{customer.plan}</p>
                                                           )}
                                                           {appointment.status === 'concluido' && (
                                                               <div className="flex items-center text-xs mt-1">
                                                                   <CheckCircle2 className="w-3 h-3 mr-1" />
                                                                   <span>Concluído</span>
                                                               </div>
                                                           )}
                                                           {appointment.status === 'nao_compareceu' && (
                                                               <div className="flex items-center text-xs mt-1">
                                                                   <UserX className="w-3 h-3 mr-1" />
                                                                   <span>Não Compareceu</span>
                                                               </div>
                                                           )}
                                                        </div>
                                                    )
                                                })}
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        </div>
                    </ScrollArea>
                </CardContent>
            </Card>
            <NewAppointmentSheet
                open={isNewSheetOpen}
                onOpenChange={(open) => {
                    if (!open) {
                        setNewAppointmentSlot(null);
                    }
                    setIsNewSheetOpen(open);
                }}
                defaultValues={newAppointmentSlot}
                onSuccess={handleAddAppointment}
            />

            {selectedAppointment && (
                 <EditAppointmentSheet
                    open={isEditSheetOpen}
                    onOpenChange={(open) => {
                        if (!open) {
                            setSelectedAppointment(null);
                        }
                        setIsEditSheetOpen(open);
                    }}
                    appointment={selectedAppointment}
                    onUpdate={handleUpdateAppointment}
                    onDelete={handleDeleteAppointment}
                />
            )}
        </>
    );
}
