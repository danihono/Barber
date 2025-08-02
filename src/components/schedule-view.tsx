"use client"
import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { appointments as initialAppointments, barbers, customers, services, Appointment } from "@/lib/data";
import { NewAppointmentSheet, AppointmentFormValues } from "./new-appointment-sheet";
import { EditAppointmentSheet } from "./edit-appointment-sheet";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarIcon, CheckCircle2, UserX } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";

export function ScheduleView() {
    const [appointments, setAppointments] = React.useState<Appointment[]>(initialAppointments);
    const [selectedDate, setSelectedDate] = React.useState<Date | undefined>(undefined);
    const [isNewSheetOpen, setIsNewSheetOpen] = React.useState(false);
    const [isEditSheetOpen, setIsEditSheetOpen] = React.useState(false);
    const [newAppointmentSlot, setNewAppointmentSlot] = React.useState<Partial<AppointmentFormValues> | null>(null);
    const [selectedAppointment, setSelectedAppointment] = React.useState<Appointment | null>(null);

    React.useEffect(() => {
        setSelectedDate(new Date());
    }, []);

    const timeSlots = Array.from({ length: (20 - 9) * 6 - 2 }, (_, i) => {
        const hour = Math.floor(i / 6) + 9;
        const minute = (i % 6) * 10;
        return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
    });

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
    
    const handleAddAppointment = (newAppointment: Appointment) => {
        setAppointments(prev => [...prev, newAppointment]);
    }
    
    const handleUpdateAppointment = (updatedAppointment: Appointment) => {
        setAppointments(prev => prev.map(app => app.id === updatedAppointment.id ? updatedAppointment : app));
    }
    
    const handleDeleteAppointment = (appointmentId: string) => {
        setAppointments(prev => prev.filter(app => app.id !== appointmentId));
    }

    const getAppointmentStatusBadge = (status: Appointment['status']) => {
        switch (status) {
            case 'concluido': return 'default';
            case 'cancelado': return 'destructive';
            case 'nao_compareceu': return 'destructive';
            case 'agendado':
            default:
                return 'secondary';
        }
    }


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
                     <NewAppointmentSheet 
                        open={isNewSheetOpen} 
                        onOpenChange={setIsNewSheetOpen} 
                        defaultValues={newAppointmentSlot}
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
                                            <TableHead key={barber.id} className="text-center w-64">
                                                {barber.name}
                                            </TableHead>
                                        ))}
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {timeSlots.map(time => {
                                        const isHalfHour = time.endsWith('00') || time.endsWith('30');
                                        return (
                                        <TableRow key={time} className="h-4">
                                            <TableCell className={cn("font-medium text-muted-foreground align-top pt-3", isHalfHour ? "text-sm" : "text-xs opacity-70")}>{time}</TableCell>
                                            {barbers.map(barber => {
                                                const appointment = selectedDate ? getAppointment(selectedDate, time, barber.id) : undefined;
                                                const customer = appointment ? customers.find(c => c.id === appointment.customerId) : null;
                                                const service = appointment ? services.find(s => s.id === appointment.serviceId) : null;
                                                
                                                return (
                                                    <TableCell key={barber.id} className={cn("p-0 align-top border-l", (time.endsWith('00')) && "border-b-2 border-dashed")} onClick={() => !appointment && handleSlotClick(time, barber.id)}>
                                                        {appointment && customer && service ? (
                                                            <div 
                                                                className={cn(
                                                                    "border text-card-foreground p-2 rounded-lg h-full flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow cursor-pointer m-px",
                                                                    {
                                                                        "bg-sky-100 border-sky-200 text-sky-900": appointment.status === 'agendado',
                                                                        "bg-green-100 border-green-200 text-green-900": appointment.status === 'concluido',
                                                                        "bg-red-100 border-red-200 text-red-900": appointment.status === 'cancelado',
                                                                        "bg-yellow-100 border-yellow-200 text-yellow-900": appointment.status === 'nao_compareceu',
                                                                    }
                                                                )}
                                                                onClick={() => handleAppointmentClick(appointment)}
                                                                style={{ height: `${appointment.duration * 0.8}px` }}
                                                            >
                                                                <div>
                                                                    <p className="font-semibold text-sm">{customer.name}</p>
                                                                    <p className="text-xs opacity-75">{service.name}</p>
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
                                                                <Badge variant={getAppointmentStatusBadge(appointment.status)} className="self-start text-xs capitalize">{appointment.status.replace('_', ' ')}</Badge>
                                                            </div>
                                                        ) : <div className="h-full cursor-pointer hover:bg-muted/50 rounded-lg m-px"></div>}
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
