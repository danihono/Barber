"use client";

import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell, AreaChart, Area } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DashboardStatCard } from "@/components/dashboard-stat-card";
import { Users, Clock, PieChart as PieChartIcon, BarChart as BarChartIcon, CalendarClock, BatteryCharging, TrendingUp, Calendar, Watch, Lightbulb, TrendingDown, Flame, Target } from "lucide-react";
import { cn } from '@/lib/utils';
import { Progress } from './ui/progress';
import { appointments, barbers } from '@/lib/data';
import { startOfWeek, endOfWeek, addDays, parseISO, isWithinInterval, getHours, format, subDays } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export function AnaliseSemanalDashboard() {
    const today = new Date();
    const startOfThisWeek = startOfWeek(today, { locale: ptBR });
    const endOfThisWeek = endOfWeek(today, { locale: ptBR });
    const startOfLastWeek = subDays(startOfThisWeek, 7);
    const endOfLastWeek = subDays(endOfThisWeek, 7);

    const weeklyAppointments = appointments.filter(a => {
        const appDate = parseISO(a.date);
        return isWithinInterval(appDate, { start: startOfThisWeek, end: endOfThisWeek }) && a.status === 'concluido';
    });

    const lastWeeklyAppointments = appointments.filter(a => {
        const appDate = parseISO(a.date);
        return isWithinInterval(appDate, { start: startOfLastWeek, end: endOfLastWeek }) && a.status === 'concluido';
    });

    const dailyData = Array.from({ length: 7 }).map((_, i) => {
        const day = addDays(startOfThisWeek, i);
        const dayAppointments = weeklyAppointments.filter(a => parseISO(a.date).toDateString() === day.toDateString());
        return {
            day: format(day, 'EEEE', { locale: ptBR }),
            revenue: dayAppointments.reduce((sum, a) => sum + (a.amountPaid || 0), 0),
            appointments: dayAppointments.length,
        };
    });

    const weeklyPerformanceData = Array.from({ length: 7 }).map((_, i) => {
        const day = addDays(startOfThisWeek, i);
        const dayStr = format(day, 'E', { locale: ptBR });
        let performance: { [key: string]: any } = { day: dayStr };
        barbers.forEach(barber => {
            performance[barber.name] = weeklyAppointments
                .filter(a => a.barberId === barber.id && parseISO(a.date).toDateString() === day.toDateString())
                .reduce((sum, a) => sum + (a.amountPaid || 0), 0);
        });
        return performance;
    });

    const comparisonData = Array.from({ length: 7 }).map((_, i) => {
        const dayCurrentWeek = addDays(startOfThisWeek, i);
        const dayLastWeek = addDays(startOfLastWeek, i);
        const dayStr = format(dayCurrentWeek, 'E', { locale: ptBR });

        const revenueThisWeek = weeklyAppointments
            .filter(a => parseISO(a.date).toDateString() === dayCurrentWeek.toDateString())
            .reduce((sum, a) => sum + (a.amountPaid || 0), 0);
        
        const revenueLastWeek = lastWeeklyAppointments
            .filter(a => parseISO(a.date).toDateString() === dayLastWeek.toDateString())
            .reduce((sum, a) => sum + (a.amountPaid || 0), 0);

        return {
            day: dayStr,
            'Esta Semana': revenueThisWeek,
            'Semana Anterior': revenueLastWeek,
        };
    });

    const scheduleDistributionData = Array.from({ length: 6 }).map((_, i) => {
        const startHour = 8 + i * 2;
        const endHour = startHour + 2;
        const slot = `${startHour}h-${endHour}h`;
        const count = weeklyAppointments.filter(a => {
            const hour = getHours(parseISO(`${a.date}T${a.time}`));
            return hour >= startHour && hour < endHour;
        }).length;
        return { slot, Atendimentos: count };
    });

    const efficiencyByDayData = Array.from({ length: 7 }).map((_, i) => {
        const day = addDays(startOfThisWeek, i);
        const dayStr = format(day, 'E', { locale: ptBR });
        const dayAppointments = weeklyAppointments.filter(a => parseISO(a.date).toDateString() === day.toDateString());
        const productiveMinutes = dayAppointments.reduce((sum, a) => sum + a.duration, 0);
        const workingMinutes = barbers.length * (20 - 9) * 60;
        const efficiency = workingMinutes > 0 ? (productiveMinutes / workingMinutes) * 100 : 0;
        return { day: dayStr, Eficiência: efficiency > 100 ? 100 : efficiency };
    });

    const bestDay = dailyData.reduce((max, current) => current.revenue > max.revenue ? current : max, { revenue: -1, day: 'N/A' });
    const worstDay = dailyData.reduce((min, current) => current.revenue < min.revenue ? current : min, { revenue: Infinity, day: 'N/A' });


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
                <YAxis tick={{ fontSize: 12 }} tickFormatter={(value) => `${value.toFixed(0)}%`} domain={[0, 100]} />
                <Tooltip formatter={(value: number) => `${value.toFixed(1)}%`} />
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
                 {barbers.map((barber, i) => (
                    <Bar key={barber.id} dataKey={barber.name} stackId="a" fill={`hsl(var(--chart-${i+1}))`} name={barber.name} />
                 ))}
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
                    <YAxis tick={{ fontSize: 12 }} allowDecimals={false} />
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
                {bestDay.day !== 'N/A' && (
                    <div className="flex items-start gap-4 p-4 bg-muted/50 rounded-lg">
                        <TrendingUp className="w-5 h-5 text-green-500 mt-1" />
                        <div>
                            <h4 className="font-semibold">Melhor Dia</h4>
                            <p className="text-sm text-muted-foreground">{bestDay.day} foi o dia de maior faturamento com R$ {bestDay.revenue.toFixed(2)}. Considere expandir horários neste dia.</p>
                        </div>
                    </div>
                )}
                 {worstDay.day !== 'N/A' && worstDay.revenue < Infinity && (
                    <div className="flex items-start gap-4 p-4 bg-muted/50 rounded-lg">
                        <TrendingDown className="w-5 h-5 text-red-500 mt-1" />
                        <div>
                            <h4 className="font-semibold">Oportunidade</h4>
                            <p className="text-sm text-muted-foreground">{worstDay.day} teve o menor movimento. Promoções especiais ou fechamento para descanso podem ser opções.</p>
                        </div>
                    </div>
                )}
                 <div className="flex items-start gap-4 p-4 bg-muted/50 rounded-lg">
                    <Flame className="w-5 h-5 text-blue-500 mt-1" />
                    <div>
                        <h4 className="font-semibold">Tendência de Eficiência</h4>
                        <p className="text-sm text-muted-foreground">A eficiência cresce consistentemente ao longo da semana. Avalie a carga de trabalho para evitar burnout no pico.</p>
                    </div>
                </div>
            </CardContent>
       </Card>

    </div>
  );
}
