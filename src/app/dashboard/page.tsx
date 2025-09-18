"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DollarSign, Users, CreditCard, Calendar, BarChart, Gift, UserCheck, Repeat, ShoppingCart, AlertTriangle, Users2, Briefcase, TrendingUp, TrendingDown, Package, LineChart, FileText, BrainCircuit, BarChart3, Clock, Percent, UserPlus, Lightbulb, Target } from "lucide-react";
import { DashboardStatCard } from "@/components/dashboard-stat-card";
import { DashboardListCard, DashboardListItem } from "@/components/dashboard-list-card";
import { DashboardChartCard } from "@/components/dashboard-chart-card";
import { customers, appointments, services, barbers, contracts } from "@/lib/data";
import { subDays, isBefore, parse, startOfWeek, endOfWeek, isWithinInterval, format, getMonth, getYear, addMonths, differenceInDays, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { VisaoGeralDashboard } from "@/components/visao-geral-dashboard";
import { Progress } from "@/components/ui/progress";
import { ComparativoBarbeirosDashboard } from "@/components/comparativo-barbeiros-dashboard";
import { AlocacaoEficienciaDashboard } from "@/components/alocacao-eficiencia-dashboard";
import { MetasObjetivosDashboard } from "@/components/metas-objetivos-dashboard";
import { AnaliseSemanalDashboard } from "@/components/analise-semanal-dashboard";

const originData = [
  { name: 'App', value: appointments.filter(a => a.origin === 'app').length, fill: 'hsl(var(--chart-1))' },
  { name: 'Recepção', value: appointments.filter(a => a.origin === 'reception').length, fill: 'hsl(var(--chart-2))' },
  { name: 'Outros', value: appointments.filter(a => a.origin === 'other').length, fill: 'hsl(var(--chart-3))' },
];

export default function DashboardPage() {
    // --- DYNAMIC CALCULATIONS ---

    // OPERATIONAL TAB
    const activeProfessionals = barbers.length.toString();
    const openComandas = appointments.filter(a => a.status === 'agendado').length.toString();
    const activeCustomersCount = customers.filter(c => c.plan !== 'Nenhum' || (c.lastVisit && differenceInDays(new Date(), parseISO(c.lastVisit)) <= 90)).length.toString();
    const expiringContracts = contracts.filter(c => {
        try {
            const transactionDate = parseISO(c.transactionDate);
            const expirationDate = addMonths(transactionDate, 12); // Assuming yearly contracts for now
            return differenceInDays(expirationDate, new Date()) <= 30 && differenceInDays(expirationDate, new Date()) > 0;
        } catch (e) { return false; }
    }).length.toString();

    // DYNAMIC LISTS
    const customerSpending = customers.map(customer => {
        const servicesTotal = appointments
            .filter(a => a.customerId === customer.id && a.status === 'concluido' && a.amountPaid)
            .reduce((sum, a) => sum + (a.amountPaid ?? 0), 0);
        const contractsTotal = contracts
            .filter(c => c.customerId === customer.id && (c.status === 'Ativa' || c.status === 'Ativo'))
            .reduce((sum, c) => sum + c.price, 0); // Assuming monthly price for simplicity
        return {
            id: customer.id,
            name: customer.name,
            total: servicesTotal + contractsTotal,
        };
    }).sort((a, b) => b.total - a.total);

    const topCustomers: DashboardListItem[] = customerSpending.slice(0, 5).map(c => ({
        id: c.id,
        primary: c.name,
        secondary: new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(c.total)
    }));

    const today = new Date();
    const startOfThisWeek = startOfWeek(today, { locale: ptBR });
    const endOfThisWeek = endOfWeek(today, { locale: ptBR });
    
    const weeklyBirthdays: DashboardListItem[] = customers
        .filter(c => {
            if (!c.birthDate) return false;
            try {
                const birthDate = parse(c.birthDate, 'dd/MM/yyyy', new Date());
                birthDate.setFullYear(today.getFullYear()); // Set to current year to compare
                return isWithinInterval(birthDate, { start: startOfThisWeek, end: endOfThisWeek });
            } catch {
                return false;
            }
        })
        .map(c => ({
            id: c.id,
            primary: c.name,
            secondary: c.birthDate ? format(parse(c.birthDate, 'dd/MM/yyyy', new Date()), "d 'de' MMMM", { locale: ptBR }) : ''
        })).slice(0, 5);
        
    const incompletePayments: DashboardListItem[] = appointments
        .filter(a => a.status === 'concluido' && !a.amountPaid)
        .map(a => {
            const customer = customers.find(c => c.id === a.customerId);
            const serviceNames = a.serviceIds.map(id => services.find(s => s.id === id)?.name).filter(Boolean).join(', ');
            const total = a.serviceIds.reduce((sum, id) => sum + (services.find(s => s.id === id)?.price ?? 0), 0);
            return {
                id: a.id,
                primary: customer?.name || 'Cliente desconhecido',
                secondary: `R$ ${total.toFixed(2)} pendente (${serviceNames})`
            }
        }).slice(0, 5);

    const twentyDaysAgo = subDays(new Date(), 20);
    const repurchaseCustomers = customers.filter(customer => {
        if (customer.plan !== "Nenhum" || !customer.lastVisit) {
            return false;
        }
        try {
            const lastVisitDate = parseISO(customer.lastVisit);
            return isBefore(lastVisitDate, twentyDaysAgo);
        } catch { return false; }
    });

    const repurchaseItems: DashboardListItem[] = repurchaseCustomers.map(customer => {
        const lastAppointment = appointments
            .filter(a => a.customerId === customer.id)
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];
        const lastServiceNames = lastAppointment?.serviceIds.map(id => services.find(s => s.id === id)?.name).filter(Boolean).join(', ');
        
        return {
            id: customer.id,
            primary: customer.name,
            secondary: `Último serviço: ${lastServiceNames || 'Não informado'}. Convidar para voltar!`
        };
    }).slice(0, 5);
    
    // STRATEGIC TAB
    const activePlans = contracts.filter(c => c.status === 'Ativa' || c.status === 'Ativo').length.toString();
    
    const now = new Date();
    const currentMonth = getMonth(now);
    const currentYear = getYear(now);
    const lastMonth = getMonth(addMonths(now, -1));
    const lastMonthYear = getYear(addMonths(now, -1));

    const salesThisMonth = contracts.filter(c => {
      try {
        const date = parseISO(c.transactionDate);
        return getMonth(date) === currentMonth && getYear(date) === currentYear;
      } catch { return false; }
    }).length;

    const salesLastMonth = contracts.filter(c => {
      try {
        const date = parseISO(c.transactionDate);
        return getMonth(date) === lastMonth && getYear(date) === lastMonthYear;
      } catch { return false; }
    }).length;

    const salesPercentageChange = salesLastMonth > 0 ? (((salesThisMonth - salesLastMonth) / salesLastMonth) * 100).toFixed(1) : (salesThisMonth > 0 ? 100 : 0);
    const salesDescription = `${salesPercentageChange >= 0 ? '+' : ''}${salesPercentageChange}% vs. mês anterior`;

    const monthlyRevenue = contracts
        .filter(c => c.status === 'Ativa' || c.status === 'Ativo')
        .reduce((sum, c) => sum + c.price, 0);

    const revenueData = Array.from({ length: 6 }).map((_, i) => {
        const date = addMonths(now, -5 + i);
        const month = getMonth(date);
        const year = getYear(date);
        
        const monthlyAppointmentsRevenue = appointments
            .filter(a => {
                try {
                    const aDate = parseISO(a.date);
                    return a.status === 'concluido' && getMonth(aDate) === month && getYear(aDate) === year;
                } catch { return false; }
            })
            .reduce((sum, a) => sum + (a.amountPaid ?? 0), 0);

        const monthlyContractsRevenue = contracts
            .filter(c => {
                try {
                    const tDate = parseISO(c.transactionDate);
                    // This logic assumes contract is active and contributes to revenue every month after start
                    return tDate <= date && (c.status === 'Ativa' || c.status === 'Ativo');
                } catch { return false; }
            })
            .reduce((sum, c) => sum + c.price, 0);


        return {
            month: format(date, 'MMM', { locale: ptBR }),
            revenue: monthlyAppointmentsRevenue + monthlyContractsRevenue,
        };
    });

    const yearlyRevenue = appointments
        .filter(a => {
            try {
                return getYear(parseISO(a.date)) === currentYear && a.status === 'concluido';
            } catch { return false; }
        })
        .reduce((sum, a) => sum + (a.amountPaid ?? 0), 0) + 
        contracts
        .filter(c => {
            try {
                const tDate = parseISO(c.transactionDate);
                return getYear(tDate) === currentYear && (c.status === 'Ativa' || c.status === 'Ativo');
            } catch { return false; }
        })
        .reduce((sum, c) => {
            const tDate = parseISO(c.transactionDate);
            const monthsInYear = 12 - getMonth(tDate);
            return sum + (c.price * monthsInYear);
        }, 0);
    
    const totalRevenue = appointments
        .filter(a => a.status === 'concluido')
        .reduce((sum, a) => sum + (a.amountPaid ?? 0), 0) +
        contracts.reduce((sum, c) => {
            // Simplified: count each contract's price for each month it was active
            try {
                const monthsActive = differenceInDays(new Date(), parseISO(c.transactionDate)) / 30;
                return sum + c.price * Math.max(1, Math.floor(monthsActive));
            } catch { return sum; }
        }, 0);
    
    const ltv = 850.50; // Placeholder
    const cac = 45.80; // Placeholder
    const churnRate = 3.5; // Placeholder
    const revenuePerProfessional = 4500; // Placeholder

    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Tabs defaultValue="operacional">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
                    <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                    <TabsList className="self-start sm:self-center">
                        <TabsTrigger value="operacional">Operacional</TabsTrigger>
                        <TabsTrigger value="estrategico">Estratégico</TabsTrigger>
                        <TabsTrigger value="executivo-avancado">Executivo Avançado</TabsTrigger>
                    </TabsList>
                </div>
                <TabsContent value="operacional">
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                         <DashboardStatCard
                            title="Profissionais Ativos"
                            value={activeProfessionals}
                            icon={Briefcase}
                            description="Profissionais na equipe"
                        />
                         <DashboardStatCard
                            title="Comandas Abertas"
                            value={openComandas}
                            icon={ShoppingCart}
                            description="Agendamentos pendentes"
                        />
                         <DashboardStatCard
                            title="Clientes Ativos"
                            value={activeCustomersCount}
                            icon={Users2}
                            description="Com plano ou visita recente"
                        />
                        <DashboardStatCard
                            title="Contratos a Vencer"
                            value={expiringContracts}
                            icon={AlertTriangle}
                            description="Próximos 30 dias"
                        />
                    </div>
                     <div className="grid gap-6 mt-6 md:grid-cols-2 lg:grid-cols-3">
                        <DashboardChartCard title="Origem de Agendamentos" chartType="pie" chartData={originData} />
                        <DashboardListCard title="Clientes que Mais Compram" items={topCustomers} icon={UserCheck} />
                        <DashboardListCard title="Aniversariantes da Semana" items={weeklyBirthdays} icon={Gift} />
                        <DashboardListCard title="Clientes com Pagamento Incompleto" items={incompletePayments} icon={DollarSign} />
                        <DashboardListCard title="Clientes para Recompra" items={repurchaseItems} icon={Repeat} />
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg flex items-center gap-2"><CreditCard className="w-5 h-5 text-muted-foreground" /> Contratos Pendentes</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-3xl font-bold">2</p>
                                <p className="text-xs text-muted-foreground">Aguardando assinatura</p>
                            </CardContent>
                        </Card>
                    </div>
                </TabsContent>
                <TabsContent value="estrategico">
                   <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                        <DashboardStatCard
                            title="Planos Ativos"
                            value={activePlans}
                            icon={Package}
                            description="Total de assinantes"
                        />
                        <DashboardStatCard
                            title="Vendas no Mês"
                            value={salesThisMonth.toString()}
                            icon={TrendingUp}
                            description={salesDescription}
                        />
                        <DashboardStatCard
                            title="Cancelados no Mês"
                            value="0" // Placeholder
                            icon={TrendingDown}
                            description="Nenhum cancelamento este mês"
                        />
                         <DashboardStatCard
                            title="Faturamento Mensal"
                            value={new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(monthlyRevenue)}
                            icon={DollarSign}
                            description="Receita recorrente"
                        />
                   </div>
                   <div className="grid gap-6 mt-6 md:grid-cols-2 lg:grid-cols-3">
                        <DashboardChartCard 
                            title="Faturamento (Últimos 6 meses)" 
                            chartType="bar" 
                            chartData={revenueData} 
                            dataKey="revenue"
                            xAxisKey="month"
                            className="lg:col-span-2"
                        />
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg flex items-center gap-2">
                                    <LineChart className="w-5 h-5 text-muted-foreground" />
                                    Faturamento (Ano)
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-3xl font-bold">{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(yearlyRevenue)}</p>
                                <p className="text-xs text-muted-foreground">Ano corrente (simplificado)</p>
                            </CardContent>
                        </Card>
                         <Card>
                            <CardHeader>
                                <CardTitle className="text-lg flex items-center gap-2">
                                    <FileText className="w-5 h-5 text-muted-foreground" />
                                    Faturamento (Total)
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-3xl font-bold">{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(totalRevenue)}</p>
                                <p className="text-xs text-muted-foreground">Desde o início (simplificado)</p>
                            </CardContent>
                        </Card>
                   </div>
                </TabsContent>
                 <TabsContent value="executivo-avancado">
                     <Tabs defaultValue="geral" className="w-full">
                        <TabsList>
                            <TabsTrigger value="geral">Visão Geral</TabsTrigger>
                            <TabsTrigger value="comparativo">Comparativo Barbeiros</TabsTrigger>
                            <TabsTrigger value="eficiencia">Alocação e Eficiência</TabsTrigger>
                            <TabsTrigger value="metas">Metas e Objetivos</TabsTrigger>
                            <TabsTrigger value="semanal">Análise Semanal</TabsTrigger>
                        </TabsList>
                        <TabsContent value="geral" className="mt-4">
                             <VisaoGeralDashboard />
                        </TabsContent>
                         <TabsContent value="comparativo" className="mt-4">
                             <ComparativoBarbeirosDashboard />
                        </TabsContent>
                        <TabsContent value="eficiencia" className="mt-4">
                             <AlocacaoEficienciaDashboard />
                        </TabsContent>
                        <TabsContent value="metas" className="mt-4">
                            <MetasObjetivosDashboard />
                        </TabsContent>
                        <TabsContent value="semanal" className="mt-4">
                            <AnaliseSemanalDashboard />
                        </TabsContent>
                    </Tabs>
                </TabsContent>
            </Tabs>
        </div>
    );
}
