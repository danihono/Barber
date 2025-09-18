"use client";

import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DashboardStatCard } from "@/components/dashboard-stat-card";
import { Users, Clock, PieChart as PieChartIcon, BarChart as BarChartIcon, CalendarClock, BatteryCharging, TrendingUp } from "lucide-react";
import { cn } from '@/lib/utils';
import { Progress } from './ui/progress';
import { appointments, barbers } from '@/lib/data';
import { isToday, parseISO, startOfWeek, endOfWeek, isWithinInterval, getHours } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import * as React from 'react';

export function AlocacaoEficienciaDashboard() {
    // --- DYNAMIC CALCULATIONS ---

    const todayAppointments = appointments.filter(a => isToday(parseISO(a.date)) && (a.status === 'concluido' || a.status === 'bloqueado'));
    const totalWorkingMinutes = barbers.length * (20 - 9) * 60; // 9am to 8pm
    const totalProductiveMinutes = todayAppointments.reduce((sum, a) => sum + a.duration, 0);
    const productiveVsIdleRate = totalWorkingMinutes > 0 ? (totalProductiveMinutes / totalWorkingMinutes) * 100 : 0;

    const today = new Date();
    const startOfThisWeek = startOfWeek(today, { locale: ptBR });
    const endOfThisWeek = endOfWeek(today, { locale: ptBR });
    const weeklyWorkingMinutes = totalWorkingMinutes * 7;
    const weeklyProductiveMinutes = appointments
        .filter(a => {
            const appDate = parseISO(a.date);
            return isWithinInterval(appDate, { start: startOfThisWeek, end: endOfThisWeek }) && (a.status === 'concluido' || a.status === 'bloqueado');
        })
        .reduce((sum, a) => sum + a.duration, 0);
    const weeklyOcupationRate = weeklyWorkingMinutes > 0 ? (weeklyProductiveMinutes / weeklyWorkingMinutes) * 100 : 0;

    const timeAllocationData = barbers.map((barber, index) => {
        const barberProductiveMinutes = todayAppointments
            .filter(a => a.barberId === barber.id)
            .reduce((sum, a) => sum + a.duration, 0);
        return {
            name: barber.name,
            value: barberProductiveMinutes,
            fill: `hsl(var(--chart-${index + 1}))`
        };
    }).filter(d => d.value > 0);

    const efficiencyByPeriodData = [
        { name: 'Manhã', start: 9, end: 12 },
        { name: 'Tarde', start: 12, end: 18 },
        { name: 'Noite', start: 18, end: 20 },
    ].map((period, index) => {
        const periodAppointments = todayAppointments.filter(a => {
            const hour = getHours(parseISO(`${a.date}T${a.time}`));
            return hour >= period.start && hour < period.end;
        });
        const periodProductiveMinutes = periodAppointments.reduce((sum, a) => sum + a.duration, 0);
        const periodWorkingMinutes = barbers.length * (period.end - period.start) * 60;
        const eficiencia = periodWorkingMinutes > 0 ? (periodProductiveMinutes / periodWorkingMinutes) * 100 : 0;
        return {
            name: period.name,
            Eficiência: eficiencia,
            fill: `hsl(var(--chart-${index + 1}))`
        };
    });

    const workloadDistributionData = barbers.map((barber, index) => ({
        name: barber.name,
        Atendimentos: todayAppointments.filter(a => a.barberId === barber.id).length,
        fill: `hsl(var(--chart-${index + 1}))`
    }));

    const efficiencyByHourData = Array.from({ length: 11 }, (_, i) => i + 9).map(hour => {
        const hourAppointments = todayAppointments.filter(a => getHours(parseISO(`${a.date}T${a.time}`)) === hour);
        const productiveMinutes = hourAppointments.reduce((sum, a) => sum + a.duration, 0);
        const workingMinutes = barbers.length * 60;
        const efficiency = workingMinutes > 0 ? (productiveMinutes / workingMinutes) * 100 : 0;
        return {
            hour: `${hour.toString().padStart(2, '0')}:00`,
            efficiency: efficiency > 100 ? 100 : efficiency, // Cap at 100%
        };
    });

    const peakEfficiencyHour = efficiencyByHourData.reduce((max, current) => current.efficiency > max.efficiency ? current : max, { hour: "N/A", efficiency: 0 }).hour;

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <DashboardStatCard title="Tempo Ocioso vs Produtivo" value={`${productiveVsIdleRate.toFixed(1)}%`} icon={BatteryCharging} description="Percentual do tempo em atendimento" />
        <DashboardStatCard title="Taxa de Ocupação Semanal" value={`${weeklyOcupationRate.toFixed(1)}%`} icon={TrendingUp} description="Média de ocupação nos últimos 7 dias" />
        <DashboardStatCard title="Horário de Pico de Eficiência" value={peakEfficiencyHour} icon={Clock} description="Horário com maior produtividade" />
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* --- ALOCAÇÃO DE TEMPO POR BARBEIRO --- */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><PieChartIcon className="w-5 h-5 text-muted-foreground" /> Alocação de Tempo por Barbeiro</CardTitle>
          </CardHeader>
          <CardContent className="h-[250px] flex items-center justify-center">
            {timeAllocationData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie data={timeAllocationData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                        {timeAllocationData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.fill} />)}
                    </Pie>
                    <Tooltip formatter={(value: number) => `${value} min`} />
                    <Legend />
                </PieChart>
                </ResponsiveContainer>
            ) : (<p className="text-muted-foreground text-sm">Nenhum dado hoje.</p>)}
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
                <XAxis type="number" tick={{ fontSize: 12 }} domain={[0, 100]} tickFormatter={(value) => `${value}%`} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 12 }} />
                <Tooltip cursor={{fill: 'hsl(var(--accent))'}} formatter={(value: number) => `${value.toFixed(1)}%`} />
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
                    <YAxis tick={{ fontSize: 12 }} allowDecimals={false} />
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
                            <p className="text-xs text-muted-foreground text-center mt-1">{item.efficiency.toFixed(1)}%</p>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>

    </div>
  );
}
