"use client";

import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DashboardStatCard } from "@/components/dashboard-stat-card";
import { Users, Clock, PieChart as PieChartIcon, BarChart as BarChartIcon, CalendarClock, BatteryCharging, TrendingUp } from "lucide-react";
import { cn } from '@/lib/utils';
import { Progress } from './ui/progress';

// --- DADOS DE EXEMPLO (PLACEHOLDERS) ---

const timeAllocationData = [
    { name: 'Everton', value: 35, fill: 'hsl(var(--chart-1))' },
    { name: 'Eduardo', value: 33, fill: 'hsl(var(--chart-2))' },
    { name: 'Raimundo', value: 32, fill: 'hsl(var(--chart-3))' },
];

const efficiencyByPeriodData = [
    { name: 'Manhã', Eficiência: 75, fill: 'hsl(var(--chart-1))' },
    { name: 'Tarde', Eficiência: 92, fill: 'hsl(var(--chart-2))' },
    { name: 'Noite', Eficiência: 88, fill: 'hsl(var(--chart-3))' },
];

const workloadDistributionData = [
  { name: 'Everton', Atendimentos: 18, fill: 'hsl(var(--chart-1))' },
  { name: 'Eduardo', Atendimentos: 16, fill: 'hsl(var(--chart-2))' },
  { name: 'Raimundo', Atendimentos: 17, fill: 'hsl(var(--chart-3))' },
];

const efficiencyByHourData = [
    { hour: '09:00', efficiency: 60 },
    { hour: '10:00', efficiency: 80 },
    { hour: '11:00', efficiency: 85 },
    { hour: '12:00', efficiency: 70 },
    { hour: '13:00', efficiency: 50 },
    { hour: '14:00', efficiency: 90 },
    { hour: '15:00', efficiency: 95 },
    { hour: '16:00', efficiency: 98 },
    { hour: '17:00', efficiency: 92 },
    { hour: '18:00', efficiency: 88 },
    { hour: '19:00', efficiency: 85 },
];


export function AlocacaoEficienciaDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <DashboardStatCard title="Tempo Ocioso vs Produtivo" value="85%" icon={BatteryCharging} description="Percentual do tempo em atendimento" />
        <DashboardStatCard title="Taxa de Ocupação Semanal" value="78%" icon={TrendingUp} description="Média de ocupação nos últimos 7 dias" />
        <DashboardStatCard title="Horário de Pico de Eficiência" value="16:00" icon={Clock} description="Horário com maior produtividade" />
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* --- ALOCAÇÃO DE TEMPO POR BARBEIRO --- */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><PieChartIcon className="w-5 h-5 text-muted-foreground" /> Alocação de Tempo por Barbeiro</CardTitle>
          </CardHeader>
          <CardContent className="h-[250px] flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                 <Pie data={timeAllocationData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                    {timeAllocationData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.fill} />)}
                 </Pie>
                 <Tooltip />
                 <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        
        {/* --- EFICIÊNCIA POR PERÍODO --- */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><CalendarClock className="w-5 h-5 text-muted-foreground" /> Eficiência por Período</CardTitle>
          </CardHeader>
          <CardContent className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={efficiencyByPeriodData} layout="vertical" margin={{ left: 10 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 12 }} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 12 }} />
                <Tooltip cursor={{fill: 'hsl(var(--accent))'}} />
                <Bar dataKey="Eficiência" radius={[0, 4, 4, 0]}>
                    {efficiencyByPeriodData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* --- DISTRIBUIÇÃO DE CARGA DE TRABALHO --- */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Users className="w-5 h-5 text-muted-foreground" /> Distribuição de Carga de Trabalho</CardTitle>
          </CardHeader>
          <CardContent className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={workloadDistributionData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }}/>
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip cursor={{fill: 'hsl(var(--accent))'}}/>
                    <Bar dataKey="Atendimentos" name="Atendimentos no Dia" radius={[4, 4, 0, 0]}>
                         {workloadDistributionData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

       {/* --- EFICIÊNCIA POR HORÁRIO --- */}
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><BarChartIcon className="w-5 h-5 text-muted-foreground" /> Eficiência por Horário</CardTitle>
                <CardDescription>Percentual de ocupação em cada hora do dia de trabalho.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {efficiencyByHourData.map(item => (
                        <div key={item.hour}>
                            <p className="text-sm font-medium text-center mb-1">{item.hour}</p>
                            <Progress value={item.efficiency} />
                            <p className="text-xs text-muted-foreground text-center mt-1">{item.efficiency}%</p>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>

    </div>
  );
}
