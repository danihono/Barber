"use client"
import * as React from "react";
import { appointments as initialAppointments, barbers, customers, services, Appointment, Customer, addAppointment } from "@/lib/data";
import { NewAppointmentSheet, AppointmentFormValues } from "./new-appointment-sheet";
import { EditAppointmentSheet, EditAppointmentFormValues } from "./edit-appointment-sheet";
import { BlockTimeSheet, BlockTimeFormValues } from "./block-time-sheet";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarIcon, CheckCircle2, UserX, Lock, ChevronLeft, ChevronRight, Award } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format, addMinutes, parse, addDays, subDays } from "date-fns";
import { ptBR } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";

const planColors: Record<string, string> = {
    'PREMIUM GOLD': 'bg-plan-premium-gold/80 border-plan-premium-gold text-plan-premium-gold-foreground',
    'MEDIO GOLD': 'bg-plan-medio-gold/80 border-plan-medio-gold text-plan-medio-gold-foreground',
    'CABELO GOLD': 'bg-plan-cabelo-gold/80 border-plan-cabelo-gold text-plan-cabelo-gold-foreground',
    'PLANO BARBA GOLD': 'bg-plan-barba-gold/80 border-plan-barba-gold text-plan-barba-gold-foreground',
};

const appointmentColors = [
    'bg-chart-1/80 border-chart-1',
    'bg-chart-2/80 border-chart-2',
    'bg-chart-3/80 border-chart-3',
    'bg-chart-4/80 border-chart-4',
    'bg-chart-5/80 border-chart-5',
];


const SLOT_DURATION_MIN = 10;
const SLOT_HEIGHT_PX = 20; 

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
        const totalMinutes = i * SLOT_DURATION_MIN;
        const hour = Math.floor(totalMinutes / 60) + 9;
        const minute = totalMinutes % 60;
        if (hour >= 20) return null;
        return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
    }).filter(Boolean) as string[];
    
    const halfHourSlots = Array.from({ length: (20 - 9) * 2 }, (_, i) => {
        const hour = Math.floor(i / 2) + 9;
        const minute = (i % 2) * 30;
        if (hour >= 20) return null;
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
         addAppointment({
            id: `app-${Date.now()}-${Math.random()}`,
            ...data,
            date: format(data.date, 'yyyy-MM-dd'),
            status: 'status' in data ? data.status : 'agendado',
            customerId: 'customerId' in data ? data.customerId : 'blocked',
            serviceIds: 'serviceIds' in data ? data.serviceIds : [],
        });
        setAppointments([...initialAppointments]);
        setIsNewSheetOpen(false);
        setIsBlockSheetOpen(false);
    }
    
    const handleUpdateAppointment = (updatedData: EditAppointmentFormValues) => {
        const formattedDate = format(updatedData.date, 'yyyy-MM-dd');
        const index = initialAppointments.findIndex(app => app.id === updatedData.id);
        if (index !== -1) {
            initialAppointments[index] = { ...initialAppointments[index], ...updatedData, date: formattedDate };
        }
        setAppointments([...initialAppointments]);
        setIsEditSheetOpen(false);
    }
    
    const handleDeleteAppointment = (appointmentId: string) => {
        const index = initialAppointments.findIndex(app => app.id === appointmentId);
        if (index > -1) {
            initialAppointments.splice(index, 1);
        }
        setAppointments([...initialAppointments]);
    }

    const getAppointmentClasses = (appointment: Appointment | undefined, customer: Customer | null | undefined, index: number) => {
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

        const colorClass = appointmentColors[index % appointmentColors.length];

        switch (appointment.status) {
            case 'agendado': return cn(baseClasses, colorClass);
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
        const height = (appointment.duration / SLOT_DURATION_MIN) * SLOT_HEIGHT_PX - 2; 

        return {
            top: `${topPosition}px`,
            height: `${height}px`,
        };
    };

    const displayBarbers = viewMode === 'barber' && barberId ? barbers.filter(b => b.id === barberId) : barbers;

    const getBarberImage = (name: string) => {
        if (name === 'Everton') return "https://i.postimg.cc/RqbTZn2b/kling-20250805-Image-Reference-An-ultra-2024-0.png";
        if (name === 'Raimundo') return "https://i.postimg.cc/bdvTPRVt/kling-20250805-Image-Reference-An-ultra-r-2072-0.png";
        if (name === 'Eduardo') return "https://i.postimg.cc/F7dVdH4F/kling-20250805-Image-Reference-An-ultra-r-2070-0.png";
        return `https://placehold.co/100x100.png`;
    }

    const handleDateChange = (offset: number) => {
        if (selectedDate) {
            const newDate = offset > 0 ? addDays(selectedDate, 1) : subDays(selectedDate, 1);
            setSelectedDate(newDate);
        }
    }

    const legendItems = [
        { plan: 'PLANO BARBA GOLD', color: 'bg-plan-barba-gold' },
        { plan: 'CABELO GOLD', color: 'bg-plan-cabelo-gold' },
        { plan: 'MEDIO GOLD', color: 'bg-plan-medio-gold' },
        { plan: 'PREMIUM GOLD', color: 'bg-plan-premium-gold' },
    ];

    return (
        <>
            <Card className="h-full flex flex-col shadow-none border-0">
                <CardHeader className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 border-b">
                     <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" onClick={() => setSelectedDate(new Date())}>Hoje</Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleDateChange(-1)}><ChevronLeft className="w-4 h-4" /></Button>
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                    variant={"outline"}
                                    className={cn(
                                        "w-[200px] justify-start text-left font-normal",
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
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleDateChange(1)}><ChevronRight className="w-4 h-4" /></Button>
                    </div>

                    <div className="hidden md:flex items-center gap-4 text-xs">
                        <span className="font-semibold">Planos:</span>
                         {legendItems.map(item => (
                            <div key={item.plan} className="flex items-center gap-2">
                                <div className={cn("w-3 h-3 rounded-full", item.color)} />
                                <span>{item.plan.replace('PLANO ', '').replace(' GOLD', '')}</span>
                            </div>
                        ))}
                    </div>

                     <div className="flex items-center gap-2">
                        {viewMode === 'admin' && (
                             <NewAppointmentSheet 
                                open={isNewSheetOpen} 
                                onOpenChange={setIsNewSheetOpen} 
                                defaultValues={newAppointmentSlot}
                                onSuccess={handleAddAppointment}
                            />
                        )}
                    </div>
                </CardHeader>
                <CardContent className="flex-1 p-0 min-h-0">
                   <ScrollArea className="h-full w-full">
                        <div className={`relative grid grid-cols-[auto_repeat(${displayBarbers.length},1fr)]`}>
                             <div className="col-start-1 row-start-1 sticky top-0 bg-background z-20 pr-4">
                                <div className="h-28 flex items-end justify-center pb-2">&nbsp;</div>
                            </div>
                            {displayBarbers.map((barber, index) => (
                                <div key={barber.id} className={`col-start-${index + 2} row-start-1 sticky top-0 bg-background z-20`}>
                                     <div className="h-28 flex flex-col items-center justify-center border-l p-2 pt-4">
                                        <Image src={getBarberImage(barber.name)} alt={barber.name} width={48} height={48} className="rounded-full border-2 border-primary object-cover mb-2" data-ai-hint="man portrait"/>
                                        <span className="p-2 text-sm font-medium text-center">{barber.name}</span>
                                    </div>
                                </div>
                            ))}

                            <div className="col-start-1 row-start-2 text-right pr-4">
                                {halfHourSlots.map((time) => {
                                    const height = SLOT_HEIGHT_PX * 3;
                                    return (
                                        <div key={time} className="relative text-xs text-muted-foreground flex justify-end" style={{ height: `${height}px` }}>
                                            <span className="relative -top-2">{time}</span>
                                        </div>
                                    )
                                })}
                            </div>
                            
                            {displayBarbers.map((barber, index) => (
                                <div key={barber.id} className={`col-start-${index + 2} row-start-2 relative border-l`}>
                                    {timeSlots.map((time, i) => (
                                        <div 
                                            key={time} 
                                            className={cn("border-t cursor-pointer hover:bg-muted/50", {"border-solid": (i % 3 === 0), "border-dashed": (i % 3 !== 0)})}
                                            style={{ height: `${SLOT_HEIGHT_PX}px`}}
                                            onClick={() => handleSlotClick(time, barber.id)}
                                        />
                                    ))}
                                    {getAppointmentsForBarberAndDate(barber.id, selectedDate).map((app, appIndex) => {
                                        const customer = customers.find(c => c.id === app.customerId);
                                        const serviceNames = app.serviceIds.map(id => services.find(s => s.id === id)?.name).filter(Boolean).join(', ');
                                        return (
                                            <div 
                                                key={app.id} 
                                                className={cn("w-[calc(100%_-_8px)] ml-1", getAppointmentClasses(app, customer, appIndex))}
                                                style={calculateAppointmentStyle(app)}
                                                onClick={() => handleAppointmentClick(app)}
                                            >
                                                {app.status === 'bloqueado' ? (
                                                    <div className="font-semibold leading-tight flex items-center gap-1"><Lock className="w-3 h-3"/> Bloqueado</div>
                                                ) : (
                                                    <>
                                                        <div className="text-xs opacity-90">{app.time} - {format(addMinutes(parse(app.time, 'HH:mm', new Date(app.date)), app.duration), 'HH:mm')}</div>
                                                        <div className="font-semibold leading-tight">{customer?.name}</div>
                                                        {customer?.plan && customer.plan !== 'Nenhum' && (
                                                            <div className="flex items-center gap-1 text-xs opacity-90 mt-1">
                                                                <Award className="w-3 h-3"/>
                                                                <span>{customer.plan.replace('PLANO ', '').replace(' GOLD', '')}</span>
                                                            </div>
                                                        )}
                                                        <div className="opacity-80 leading-tight mt-1">{serviceNames}</div>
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
