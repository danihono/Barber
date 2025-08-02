"use client"

import * as React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, DollarSign, Users, BarChart } from "lucide-react";
import { DateRange } from "react-day-picker";
import { addDays, format, isWithinInterval, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { appointments, contracts, customers } from "@/lib/data";
import { DashboardStatCard } from "@/components/dashboard-stat-card";

export default function TicketMedioPorClientePage() {
    const [date, setDate] = React.useState<DateRange | undefined>({
        from: new Date(),
        to: addDays(new Date(), 7),
    });
    const [results, setResults] = React.useState<{
        totalRevenue: number;
        customerCount: number;
        averageRevenue: number;
    } | null>(null);

    const handleSearch = () => {
        if (!date || !date.from || !date.to) {
            return;
        }

        const interval = { start: date.from, end: date.to };

        const uniqueCustomerIds = new Set<string>();

        // Calculate revenue from appointments and collect customer IDs
        const appointmentsRevenue = appointments.reduce((acc, appointment) => {
            const appointmentDate = parseISO(appointment.date);
            if (appointment.status === 'concluido' && isWithinInterval(appointmentDate, interval)) {
                uniqueCustomerIds.add(appointment.customerId);
                return acc + (appointment.amountPaid || 0);
            }
            return acc;
        }, 0);

        // Calculate revenue from contracts and collect customer IDs
        const contractsRevenue = contracts.reduce((acc, contract) => {
            const transactionDate = parseISO(contract.transactionDate);
            if (contract.status === 'Ativa' && isWithinInterval(transactionDate, interval)) {
                uniqueCustomerIds.add(contract.customerId);
                return acc + contract.price;
            }
            return acc;
        }, 0);

        const totalRevenue = appointmentsRevenue + contractsRevenue;
        const customerCount = uniqueCustomerIds.size;
        const averageRevenue = customerCount > 0 ? totalRevenue / customerCount : 0;

        setResults({
            totalRevenue,
            customerCount,
            averageRevenue,
        });
    };

    return (
        <div className="p-4 sm:p-6 lg:p-8 space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Ticket Médio por Cliente</CardTitle>
                    <CardDescription>
                        Selecione um período para analisar o faturamento e o ticket médio por cliente.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-col sm:flex-row items-center gap-4">
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                    id="date"
                                    variant={"outline"}
                                    className={cn(
                                        "w-[300px] justify-start text-left font-normal",
                                        !date && "text-muted-foreground"
                                    )}
                                >
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {date?.from ? (
                                        date.to ? (
                                            <>
                                                {format(date.from, "LLL dd, y", { locale: ptBR })} -{" "}
                                                {format(date.to, "LLL dd, y", { locale: ptBR })}
                                            </>
                                        ) : (
                                            format(date.from, "LLL dd, y", { locale: ptBR })
                                        )
                                    ) : (
                                        <span>Escolha um período</span>
                                    )}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                                <Calendar
                                    initialFocus
                                    mode="range"
                                    defaultMonth={date?.from}
                                    selected={date}
                                    onSelect={setDate}
                                    numberOfMonths={2}
                                    locale={ptBR}
                                />
                            </PopoverContent>
                        </Popover>

                        <Button onClick={handleSearch}>
                            Pesquisar
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {results !== null && (
                 <div className="grid gap-6 md:grid-cols-3">
                    <DashboardStatCard
                        title="Faturamento da Empresa"
                        value={new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(results.totalRevenue)}
                        icon={DollarSign}
                        description="Comandas e assinaturas no período"
                    />
                    <DashboardStatCard
                        title="Quantidade de Clientes"
                        value={results.customerCount.toString()}
                        icon={Users}
                        description="Clientes únicos no período"
                    />
                    <DashboardStatCard
                        title="Média por Cliente"
                        value={new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(results.averageRevenue)}
                        icon={BarChart}
                        description="Média de faturamento por cliente"
                    />
                </div>
            )}
        </div>
    );
}