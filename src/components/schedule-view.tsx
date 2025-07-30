"use client"
import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { appointments, barbers, customers, services } from "@/lib/data";
import { NewAppointmentSheet, AppointmentFormValues } from "./new-appointment-sheet";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarIcon } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { cn } from "@/lib/utils";

export function ScheduleView() {
    const [selectedDate, setSelectedDate] = React.useState<Date>(new Date());
    const [isSheetOpen, setIsSheetOpen] = React.useState(false);
    const [selectedAppointment, setSelectedAppointment] = React.useState<Partial<AppointmentFormValues> | null>(null);

    const timeSlots = Array.from({ length: (21 - 9) * 6 }, (_, i) => {
        const hour = Math.floor(i / 6) + 9;
        const minute = (i % 6) * 10;
        return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
    });

    const getAppointment = (date: Date, time: string, barberId: string) => {
        const dateString = format(date, 'yyyy-MM-dd');
        return appointments.find(app => app.date === dateString && app.time === time && app.barberId === barberId);
    };

    const handleSlotClick = (time: string, barberId: string) => {
        setSelectedAppointment({
            date: selectedDate,
            time,
            barberId,
        });
        setIsSheetOpen(true);
    };

    return (
        <>
            <Card className="shadow-lg">
                <CardHeader className="flex flex-row items-center justify-between">
                    <div className="flex items-center gap-4">
                        <CardTitle className="font-headline">Agenda do Dia</CardTitle>
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                variant={"outline"}
                                className={cn(
                                    "w-[280px] justify-start text-left font-normal",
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
                     <NewAppointmentSheet />
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto rounded-lg border">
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
                                    <TableRow key={time} className={cn(!isHalfHour && "h-4")}>
                                        <TableCell className={cn("font-medium text-muted-foreground align-top pt-3", isHalfHour ? "text-sm" : "text-xs")}>{isHalfHour ? time : ""}</TableCell>
                                        {barbers.map(barber => {
                                            const appointment = getAppointment(selectedDate, time, barber.id);
                                            const customer = appointment ? customers.find(c => c.id === appointment.customerId) : null;
                                            const service = appointment ? services.find(s => s.id === appointment.serviceId) : null;
                                            
                                            return (
                                                <TableCell key={barber.id} className={cn("p-0 align-top border-l", isHalfHour && "border-b-2 border-dashed")} onClick={() => !appointment && handleSlotClick(time, barber.id)}>
                                                    {appointment && customer && service ? (
                                                        <div className="bg-sky-100 border border-sky-200 text-sky-900 p-2 rounded-lg h-full flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow cursor-pointer m-px">
                                                            <div>
                                                                <p className="font-semibold text-sm">{customer.name}</p>
                                                                <p className="text-xs opacity-75">{service.name}</p>
                                                            </div>
                                                            <Badge variant="secondary" className="self-start text-xs">{barber.name}</Badge>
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
                </CardContent>
            </Card>
            <NewAppointmentSheet
                open={isSheetOpen}
                onOpenChange={(open) => {
                    if (!open) {
                        setSelectedAppointment(null);
                    }
                    setIsSheetOpen(open);
                }}
                defaultValues={selectedAppointment}
            />
        </>
    );
}
