import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DollarSign, Users, CreditCard, Calendar, BarChart, Gift, UserCheck, Repeat, ShoppingCart, AlertTriangle, Users2, Briefcase } from "lucide-react";
import { DashboardStatCard } from "@/components/dashboard-stat-card";
import { DashboardListCard, DashboardListItem } from "@/components/dashboard-list-card";
import { DashboardChartCard } from "@/components/dashboard-chart-card";

const originData = [
  { name: 'App', value: 450, fill: 'hsl(var(--chart-1))' },
  { name: 'Recepção', value: 250, fill: 'hsl(var(--chart-2))' },
  { name: 'Outros', value: 100, fill: 'hsl(var(--chart-3))' },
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
        { id: "2", primary
: "Gabriel Leal", secondary: "R$ 30.00 pendente" },
    ];
    
    const repurchaseItems: DashboardListItem[] = [
        { id: "1", primary: "Acácio Ribeiro", secondary: "Selagem (próx. 30 dias)" },
        { id: "2", primary: "Andre Vaz", secondary: "Pomada Modeladora (25 dias)" },
        { id: "3", primary: "Bruno Turoka", secondary: "Hidratação (15 dias)" },
    ];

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
                        <DashboardChartCard title="Origem de Agendamentos" chartData={originData} />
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
                    <Card>
                        <CardHeader>
                            <CardTitle>Visão Estratégica</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p>Aqui você pode visualizar os dados estratégicos para tomada de decisão.</p>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
