"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { User, Calendar, Scissors, Award, BarChart3, Clock } from "lucide-react"
import { customers, appointments, services, barbers, Customer } from "@/lib/data"
import { format, parseISO, differenceInDays, parse } from "date-fns"
import { ptBR } from "date-fns/locale"

type CustomerDetailsDialogProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    customer: Customer | null;
}

export function CustomerDetailsDialog({ open, onOpenChange, customer }: CustomerDetailsDialogProps) {
    if (!customer) return null;

    const customerAppointments = appointments.filter(a => a.customerId === customer.id)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    const totalAppointments = customerAppointments.length;
    const lastAppointment = customerAppointments[0];
    const daysSinceLastVisit = lastAppointment ? differenceInDays(new Date(), parseISO(lastAppointment.date)) : null;

    const getStatusBadgeVariant = (status: "agendado" | "concluido" | "cancelado" | "nao_compareceu") => {
        switch (status) {
            case "concluido": return "default";
            case "agendado": return "secondary";
            case "cancelado":
            case "nao_compareceu": return "destructive";
            default: return "outline";
        }
    };

    const registrationDate = customer.registrationDate 
        ? parse(customer.registrationDate, 'dd/MM/yyyy', new Date()) 
        : null;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-4xl h-[90vh]">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-4">
                         <Avatar className="h-12 w-12">
                            <AvatarFallback>{customer.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                           <span className="text-2xl font-bold">{customer.name}</span>
                           <span className="text-sm text-muted-foreground">{customer.email}</span>
                        </div>
                    </DialogTitle>
                    <DialogDescription>
                        Métricas e histórico detalhado do cliente.
                    </DialogDescription>
                </DialogHeader>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                    <div className="p-4 bg-muted/50 rounded-lg">
                        <BarChart3 className="mx-auto h-8 w-8 text-primary mb-2" />
                        <p className="text-2xl font-bold">{totalAppointments}</p>
                        <p className="text-sm text-muted-foreground">Atendimentos</p>
                    </div>
                     <div className="p-4 bg-muted/50 rounded-lg">
                        <Clock className="mx-auto h-8 w-8 text-primary mb-2" />
                        <p className="text-2xl font-bold">{daysSinceLastVisit !== null ? `${daysSinceLastVisit} dias` : "N/A"}</p>
                        <p className="text-sm text-muted-foreground">Última Visita</p>
                    </div>
                     <div className="p-4 bg-muted/50 rounded-lg">
                        <Calendar className="mx-auto h-8 w-8 text-primary mb-2" />
                        <p className="text-xl font-bold">{registrationDate ? format(registrationDate, "dd/MM/yyyy") : "N/A"}</p>
                        <p className="text-sm text-muted-foreground">Cliente desde</p>
                    </div>
                </div>

                <div className="mt-6">
                    <h3 className="text-lg font-semibold mb-2">Histórico de Atendimentos</h3>
                    <ScrollArea className="h-[400px] border rounded-lg">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead><Calendar className="inline-block w-4 h-4 mr-1" /> Data</TableHead>
                                    <TableHead><Scissors className="inline-block w-4 h-4 mr-1" /> Serviço</TableHead>
                                    <TableHead><Award className="inline-block w-4 h-4 mr-1" /> Profissional</TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {customerAppointments.length > 0 ? (
                                    customerAppointments.map(appointment => {
                                        const service = services.find(s => s.id === appointment.serviceId);
                                        const barber = barbers.find(b => b.id === appointment.barberId);
                                        return (
                                            <TableRow key={appointment.id}>
                                                <TableCell>{format(parseISO(appointment.date), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}</TableCell>
                                                <TableCell>{service?.name || 'Não encontrado'}</TableCell>
                                                <TableCell>{barber?.name || 'Não encontrado'}</TableCell>
                                                <TableCell>
                                                    <Badge variant={getStatusBadgeVariant(appointment.status)} className="capitalize">
                                                        {appointment.status.replace('_', ' ')}
                                                    </Badge>
                                                </TableCell>
                                            </TableRow>
                                        );
                                    })
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={4} className="h-24 text-center">
                                            Nenhum atendimento registrado.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </ScrollArea>
                </div>
            </DialogContent>
        </Dialog>
    )
}
