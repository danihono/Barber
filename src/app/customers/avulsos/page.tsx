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
        width="18"
        height="18"
        fill="currentColor"
        {...props}
    >
        <path d="M19.05 4.94C17.2 3.09 14.7 2 12 2C6.48 2 2 6.48 2 12C2 13.77 2.5 15.44 3.34 16.91L2.06 21.94L7.31 20.52C8.76 21.33 10.35 21.82 12 21.82C17.52 21.82 22 17.34 22 11.82C22 9.12 20.9 6.78 19.05 4.94ZM12 20.15C10.45 20.15 8.95 19.68 7.67 18.84L7.33 18.63L3.89 19.64L4.93 16.29L4.7 15.93C3.83 14.6 3.33 13.06 3.33 11.82C3.33 7.23 7.24 3.32 12 3.32C14.24 3.32 16.3 4.18 17.92 5.8C19.53 7.42 20.39 9.5 20.39 11.82C20.39 16.41 16.77 20.15 12 20.15ZM16.56 14.26C16.31 14.13 15.09 13.56 14.87 13.48C14.64 13.4 14.47 13.36 14.31 13.6C14.15 13.84 13.68 14.39 13.52 14.56C13.36 14.73 13.2 14.76 12.95 14.63C12.7 14.51 11.96 14.24 11.07 13.44C10.35 12.78 9.87 11.96 9.71 11.72C9.55 11.48 9.68 11.36 9.81 11.23C9.92 11.13 10.06 10.95 10.2 10.8C10.34 10.65 10.4 10.53 10.53 10.3C10.65 10.07 10.59 9.86 10.51 9.74C10.43 9.61 10.03 8.63 9.87 8.23C9.71 7.83 9.54 7.89 9.41 7.89H9.1C8.94 7.89 8.7 7.95 8.5 8.19C8.3 8.43 7.8 8.86 7.8 9.91C7.8 10.96 8.53 11.94 8.65 12.11C8.77 12.28 10.03 14.4 12.15 15.3C14.27 16.2 14.27 15.82 14.61 15.75C14.95 15.68 16.17 15.08 16.39 14.45C16.62 13.82 16.62 13.31 16.56 13.18C16.5 13.06 16.43 13 16.31 12.87Z"></path>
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
                                                    <Button variant="outline" size="sm" onClick={() => handleWhatsAppClick(customer)} className="bg-green-500 hover:bg-green-600 text-white font-bold border-green-600 hover:border-green-700">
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
