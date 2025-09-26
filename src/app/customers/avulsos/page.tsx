"use client";

import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Customer, fetchCustomers, appointments } from "@/lib/data";
import { differenceInDays, parseISO } from "date-fns";
import { User } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
        viewBox="0 0 24 24"
        width="16"
        height="16"
        fill="currentColor"
        {...props}
    >
        <path d="M16.75 13.96c.25.13.41.2.52.34.11.14.15.33.11.53-.05.2-.18.38-.37.52-.19.14-.42.22-.71.22-.29 0-.58-.08-.86-.24-.28-.16-1.1-5.1-1.12-5.18-.02-.08-.02-.17 0-.25.02-.08.04-.15.08-.21.04-.06.1-.12.18-.17.08-.05.16-.08.26-.08.1 0 .19.03.27.08.08.05.15.12.2.2.05.08.08.18.08.28.01.12-.01.24-.05.36l-1.4 3.32c-.03.08-.04.16-.02.24.02.08.06.15.12.2l.26.12zm3.17-4.48c-.04-.1-.09-.2-.15-.28-.06-.08-.13-.15-.2-.21-.07-.06-.15-.11-.24-.15s-.18-.06-.28-.06c-.19 0-.37.05-.53.14-.16.09-.3.23-.4.4l-.57.92c-.08.14-.12.28-.12.43 0 .15.05.3.14.43.09.13.22.23.37.29.15.06.31.09.47.09.11 0 .22-.02.33-.05.11-.03.21-.08.31-.15l.13-.09.11-.09c.07-.05.13-.09.18-.13a1.43 1.43 0 011.3 1.3c-.01.05-.02.1-.04.15-.02.05-.05.1-.08.14-.13.19-.3.35-.5.48-.2.13-.42.23-.66.31-.24.08-.48.12-.73.12-.62 0-1.2-.15-1.72-.44s-.97-.69-1.34-1.18c-.37-.49-.66-.98-.86-1.48-.2-.5-.31-1-.31-1.51 0-.29.04-.57.11-.84.07-.27.18-.52.32-.75.14-.23.32-.43.52-.61s.43-.32.68-.44c.25-.12.51-.2.78-.23.27-.03.54-.02.81.04.27.06.53.16.77.3.24.14.46.32.65.53.19.21.34.45.46.7.12.25.19.52.22.79.03.27.02.54-.04.81zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"></path>
    </svg>
);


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
                                                        <WhatsAppIcon className="mr-2 h-4 w-4" /> Enviar Lembrete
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

type CustomerWithLastVisit = Customer & {
    daysSinceLastVisit: number | null;
};
