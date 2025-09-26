"use client";

import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Customer, fetchCustomers, appointments } from "@/lib/data";
import { differenceInDays, parseISO } from "date-fns";
import { MessageSquare, User } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";

type CustomerWithLastVisit = Customer & {
    daysSinceLastVisit: number | null;
};

export default function ClientesAvulsosPage() {
    const [customers, setCustomers] = React.useState<CustomerWithLastVisit[]>([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const loadAndProcessCustomers = async () => {
            setLoading(true);
            const allCustomers = await fetchCustomers();
            const allAppointments = await appointments; // Assuming appointments are fetched/available

            const avulsosCustomers = allCustomers.filter(c => c.plan === 'Nenhum' || !c.plan);

            const customersWithVisitData = avulsosCustomers.map(customer => {
                const customerAppointments = allAppointments
                    .filter(a => a.customerId === customer.id && a.status === 'concluido')
                    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
                
                const lastVisit = customerAppointments[0];
                const daysSinceLastVisit = lastVisit ? differenceInDays(new Date(), parseISO(lastVisit.date)) : null;

                return { ...customer, daysSinceLastVisit };
            }).sort((a, b) => (b.daysSinceLastVisit || -1) - (a.daysSinceLastVisit || -1));

            setCustomers(customersWithVisitData);
            setLoading(false);
        };

        loadAndProcessCustomers();
    }, []);

    const getMessageForDays = (days: number, name: string) => {
        const firstName = name.split(' ')[0];
        if (days >= 45) {
            return `⏳ Olá ${firstName}, já se passaram 45 dias desde sua última visita ao Cartel. O corte e a barba estão perdendo o alinhamento e aquele visual marcante. 💈 Que tal agendar seu horário agora e voltar com o estilo renovado? Equipe O Cartel 💈`;
        }
        if (days >= 40) {
            return `🔥 ${firstName}, já se foram 40 dias desde sua última experiência no Cartel. Nesse tempo, o corte perde identidade e estilo. 💈 Bora agendar e renovar seu visual? Só me dizer o horário. Equipe O Cartel 💈`;
        }
        if (days >= 35) {
            return `⚡ Fala ${firstName}, passaram-se 35 dias desde sua última visita. Cabelo e barba já começam a perder formato. 📅 Me fala o melhor horário que eu já deixo reservado pra você. Equipe O Cartel 💈`;
        }
        if (days >= 30) {
            return `👋 Olá ${firstName}, tudo bem? Já faz 30 dias da sua última visita ao Cartel. Esse é o momento em que o corte começa a perder o alinhamento. 👉 Que tal já reservar seu horário e manter o estilo em dia? Equipe O Cartel 💈`;
        }
        return `Olá ${firstName}, notamos que faz um tempo desde sua última visita. Que tal agendar um novo horário e manter o estilo em dia? Equipe O Cartel 💈`;
    };

    const handleWhatsAppClick = (customer: CustomerWithLastVisit) => {
        if (!customer.phone || customer.daysSinceLastVisit === null) return;
        
        const phoneNumber = customer.phone.replace(/\D/g, '');
        const message = getMessageForDays(customer.daysSinceLastVisit, customer.name);
        const encodedMessage = encodeURIComponent(message);
        
        window.open(`https://wa.me/55${phoneNumber}?text=${encodedMessage}`, '_blank');
    };

    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><User className="w-6 h-6"/> Clientes Avulsos</CardTitle>
                    <CardDescription>Clientes sem plano de assinatura, organizados pela data da última visita. Use os alertas para reengajá-los!</CardDescription>
                </CardHeader>
                <CardContent>
                    <ScrollArea className="h-[70vh]">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Cliente</TableHead>
                                    <TableHead>Última Visita</TableHead>
                                    <TableHead className="text-right">Ação</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {loading ? (
                                    Array.from({ length: 5 }).map((_, i) => (
                                        <TableRow key={i}>
                                            <TableCell><Skeleton className="h-5 w-40" /></TableCell>
                                            <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                                            <TableCell className="text-right"><Skeleton className="h-8 w-28 ml-auto" /></TableCell>
                                        </TableRow>
                                    ))
                                ) : customers.length > 0 ? (
                                    customers.map((customer) => (
                                        <TableRow key={customer.id}>
                                            <TableCell className="font-medium">{customer.name}</TableCell>
                                            <TableCell>
                                                {customer.daysSinceLastVisit !== null ? (
                                                    <span className={customer.daysSinceLastVisit >= 30 ? "font-bold text-destructive" : ""}>
                                                        {customer.daysSinceLastVisit >= 30 && "🚨 "}
                                                        {customer.daysSinceLastVisit} dias atrás
                                                    </span>
                                                ) : (
                                                    <span className="text-muted-foreground">Nenhuma visita concluída</span>
                                                )}
                                            </TableCell>
                                            <TableCell className="text-right">
                                                {customer.daysSinceLastVisit !== null && customer.daysSinceLastVisit >= 30 && (
                                                    <Button variant="outline" size="sm" onClick={() => handleWhatsAppClick(customer)}>
                                                        <MessageSquare className="mr-2 h-4 w-4" /> Enviar Lembrete
                                                    </Button>
                                                )}
                                            </TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={3} className="h-24 text-center">Nenhum cliente avulso encontrado.</TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </ScrollArea>
                </CardContent>
            </Card>
        </div>
    );
}
