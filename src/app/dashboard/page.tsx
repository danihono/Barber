import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DollarSign, Users, CreditCard, Calendar, BarChart, Gift, UserCheck, Repeat, ShoppingCart, AlertTriangle, Users2, Briefcase, TrendingUp, TrendingDown, Package, LineChart, FileText } from "lucide-react";
import { DashboardStatCard } from "@/components/dashboard-stat-card";
import { DashboardListCard, DashboardListItem } from "@/components/dashboard-list-card";
import { DashboardChartCard } from "@/components/dashboard-chart-card";
import { customers, appointments, services } from "@/lib/data";
import { subDays, isBefore, parse } from 'date-fns';

const originData = [
  { name: 'App', value: 450, fill: 'hsl(var(--chart-1))' },
  { name: 'Recepção', value: 250, fill: 'hsl(var(--chart-2))' },
  { name: 'Outros', value: 100, fill: 'hsl(var(--chart-3))' },
];

const revenueData = [
  { month: 'Jan', revenue: 4200 },
  { month: 'Fev', revenue: 4800 },
  { month: 'Mar', revenue: 5500 },
  { month: 'Abr', revenue: 5300 },
  { month: 'Mai', revenue: 6200 },
  { month: 'Jun', revenue: 7100 },
];


export default function DashboardPage() {
    const topCustomers: DashboardListItem[] = [
        { id: "1", primary: "Bruno Mascia", secondary: "R$ 1,250.00" },
        { id: "2", primary: "Caio Graciolli", secondary: "R$ 1,180.00" },
        { id: "3", primary: "Cláudio Botelho", secondary: "R$ 950.00" },
        { id: "4", primary: "Daniel Terra", secondary: "R$ 870.00" },
        { id: "5", primary: "Davi Panicati", secondary: "R$ 820.00" },
    ];
    
    const birthdays: DashboardListItem[] = [
        { id: "1", primary: "Fernando Sanino", secondary: "2 de Junho" },
        { id: "2", primary: "Arthur Dias", secondary: "5 de Junho" },
        { id: "3", primary: "Ana Vendimiatti", secondary: "7 de Junho" },
    ];

    const incompletePayments: DashboardListItem[] = [
        { id: "1", primary: "Eduardo Diniz", secondary: "R$ 45.00 pendente" },
        { id: "2", primary: "Gabriel Leal", secondary: "R$ 30.00 pendente" },
    ];
    
    const twentyDaysAgo = subDays(new Date(), 20);

    const repurchaseCustomers = customers.filter(customer => {
        if (customer.plan !== "Nenhum" || !customer.lastVisit) {
            return false;
        }
        const lastVisitDate = parse(customer.lastVisit, 'yyyy-MM-dd', new Date());
        return isBefore(lastVisitDate, twentyDaysAgo);
    });

    const repurchaseItems: DashboardListItem[] = repurchaseCustomers.map(customer => {
        const lastAppointment = appointments
            .filter(a => a.customerId === customer.id)
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];
        const lastService = services.find(s => s.id === lastAppointment?.serviceId);
        
        return {
            id: customer.id,
            primary: customer.name,
            secondary: `Último serviço: ${lastService?.name || 'Não informado'}. Convidar para voltar!`
        };
    });


    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Tabs defaultValue="operacional">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
                    <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                    <TabsList className="self-start sm:self-center">
                        <TabsTrigger value="operacional">Operacional</TabsTrigger>
                        <TabsTrigger value="estrategico">Estratégico</TabsTrigger>
                    </TabsList>
                </div>
                <TabsContent value="operacional">
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                         <DashboardStatCard
                            title="Profissionais Ativos"
                            value="3"
                            icon={Briefcase}
                            description="Profissionais na equipe"
                        />
                         <DashboardStatCard
                            title="Comandas Abertas"
                            value="8"
                            icon={ShoppingCart}
                            description="+3 nas últimas 24h"
                        />
                         <DashboardStatCard
                            title="Clientes Ativos"
                            value="23"
                            icon={Users2}
                            description="+5 esta semana"
                        />
                        <DashboardStatCard
                            title="Contratos a Vencer"
                            value="4"
                            icon={AlertTriangle}
                            description="Próximos 30 dias"
                        />
                    </div>
                     <div className="grid gap-6 mt-6 md:grid-cols-2 lg:grid-cols-3">
                        <DashboardChartCard title="Origem de Agendamentos" chartType="pie" chartData={originData} />
                        <DashboardListCard title="Clientes que Mais Compram" items={topCustomers} icon={UserCheck} />
                        <DashboardListCard title="Aniversariantes da Semana" items={birthdays} icon={Gift} />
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
                            value="87"
                            icon={Package}
                            description="Total de assinantes"
                        />
                        <DashboardStatCard
                            title="Vendas no Mês"
                            value="12"
                            icon={TrendingUp}
                            description="+5.2% vs. mês anterior"
                        />
                        <DashboardStatCard
                            title="Cancelados no Mês"
                            value="3"
                            icon={TrendingDown}
                            description="-1.8% vs. mês anterior"
                        />
                         <DashboardStatCard
                            title="Faturamento Mensal"
                            value="R$ 7.100,00"
                            icon={DollarSign}
                            description="Mês atual"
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
                                <p className="text-3xl font-bold">R$ 58.450,00</p>
                                <p className="text-xs text-muted-foreground">+18% vs. ano anterior</p>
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
                                <p className="text-3xl font-bold">R$ 234.980,00</p>
                                <p className="text-xs text-muted-foreground">Desde o início</p>
                            </CardContent>
                        </Card>
                   </div>
                </TabsContent>
            </Tabs>
        </div>
    );
}
