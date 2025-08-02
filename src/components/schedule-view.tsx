"use client"
import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { appointments as initialAppointments, barbers, customers, services, Appointment, Customer } from "@/lib/data";
import { NewAppointmentSheet, AppointmentFormValues } from "./new-appointment-sheet";
import { EditAppointmentSheet } from "./edit-appointment-sheet";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarIcon, CheckCircle2, UserX } from "lucide-react";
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

    const handleSlotClick = (time: string, barberId: string, cell: HTMLTableCellElement | null) => {
        if (!selectedDate || !cell) return;

        const appointmentsOnSlot = getAppointmentsForBarberAndDate(barberId, selectedDate).filter(app => {
            const [appHour, appMinute] = app.time.split(':').map(Number);
            const [slotHour, slotMinute] = time.split(':').map(Number);
            const appStart = appHour * 60 + appMinute;
            const appEnd = appStart + app.duration;
            const slotStart = slotHour * 60 + slotMinute;
            return slotStart >= appStart && slotStart < appEnd;
        });

        if (appointmentsOnSlot.length > 0) {
            handleAppointmentClick(appointmentsOnSlot[0]);
            return;
        }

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
        if (!appointment) return 'bg-transparent';
        
        const baseClasses = 'p-1 rounded-md shadow-sm transition-all z-10 overflow-hidden text-xs text-white'
        
        if (customer && customer.plan && customer.plan !== 'Nenhum' && planColors[customer.plan]) {
            return cn(baseClasses, planColors[customer.plan]);
        }

        switch (appointment.status) {
            case 'agendado': return cn(baseClasses, "bg-sky-400 border-sky-500");
            case 'concluido': return cn(baseClasses, "bg-green-500 border-green-600");
            case 'cancelado': return cn(baseClasses, "bg-red-400 border-red-500");
            case 'nao_compareceu': return cn(baseClasses, "bg-yellow-400 border-yellow-500");
            default: return cn(baseClasses, 'bg-gray-200');
        }
    };
    
    const getAppointmentsForBarberAndDate = (barberId: string, date: Date | undefined) => {
        if (!date) return [];
        const dateString = format(date, 'yyyy-MM-dd');
        return appointments.filter(app => app.barberId === barberId && app.date === dateString);
    }

    const renderTimeSlots = () => {
        const renderedSlots: JSX.Element[] = [];
        const processedAppointments = new Set<string>();

        for (const time of timeSlots) {
            if (!time) continue;
            const isHalfHour = time.endsWith('00') || time.endsWith('30');
            renderedSlots.push(
                <TableRow key={time}>
                    <TableCell className={cn("font-medium text-muted-foreground text-center", isHalfHour ? "text-sm" : "text-xs opacity-70")}>{time}</TableCell>
                    {barbers.map(barber => {
                        const barberAppointments = getAppointmentsForBarberAndDate(barber.id, selectedDate);
                        const appointmentOnSlot = barberAppointments.find(app => app.time === time);

                        if (appointmentOnSlot && !processedAppointments.has(appointmentOnSlot.id)) {
                            processedAppointments.add(appointmentOnSlot.id);
                            const customer = customers.find(c => c.id === appointmentOnSlot.customerId);
                            const service = services.find(s => s.id === appointmentOnSlot.serviceId);
                            const rowSpan = Math.ceil(appointmentOnSlot.duration / SLOT_DURATION_MIN);

                            return (
                                <TableCell 
                                    key={barber.id} 
                                    className="p-0 align-top border" 
                                    rowSpan={rowSpan}
                                    onClick={() => handleAppointmentClick(appointmentOnSlot)}
                                >
                                    <div className={cn("h-full w-full cursor-pointer", getAppointmentClasses(appointmentOnSlot, customer))}>
                                        <div className="font-semibold leading-tight">{customer?.name}</div>
                                        <div className="opacity-80 leading-tight">{service?.name}</div>
                                         {customer?.plan && customer.plan !== "Nenhum" && (
                                            <div className="font-bold opacity-85 mt-1 leading-tight">{customer.plan}</div>
                                        )}
                                        {appointmentOnSlot.status === 'concluido' && (
                                            <div className="flex items-center mt-1">
                                                <CheckCircle2 className="w-3 h-3 mr-1" />
                                                <span>Concluído</span>
                                            </div>
                                        )}
                                        {appointmentOnSlot.status === 'nao_compareceu' && (
                                            <div className="flex items-center mt-1">
                                                <UserX className="w-3 h-3 mr-1" />
                                                <span>Faltou</span>
                                            </div>
                                        )}
                                    </div>
                                </TableCell>
                            );
                        }

                        // Check if current slot is within another appointment
                        const isSlotCovered = barberAppointments.some(app => {
                            const [startHour, startMinute] = app.time.split(':').map(Number);
                            const [currentHour, currentMinute] = time.split(':').map(Number);
                            const appStartTime = startHour * 60 + startMinute;
                            const appEndTime = appStartTime + app.duration;
                            const currentTime = currentHour * 60 + currentMinute;
                            return currentTime > appStartTime && currentTime < appEndTime;
                        });

                        if (isSlotCovered) {
                            return null; // Don't render a cell, it's covered by rowSpan
                        }

                        return (
                             <TableCell 
                                key={barber.id}
                                className="p-0 border hover:bg-muted/50"
                                onClick={(e) => handleSlotClick(time, barber.id, e.currentTarget)}
                            >
                                <div className="h-4 w-full cursor-pointer"></div>
                             </TableCell>
                        );
                    })}
                </TableRow>
            );
        }
        return renderedSlots;
    };


    return (
        <>
            <Card className="h-full flex flex-col">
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
                     <div className="flex flex-col items-end gap-2">
                        <NewAppointmentSheet 
                            open={isNewSheetOpen} 
                            onOpenChange={setIsNewSheetOpen} 
                            defaultValues={newAppointmentSlot}
                            onSuccess={handleAddAppointment}
                        />
                        <div className="flex flex-wrap items-center justify-end gap-x-4 gap-y-1 text-xs mt-2">
                            {planLegend.map(item => (
                                <div key={item.name} className="flex items-center gap-2">
                                    <div className={cn("h-3 w-3 rounded-full", item.color)} />
                                    <span>{item.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="flex-1 p-0 sm:p-6 min-h-[400px]">
                   <ScrollArea className="h-full w-full max-w-4xl mx-auto" ref={scheduleContainerRef}>
                        <Table className="min-w-full table-fixed border-collapse">
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-24 text-center">Hora</TableHead>
                                    {barbers.map(barber => (
                                        <TableHead key={barber.id} className="text-center">
                                            {barber.name}
                                        </TableHead>
                                    ))}
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {renderTimeSlots()}
                            </TableBody>
                        </Table>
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
