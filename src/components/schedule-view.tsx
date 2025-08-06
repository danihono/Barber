"use client"
import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { appointments as initialAppointments, barbers, customers, services, Appointment, Customer, addAppointment } from "@/lib/data";
import { NewAppointmentSheet, AppointmentFormValues } from "./new-appointment-sheet";
import { EditAppointmentSheet, EditAppointmentFormValues } from "./edit-appointment-sheet";
import { BlockTimeSheet, BlockTimeFormValues } from "./block-time-sheet"; // Import BlockTimeSheet
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarIcon, CheckCircle2, UserX, Lock } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format, parseISO } from "date-fns";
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
    { name: 'Agendado', color: 'bg-sky-400' },
    { name: 'Concluído', color: 'bg-gray-400' },
    { name: 'Bloqueado', color: 'bg-destructive' },
];

const SLOT_DURATION_MIN = 10;
const SLOT_HEIGHT_PX = 16; // Adjusted from 20 to 16 for a more compact view

type ScheduleViewProps = {
    viewMode?: 'admin' | 'barber';
    barberId?: string | null;
}

export function ScheduleView({ viewMode = 'admin', barberId = null }: ScheduleViewProps) {
    const [appointments, setAppointments] = React.useState<Appointment[]>(initialAppointments);
    const [selectedDate, setSelectedDate] = React.useState<Date | undefined>(undefined);
    const [isNewSheetOpen, setIsNewSheetOpen] = React.useState(false);
    const [isEditSheetOpen, setIsEditSheetOpen] = React.useState(false);
    const [isBlockSheetOpen, setIsBlockSheetOpen] = React.useState(false);
    const [newAppointmentSlot, setNewAppointmentSlot] = React.useState<Partial<AppointmentFormValues> | null>(null);
    const [blockTimeSlot, setBlockTimeSlot] = React.useState<Partial<BlockTimeFormValues> | null>(null);
    const [selectedAppointment, setSelectedAppointment] = React.useState<Appointment | null>(null);
    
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

    const handleSlotClick = (time: string, clickedBarberId: string) => {
        if (!selectedDate) return;

        if (viewMode === 'barber') {
             setBlockTimeSlot({
                date: selectedDate,
                time: time,
                barberId: clickedBarberId,
             });
             setIsBlockSheetOpen(true);
        } else {
            setNewAppointmentSlot({
                date: selectedDate,
                time,
                barberId: clickedBarberId,
            });
            setIsNewSheetOpen(true);
        }
    };

    const handleAppointmentClick = (appointment: Appointment) => {
        setSelectedAppointment(appointment);
        setIsEditSheetOpen(true);
    }
    
    const handleAddAppointment = (data: AppointmentFormValues | BlockTimeFormValues) => {
        const isBlock = 'status' in data && data.status === 'bloqueado';
    
        const newAppointment: Appointment = {
            id: `app-${Date.now()}-${Math.random()}`,
            date: format(data.date, 'yyyy-MM-dd'),
            time: data.time,
            barberId: data.barberId,
            duration: data.duration,
            status: isBlock ? 'bloqueado' : 'agendado',
            customerId: isBlock ? 'blocked' : data.customerId,
            serviceId: isBlock ? 'blocked' : data.serviceId,
        };
        
        addAppointment(newAppointment);
        setAppointments(prev => [...prev, newAppointment]);
        setIsNewSheetOpen(false);
        setIsBlockSheetOpen(false);
    }
    
    const handleUpdateAppointment = (updatedData: EditAppointmentFormValues) => {
        const formattedDate = format(updatedData.date, 'yyyy-MM-dd');
        setAppointments(prev => 
            prev.map(app => 
                app.id === updatedData.id 
                ? { 
                    ...app, 
                    ...updatedData,
                    date: formattedDate,
                  } 
                : app
            )
        );
        setIsEditSheetOpen(false);
    }
    
    const handleDeleteAppointment = (appointmentId: string) => {
        setAppointments(prev => prev.filter(app => app.id !== appointmentId));
    }

    const getAppointmentClasses = (appointment: Appointment | undefined, customer: Customer | null | undefined) => {
        if (!appointment) return 'bg-transparent';
        
        const baseClasses = 'absolute p-2 rounded-md shadow-sm transition-all z-10 overflow-hidden text-xs text-white cursor-pointer h-full';
        
        if (appointment.status === 'bloqueado') {
             return cn(baseClasses, "bg-destructive border-destructive/80");
        }
        
        if (appointment.status === 'concluido') {
            return cn(baseClasses, "bg-gray-400 border-gray-500 opacity-80");
        }
        
        if (customer && customer.plan && customer.plan !== 'Nenhum' && planColors[customer.plan]) {
            return cn(baseClasses, planColors[customer.plan]);
        }

        switch (appointment.status) {
            case 'agendado': return cn(baseClasses, "bg-sky-400 border-sky-500");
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

    const calculateAppointmentStyle = (appointment: Appointment) => {
        const [hour, minute] = appointment.time.split(':').map(Number);
        const startMinutes = (hour - 9) * 60 + minute;
        const topPosition = (startMinutes / SLOT_DURATION_MIN) * SLOT_HEIGHT_PX;
        const height = (appointment.duration / SLOT_DURATION_MIN) * SLOT_HEIGHT_PX;

        return {
            top: `${topPosition}px`,
            height: `${height}px`,
        };
    };

    const displayBarbers = viewMode === 'barber' && barberId ? barbers.filter(b => b.id === barberId) : barbers;
    const timeGridHeight = SLOT_HEIGHT_PX * 6; // 1 hour = 6 * 10min slots

    return (
        <>
            <Card className="h-full flex flex-col">
                <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center sm:justify-between gap-4">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                         {viewMode === 'admin' && <CardTitle className="font-headline">Agenda do Dia</CardTitle>}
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
                        {viewMode === 'admin' && (
                             <NewAppointmentSheet 
                                open={isNewSheetOpen} 
                                onOpenChange={setIsNewSheetOpen} 
                                defaultValues={newAppointmentSlot}
                                onSuccess={handleAddAppointment}
                            />
                        )}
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
                <CardContent className="flex-1 p-2 sm:p-6 min-h-0">
                   <ScrollArea className="h-full w-full">
                        <div className={`relative grid grid-cols-[auto_repeat(${displayBarbers.length},1fr)] max-w-4xl mx-auto p-4`}>
                             <div className="col-start-1 row-start-1 sticky top-0 bg-background z-20">
                                <div className="h-12 flex items-end justify-center">
                                    <span className="text-sm font-medium text-muted-foreground px-2">Hora</span>
                                </div>
                            </div>
                            {displayBarbers.map((barber, index) => (
                                <div key={barber.id} className={`col-start-${index + 2} row-start-1 sticky top-0 bg-background z-20`}>
                                     <div className="h-12 flex items-end justify-center border-l">
                                        <span className="p-2 text-sm font-medium text-center">{barber.name}</span>
                                    </div>
                                </div>
                            ))}

                            <div className="col-start-1 row-start-2 -mt-3">
                                {timeSlots.map(time => {
                                    if (!time) return null;
                                    const isFullHour = time.endsWith('00');
                                    const isHalfHour = time.endsWith('30');
                                    if (isFullHour || isHalfHour) {
                                        return (
                                            <div key={time} className="relative flex justify-center items-center" style={{ height: `${timeGridHeight / 2}px`}}>
                                                <span className="text-sm font-medium text-muted-foreground pr-2">{time}</span>
                                                <div className="flex-grow border-t"></div>
                                            </div>
                                        )
                                    }
                                    return <div key={time} style={{height: `${timeGridHeight / 2}px`}}></div>
                                })}
                            </div>

                            {displayBarbers.map((barber, index) => (
                                <div key={barber.id} className={`col-start-${index + 2} row-start-2 relative border-l`}>
                                    {timeSlots.map((time) => (
                                        <div 
                                            key={time} 
                                            className="border-t cursor-pointer hover:bg-muted/50"
                                            style={{ height: `${SLOT_HEIGHT_PX}px`}}
                                            onClick={() => handleSlotClick(time, barber.id)}
                                        />
                                    ))}
                                    {getAppointmentsForBarberAndDate(barber.id, selectedDate).map(app => {
                                        const customer = customers.find(c => c.id === app.customerId);
                                        const service = services.find(s => s.id === app.serviceId);
                                        return (
                                            <div 
                                                key={app.id} 
                                                className={cn("w-[calc(100%_+_1px)] -ml-px", getAppointmentClasses(app, customer))}
                                                style={calculateAppointmentStyle(app)}
                                                onClick={() => handleAppointmentClick(app)}
                                            >
                                                {app.status === 'bloqueado' ? (
                                                    <div className="font-semibold leading-tight flex items-center gap-1"><Lock className="w-3 h-3"/> Bloqueado</div>
                                                ) : (
                                                    <>
                                                        <div className="font-semibold leading-tight">{customer?.name}</div>
                                                        <div className="opacity-80 leading-tight">{service?.name}</div>
                                                        {customer?.plan && customer.plan !== "Nenhum" && (
                                                            <div className="font-bold opacity-85 mt-1 leading-tight">{customer.plan}</div>
                                                        )}
                                                        {app.status === 'concluido' && (
                                                            <div className="flex items-center mt-1">
                                                                <CheckCircle2 className="w-3 h-3 mr-1" />
                                                                <span>Concluído</span>
                                                            </div>
                                                        )}
                                                        {app.status === 'nao_compareceu' && (
                                                            <div className="flex items-center mt-1">
                                                                <UserX className="w-3 h-3 mr-1" />
                                                                <span>Faltou</span>
                                                            </div>
                                                        )}
                                                    </>
                                                )}

                                            </div>
                                        )
                                    })}
                                </div>
                            ))}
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

             <BlockTimeSheet
                open={isBlockSheetOpen}
                onOpenChange={(open) => {
                    if (!open) {
                        setBlockTimeSlot(null);
                    }
                    setIsBlockSheetOpen(open);
                }}
                defaultValues={blockTimeSlot}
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
