import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { appointments, barbers, customers, services } from "@/lib/data";
import { NewAppointmentSheet } from "./new-appointment-sheet";
import { Badge } from "@/components/ui/badge";

export function ScheduleView() {
    const today = new Date();
    const weekDays = Array.from({ length: 7 }, (_, i) => {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        return date;
    });

    const timeSlots = Array.from({ length: 18 }, (_, i) => {
        const hour = Math.floor(i / 2) + 9;
        const minute = i % 2 === 0 ? '00' : '30';
        return `${hour.toString().padStart(2, '0')}:${minute}`;
    });

    const getAppointment = (date: Date, time: string) => {
        const dateString = date.toISOString().split('T')[0];
        return appointments.find(app => app.date === dateString && app.time === time);
    };

    return (
        <Card className="shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="font-headline">Agenda Semanal</CardTitle>
                <NewAppointmentSheet />
            </CardHeader>
            <CardContent>
                <div className="overflow-x-auto rounded-lg border">
                    <Table className="min-w-max">
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-24 text-muted-foreground">Hora</TableHead>
                                {weekDays.map(day => (
                                    <TableHead key={day.toISOString()} className="text-center w-48">
                                        {day.toLocaleDateString('pt-BR', { weekday: 'short' })}
                                        <div className="text-sm font-normal text-muted-foreground">
                                            {day.toLocaleDateString('pt-BR', { month: 'short', day: 'numeric' })}
                                        </div>
                                    </TableHead>
                                ))}
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {timeSlots.map(time => (
                                <TableRow key={time}>
                                    <TableCell className="font-medium text-muted-foreground align-top pt-3">{time}</TableCell>
                                    {weekDays.map(day => {
                                        const appointment = getAppointment(day, time);
                                        const customer = appointment ? customers.find(c => c.id === appointment.customerId) : null;
                                        const service = appointment ? services.find(s => s.id === appointment.serviceId) : null;
                                        const barber = appointment ? barbers.find(b => b.id === appointment.barberId) : null;
                                        return (
                                            <TableCell key={day.toISOString() + time} className="h-24 p-1 align-top border-l">
                                                {appointment && customer && service && barber ? (
                                                    <div className="bg-blue-50 border border-blue-200 text-blue-900 p-2 rounded-lg h-full flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                                                        <div>
                                                            <p className="font-semibold text-sm">{customer.name}</p>
                                                            <p className="text-xs opacity-75">{service.name}</p>
                                                        </div>
                                                        <Badge variant="secondary" className="self-start text-xs bg-white">{barber.name}</Badge>
                                                    </div>
                                                ) : <div className="h-full"></div>}
                                            </TableCell>
                                        );
                                    })}
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    );
}
