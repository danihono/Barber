"use client"
import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { appointments as initialAppointments, barbers, customers, services, Appointment, Customer, Barber, Service } from "@/lib/data";
import { NewAppointmentSheet, AppointmentFormValues } from "./new-appointment-sheet";
import { EditAppointmentSheet } from "./edit-appointment-sheet";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarIcon, CheckCircle2, UserX, GripVertical } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format, addMinutes, setHours, setMinutes } from "date-fns";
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

const SLOT_HEIGHT_IN_REM = 1; // Corresponde a h-4 (1rem)
const GAP_HEIGHT_IN_PX = 1; // Espaçamento da TableRow
const SLOTS_PER_HOUR = 6;
const SLOT_DURATION_MIN = 10;


export function ScheduleView() {
    const [appointments, setAppointments] = React.useState<Appointment[]>(initialAppointments);
    const [selectedDate, setSelectedDate] = React.useState<Date | undefined>(undefined);
    const [isNewSheetOpen, setIsNewSheetOpen] = React.useState(false);
    const [isEditSheetOpen, setIsEditSheetOpen] = React.useState(false);
    const [newAppointmentSlot, setNewAppointmentSlot] = React.useState<Partial<AppointmentFormValues> | null>(null);
    const [selectedAppointment, setSelectedAppointment] = React.useState<Appointment | null>(null);

    React.useEffect(() => {
        if (typeof window !== 'undefined') {
            setSelectedDate(new Date());
        }
    }, []);

    const timeSlots = Array.from({ length: (20 - 9) * 6 }, (_, i) => {
        const hour = Math.floor(i / 6) + 9;
        const minute = (i % 6) * 10;
        if (hour >= 20) return null;
        return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
    }).filter(Boolean) as string[];
    

    const getAppointment = (date: Date, time: string, barberId: string) => {
        const dateString = format(date, 'yyyy-MM-dd');
        return appointments.find(app => app.date === dateString && app.time === time && app.barberId === barberId);
    };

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
    }
    
    const handleUpdateAppointment = (updatedAppointment: Appointment) => {
        setAppointments(prev => prev.map(app => app.id === updatedAppointment.id ? updatedAppointment : app));
    }
    
    const handleDeleteAppointment = (appointmentId: string) => {
        setAppointments(prev => prev.filter(app => app.id !== appointmentId));
    }
    
    // DRAG AND DROP LOGIC
    const scheduleGridRef = React.useRef<HTMLTableSectionElement>(null);
    const [draggingAppointment, setDraggingAppointment] = React.useState<Appointment | null>(null);
    const [isResizing, setIsResizing] = React.useState(false);
    const [initialMouseY, setInitialMouseY] = React.useState(0);
    const [slotHeight, setSlotHeight] = React.useState(0);

    React.useEffect(() => {
        if (scheduleGridRef.current) {
            // h-4 is 1rem, which is usually 16px.
            const remInPx = parseFloat(getComputedStyle(document.documentElement).fontSize);
            setSlotHeight(SLOT_HEIGHT_IN_REM * remInPx + GAP_HEIGHT_IN_PX);
        }
    }, [scheduleGridRef]);


    const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>, appointment: Appointment) => {
        e.preventDefault();
        setDraggingAppointment(appointment);
        setInitialMouseY(e.clientY);
    };

    const handleResizeMouseDown = (e: React.MouseEvent<HTMLDivElement>, appointment: Appointment) => {
        e.stopPropagation(); // Prevent drag from starting
        e.preventDefault();
        setDraggingAppointment(appointment);
        setIsResizing(true);
        setInitialMouseY(e.clientY);
    };


    const handleMouseMove = React.useCallback((e: MouseEvent) => {
        if (!draggingAppointment || !scheduleGridRef.current || !slotHeight) return;

        const deltaY = e.clientY - initialMouseY;
        const slotsMoved = Math.round(deltaY / slotHeight);

        if (isResizing) {
            const initialDurationSlots = draggingAppointment.duration / SLOT_DURATION_MIN;
            const newDurationSlots = initialDurationSlots + slotsMoved;
            const newDuration = Math.max(1, newDurationSlots) * SLOT_DURATION_MIN; // Min duration 10 mins

            setAppointments(prev => prev.map(app => 
                app.id === draggingAppointment.id ? { ...app, duration: newDuration } : app
            ));

        } else {
             const [startHour, startMinute] = draggingAppointment.time.split(':').map(Number);
             const newStartTime = addMinutes(setHours(setMinutes(new Date(), startMinute), startHour), slotsMoved * SLOT_DURATION_MIN);
             
             // Check for new barber
             const gridRect = scheduleGridRef.current.getBoundingClientRect();
             const xInGrid = e.clientX - gridRect.left;
             const barberColWidth = (gridRect.width - 100) / barbers.length; // Approximate width, 100px for time col
             const barberIndex = Math.min(barbers.length - 1, Math.max(0, Math.floor((xInGrid - 100) / barberColWidth)));
             const newBarberId = barbers[barberIndex].id;

             setAppointments(prev => prev.map(app => 
                 app.id === draggingAppointment.id 
                 ? { ...app, time: format(newStartTime, 'HH:mm'), barberId: newBarberId } 
                 : app
             ));
        }
    }, [draggingAppointment, initialMouseY, slotHeight, isResizing]);

    const handleMouseUp = React.useCallback(() => {
        if(draggingAppointment){
             // To finalize the update, we can re-fetch or just accept the local state change
        }
        setDraggingAppointment(null);
        setIsResizing(false);
    }, [draggingAppointment]);

    React.useEffect(() => {
        if (draggingAppointment) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
        } else {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        }
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [draggingAppointment, handleMouseMove, handleMouseUp]);


    const getAppointmentClasses = (appointment: Appointment | undefined, customer: Customer | null | undefined) => {
        if (!appointment || !customer) return '';
        
        const planClass = planColors[customer.plan];
        if (planClass) {
            return planClass;
        }

        switch (appointment.status) {
            case 'agendado': return "bg-sky-100 border-sky-200 text-sky-900";
            case 'concluido': return "bg-green-100 border-green-200 text-green-900";
            case 'cancelado': return "bg-red-100 border-red-200 text-red-900";
            case 'nao_compareceu': return "bg-yellow-100 border-yellow-200 text-yellow-900";
            default: return '';
        }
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
                    <ScrollArea className="h-full w-full">
                        <div className="overflow-x-auto rounded-lg border h-full">
                            <Table className="min-w-max">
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
                                <TableBody ref={scheduleGridRef}>
                                    {timeSlots.map(time => {
                                        if (!time) return null;
                                        const isHalfHour = time.endsWith('00') || time.endsWith('30');
                                        return (
                                        <TableRow key={time} className="h-4">
                                            <TableCell className={cn("font-medium text-muted-foreground align-top pt-3", isHalfHour ? "text-sm" : "text-xs opacity-70")}>{time}</TableCell>
                                            {barbers.map(barber => {
                                                const appointment = selectedDate ? getAppointment(selectedDate, time, barber.id) : undefined;
                                                const customer = appointment ? customers.find(c => c.id === appointment.customerId) : null;
                                                const service = appointment ? services.find(s => s.id === appointment.serviceId) : null;
                                                
                                                if (!appointment || !customer || !service) {
                                                    return (
                                                        <TableCell key={barber.id} className={cn("p-0 align-top border-l", (time.endsWith('00')) && "border-b-2 border-dashed")} onClick={() => handleSlotClick(time, barber.id)}>
                                                            <div className="h-full cursor-pointer hover:bg-muted/50 rounded-sm m-px"></div>
                                                        </TableCell>
                                                    );
                                                }
                                                
                                                const durationInSlots = Math.ceil(appointment.duration / SLOT_DURATION_MIN);
                                                
                                                return (
                                                    <TableCell key={barber.id} className={cn("p-0 m-0 align-top border-l relative", (time.endsWith('00')) && "border-b-2 border-dashed")} rowSpan={durationInSlots}>
                                                        <div 
                                                            className={cn(
                                                                "absolute inset-0 border text-card-foreground p-2 rounded-lg flex flex-col justify-start shadow-sm transition-shadow z-10",
                                                                "hover:shadow-md",
                                                                draggingAppointment?.id === appointment.id ? "cursor-grabbing shadow-xl" : "cursor-grab",
                                                                getAppointmentClasses(appointment, customer)
                                                            )}
                                                            onClick={() => handleAppointmentClick(appointment)}
                                                            onMouseDown={(e) => handleMouseDown(e, appointment)}
                                                            style={{
                                                                height: `calc(${durationInSlots} * ${SLOT_HEIGHT_IN_REM}rem + ${durationInSlots - 1} * ${GAP_HEIGHT_IN_PX}px)`,
                                                                top: `1px`,
                                                                left: `1px`,
                                                                right: `1px`,
                                                            }}
                                                        >
                                                            <p className="font-semibold text-sm leading-tight">{customer.name}</p>
                                                            <p className="text-xs opacity-75 leading-tight">{service.name}</p>
                                                            {customer.plan !== "Nenhum" && (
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
                                                             <div
                                                                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-2 rounded-t-sm bg-background/50 cursor-ns-resize"
                                                                onMouseDown={(e) => handleResizeMouseDown(e, appointment)}
                                                             >
                                                                <GripVertical className="w-3 h-3 mx-auto text-muted-foreground" />
                                                             </div>
                                                        </div>
                                                    </TableCell>
                                                );
                                            })}
                                        </TableRow>
                                    )})}
                                </TableBody>
                            </Table>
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
