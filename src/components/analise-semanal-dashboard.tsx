"use client";

import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell, AreaChart, Area } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DashboardStatCard } from "@/components/dashboard-stat-card";
import { Users, Clock, PieChart as PieChartIcon, BarChart as BarChartIcon, CalendarClock, BatteryCharging, TrendingUp, Calendar, Watch, Lightbulb, TrendingDown, Flame, Target } from "lucide-react";
import { cn } from '@/lib/utils';
import { Progress } from './ui/progress';

// --- DADOS DE EXEMPLO (PLACEHOLDERS) ---

const dailyData = [
  { day: 'Segunda', revenue: 850.00, appointments: 12 },
  { day: 'Terça', revenue: 920.00, appointments: 15 },
  { day: 'Quarta', revenue: 1100.00, appointments: 18 },
  { day: 'Quinta', revenue: 1250.00, appointments: 20 },
  { day: 'Sexta', revenue: 1400.00, appointments: 22 },
  { day: 'Sábado', revenue: 1800.00, appointments: 28 },
  { day: 'Domingo', revenue: 600.00, appointments: 8 },
];

const weeklyPerformanceData = [
    { day: 'Seg', 'Everton': 320, 'Eduardo': 280, 'Raimundo': 250 },
    { day: 'Ter', 'Everton': 380, 'Eduardo': 310, 'Raimundo': 230 },
    { day: 'Qua', 'Everton': 450, 'Eduardo': 350, 'Raimundo': 300 },
    { day: 'Qui', 'Everton': 480, 'Eduardo': 400, 'Raimundo': 370 },
    { day: 'Sex', 'Everton': 550, 'Eduardo': 450, 'Raimundo': 400 },
    { day: 'Sáb', 'Everton': 780, 'Eduardo': 520, 'Raimundo': 500 },
    { day: 'Dom', 'Everton': 250, 'Eduardo': 200, 'Raimundo': 150 },
];

const comparisonData = [
    { day: 'Seg', 'Esta Semana': 850, 'Semana Anterior': 800 },
    { day: 'Ter', 'Esta Semana': 920, 'Semana Anterior': 880 },
    { day: 'Qua', 'Esta Semana': 1100, 'Semana Anterior': 1050 },
    { day: 'Qui', 'Esta Semana': 1250, 'Semana Anterior': 1200 },
    { day: 'Sex', 'Esta Semana': 1400, 'Semana Anterior': 1350 },
    { day: 'Sáb', 'Esta Semana': 1800, 'Semana Anterior': 1750 },
    { day: 'Dom', 'Esta Semana': 600, 'Semana Anterior': 550 },
];

const scheduleDistributionData = [
    { slot: '8h-10h', Atendimentos: 45 },
    { slot: '10h-12h', Atendimentos: 65 },
    { slot: '12h-14h', Atendimentos: 55 },
    { slot: '14h-16h', Atendimentos: 85 },
    { slot: '16h-18h', Atendimentos: 75 },
    { slot: '18h-20h', Atendimentos: 35 },
];

const efficiencyByDayData = [
  { day: 'Seg', Eficiência: 70 },
  { day: 'Ter', Eficiência: 75 },
  { day: 'Qua', Eficiência: 85 },
  { day: 'Qui', Eficiência: 92 },
  { day: 'Sex', Eficiência: 95 },
  { day: 'Sáb', Eficiência: 98 },
  { day: 'Dom', Eficiência: 60 },
];


export function AnaliseSemanalDashboard() {
  return (
    <div className="space-y-6">
       <CardHeader className='p-0 mb-4'>
        <CardTitle>Análise Semanal Detalhada</CardTitle>
      </CardHeader>
      
      <div className="grid gap-4 md:grid-cols-4 lg:grid-cols-7">
        {dailyData.map(item => (
            <Card key={item.day} className='text-center'>
                <CardHeader className='p-4 pb-2'>
                    <CardTitle className='text-base'>{item.day}</CardTitle>
                </CardHeader>
                <CardContent className='p-4 pt-0'>
                    <p className='text-xl font-bold text-primary'>R$ {item.revenue.toFixed(2)}</p>
                    <p className='text-xs text-muted-foreground'>{item.appointments} agendamentos</p>
                </CardContent>
            </Card>
        ))}
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><AreaChart className="w-5 h-5 text-muted-foreground" /> Comparativo: Esta vs Última Semana</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={comparisonData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} tickFormatter={(value) => `R$${value/1000}k`} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="Esta Semana" stroke="hsl(var(--chart-1))" strokeWidth={2} />
                <Line type="monotone" dataKey="Semana Anterior" stroke="hsl(var(--chart-2))" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

         <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Target className="w-5 h-5 text-muted-foreground" /> Eficiência por Dia da Semana</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={efficiencyByDayData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} tickFormatter={(value) => `${value}%`} />
                <Tooltip />
                <Area type="monotone" dataKey="Eficiência" stroke="hsl(var(--chart-1))" fill="hsl(var(--chart-1))" fillOpacity={0.3} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><BarChartIcon className="w-5 h-5 text-muted-foreground" /> Performance Semanal por Barbeiro</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyPerformanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }}/>
                <Tooltip cursor={{fill: 'hsl(var(--accent))'}}/>
                <Legend />
                <Bar dataKey="Everton" stackId="a" fill="hsl(var(--chart-1))" name="Everton" />
                <Bar dataKey="Eduardo" stackId="a" fill="hsl(var(--chart-2))" name="Eduardo" />
                <Bar dataKey="Raimundo" stackId="a" fill="hsl(var(--chart-3))" name="Raimundo" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Watch className="w-5 h-5 text-muted-foreground" /> Distribuição de Horários</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
             <ResponsiveContainer width="100%" height="100%">
                <BarChart data={scheduleDistributionData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="slot" tick={{ fontSize: 12 }}/>
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip cursor={{fill: 'hsl(var(--accent))'}}/>
                    <Bar dataKey="Atendimentos" name="Atendimentos" radius={[4, 4, 0, 0]} fill="hsl(var(--chart-4))" />
                </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
      
       <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Lightbulb className="w-5 h-5 text-amber-400" /> Insights Semanais</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-start gap-4 p-4 bg-muted/50 rounded-lg">
                    <TrendingUp className="w-5 h-5 text-green-500 mt-1" />
                    <div>
                        <h4 className="font-semibold">Melhor Dia</h4>
                        <p className="text-sm text-muted-foreground">Sábado com R$ 1.800 (44% acima da média). Considere expandir horários aos sábados.</p>
                    </div>
                </div>
                 <div className="flex items-start gap-4 p-4 bg-muted/50 rounded-lg">
                    <TrendingDown className="w-5 h-5 text-red-500 mt-1" />
                    <div>
                        <h4 className="font-semibold">Oportunidade</h4>
                        <p className="text-sm text-muted-foreground">Domingo tem menor movimento e eficiência. Promoções especiais ou fechamento para descanso podem ser opções.</p>
                    </div>
                </div>
                 <div className="flex items-start gap-4 p-4 bg-muted/50 rounded-lg">
                    <Flame className="w-5 h-5 text-blue-500 mt-1" />
                    <div>
                        <h4 className="font-semibold">Tendência de Eficiência</h4>
                        <p className="text-sm text-muted-foreground">A eficiência cresce consistentemente até sábado. Avalie a carga de trabalho no domingo para evitar burnout.</p>
                    </div>
                </div>
            </CardContent>
       </Card>

    </div>
  );
}
