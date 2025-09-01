"use client";

import { BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DashboardStatCard } from "@/components/dashboard-stat-card";
import { BrainCircuit, Calendar, Clock, DollarSign, Target, TrendingUp, Users, Scissors, Percent, UserPlus, Lightbulb, BarChart3 } from 'lucide-react';
import { Progress } from "@/components/ui/progress";

// --- DADOS DE EXEMPLO (PLACEHOLDERS) ---

const dailyRevenue = 1345.50;
const dailyAppointments = 18;
const avgServiceTime = 42;
const efficiencyRate = 85;
const newCustomersToday = 3;
const returnRate = 75;
const dailyGoal = 2000;

const faturamentoVsMeta = (dailyRevenue / dailyGoal) * 100;

const barberPerformanceData = [
  { name: 'Everton', Faturamento: 480.00, Atendimentos: 6 },
  { name: 'Eduardo', Faturamento: 425.50, Atendimentos: 6 },
  { name: 'Raimundo', Faturamento: 440.00, Atendimentos: 6 },
];

const weeklyEvolutionData = [
  { name: 'Seg', Faturamento: 980 },
  { name: 'Ter', Faturamento: 1150 },
  { name: 'Qua', Faturamento: 1345 },
  { name: 'Qui', Faturamento: 1280 },
  { name: 'Sex', Faturamento: 1890 },
  { name: 'Sáb', Faturamento: 2150 },
];

const serviceDistributionData = [
  { name: 'Corte', value: 40, fill: 'hsl(var(--chart-1))'},
  { name: 'Barba', value: 30, fill: 'hsl(var(--chart-2))'},
  { name: 'Plano Premium', value: 15, fill: 'hsl(var(--plan-premium-gold))'},
  { name: 'Outros', value: 15, fill: 'hsl(var(--chart-3))'},
];

export function VisaoGeralDashboard() {
  return (
    <div className="space-y-6">
      {/* --- LINHA DE MÉTRICAS PRINCIPAIS --- */}
      <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
        <DashboardStatCard title="Faturamento do Dia" value={`R$ ${dailyRevenue.toFixed(2)}`} icon={DollarSign} description="Receita de hoje" />
        <DashboardStatCard title="Agendamentos do Dia" value={dailyAppointments.toString()} icon={Calendar} description="Total de hoje" />
        <DashboardStatCard title="Tempo Médio Serviço" value={`${avgServiceTime} min`} icon={Clock} description="Média por atendimento" />
        <DashboardStatCard title="Taxa de Eficiência" value={`${efficiencyRate}%`} icon={Percent} description="Ocupação da agenda" />
        <DashboardStatCard title="Clientes Novos do Dia" value={newCustomersToday.toString()} icon={UserPlus} description="Novos clientes hoje" />
        <DashboardStatCard title="Taxa de Retorno" value={`${returnRate}%`} icon={TrendingUp} description="Clientes recorrentes" />
      </div>

      {/* --- FATURAMENTO VS META --- */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5 text-muted-foreground" /> Faturamento vs. Meta Diária
          </CardTitle>
          <CardDescription>
            Acompanhe o progresso em direção à sua meta de faturamento para hoje.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex justify-between items-center mb-2">
            <span className="text-2xl font-bold text-primary">R$ {dailyRevenue.toFixed(2)}</span>
            <span className="text-lg font-semibold text-muted-foreground">Meta: R$ {dailyGoal.toFixed(2)}</span>
          </div>
          <Progress value={faturamentoVsMeta} className="h-4" />
          <p className="text-right text-sm text-muted-foreground mt-1">{faturamentoVsMeta.toFixed(1)}% da meta atingida</p>
        </CardContent>
      </Card>

      {/* --- GRÁFICOS DETALHADOS --- */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Performance por Barbeiro (Dia)</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barberPerformanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                <YAxis yAxisId="left" orientation="left" stroke="hsl(var(--chart-1))" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--chart-2))" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                <Tooltip 
                    contentStyle={{
                        background: "hsl(var(--background))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "var(--radius)",
                    }}
                />
                <Legend />
                <Bar yAxisId="left" dataKey="Faturamento" fill="hsl(var(--chart-1))" name="Faturamento (R$)" radius={[4, 4, 0, 0]} />
                <Bar yAxisId="right" dataKey="Atendimentos" fill="hsl(var(--chart-2))" name="Atendimentos" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Distribuição de Serviços</CardTitle>
          </CardHeader>
           <CardContent className="h-[300px] flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                 <Pie
                    data={serviceDistributionData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={100}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                    {serviceDistributionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                </Pie>
                <Tooltip 
                    contentStyle={{
                        background: "hsl(var(--background))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "var(--radius)",
                    }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Evolução Semanal do Faturamento</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyEvolutionData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                <YAxis tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} tickFormatter={(value) => `R$${value}`} />
                <Tooltip 
                    contentStyle={{
                        background: "hsl(var(--background))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "var(--radius)",
                    }}
                />
                <Legend />
                <Line type="monotone" dataKey="Faturamento" stroke="hsl(var(--chart-1))" strokeWidth={2} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

       {/* --- INSIGHTS ESTRATÉGICOS --- */}
        <Card>
            <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <BrainCircuit className="w-6 h-6 text-primary" /> Insights Estratégicos
            </CardTitle>
            <CardDescription>
                Análises e recomendações automáticas para otimizar seu negócio.
            </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-3">
                <Card className="bg-green-500/10 border-green-500/30">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Performance Excepcional</CardTitle>
                    <TrendingUp className="w-4 h-4 text-green-600" />
                    </CardHeader>
                    <CardContent>
                    <p className="text-sm text-muted-foreground">
                        <span className="font-bold text-primary">Everton</span> superou a média de faturamento em <span className="font-bold text-green-600">15%</span> hoje. Considere um bônus!
                    </p>
                    </CardContent>
                </Card>
                 <Card className="bg-blue-500/10 border-blue-500/30">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Otimização de Horários</CardTitle>
                    <Lightbulb className="w-4 h-4 text-blue-600" />
                    </CardHeader>
                    <CardContent>
                     <p className="text-sm text-muted-foreground">
                        Sextas e Sábados concentram <span className="font-bold text-primary">60%</span> do faturamento semanal. Promova pacotes para dias de menor movimento.
                    </p>
                    </CardContent>
                </Card>
                <Card className="bg-amber-500/10 border-amber-500/30">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Projeção da Meta Mensal</CardTitle>
                    <BarChart3 className="w-4 h-4 text-amber-600" />
                    </CardHeader>
                    <CardContent>
                    <p className="text-sm text-muted-foreground">
                        No ritmo atual, a projeção é atingir <span className="font-bold text-amber-600">95%</span> da meta mensal. Aumentar o ticket médio pode fazer a diferença.
                    </p>
                    </CardContent>
                </Card>
            </CardContent>
        </Card>
    </div>
  );
}
