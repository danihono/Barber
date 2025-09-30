"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Trophy, Clock, Star, Scissors } from "lucide-react";
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { barbers, appointments } from '@/lib/data';
import { isToday, parseISO, startOfWeek, endOfWeek, isWithinInterval, format, addDays } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import * as React from 'react';

// --- DADOS DE EXEMPLO (PLACEHOLDERS) ---

const getBarberImage = (name: string) => {
    if (name === 'Everton Carvalho') return "https://i.postimg.cc/RqbTZn2b/kling-20250805-Image-Reference-An-ultra-2024-0.png";
    if (name === 'Raimundo') return "https://i.postimg.cc/bdvTPRVt/kling-20250805-Image-Reference-An-ultra-r-2072-0.png";
    if (name === 'Eduardo') return "https://i.postimg.cc/F7dVdH4F/kling-20250805-Image-Reference-An-ultra-r-2070-0.png";
    return `https://placehold.co/100x100.png`;
}

const getTrophyColor = (rank: number) => {
    if (rank === 1) return "text-amber-400";
    if (rank === 2) return "text-slate-400";
    if (rank === 3) return "text-amber-600";
    return "text-muted-foreground";
}

export function ComparativoBarbeirosDashboard() {
    const todayAppointments = appointments.filter(a => isToday(parseISO(a.date)) && a.status === 'concluido');
    
    const rankingData = barbers.map(barber => {
        const barberAppointments = todayAppointments.filter(a => a.barberId === barber.id);
        const revenue = barberAppointments.reduce((sum, a) => sum + (a.amountPaid || 0), 0);
        return {
            name: barber.name,
            revenue: revenue,
            appointments: barberAppointments.length,
            image: getBarberImage(barber.name)
        }
    }).sort((a, b) => b.revenue - a.revenue)
      .map((d, i) => ({ ...d, rank: i + 1 }));
      
    const today = new Date();
    const startOfThisWeek = startOfWeek(today, { locale: ptBR });
    const endOfThisWeek = endOfWeek(today, { locale: ptBR });

    const weeklyAppointments = appointments.filter(a => {
        const appDate = parseISO(a.date);
        return isWithinInterval(appDate, { start: startOfThisWeek, end: endOfThisWeek }) && a.status === 'concluido';
    });
    
    const weeklyRevenueData = Array.from({length: 7}, (_, i) => {
        const day = addDays(startOfThisWeek, i);
        const dayStr = format(day, 'E', { locale: ptBR });
        
        let dailyData: { [key: string]: any } = { day: dayStr };
        
        barbers.forEach(barber => {
            const barberDayRevenue = weeklyAppointments
                .filter(a => a.barberId === barber.id && parseISO(a.date).toDateString() === day.toDateString())
                .reduce((sum, a) => sum + (a.amountPaid || 0), 0);
            dailyData[barber.name] = barberDayRevenue;
        });
        
        return dailyData;
    });

    const barberMetrics = barbers.map(barber => {
        const concludedApps = appointments.filter(a => a.barberId === barber.id && a.status === 'concluido');
        const avgTime = concludedApps.length > 0 ? concludedApps.reduce((sum, a) => sum + a.duration, 0) / concludedApps.length : 0;
        
        // Placeholder data, as it's not in the model
        const barberData:any = {
            'Everton Carvalho': { rating: 4.9, specialties: ['Corte Moderno', 'Platinado', 'Fade'] },
            'Raimundo': { rating: 4.8, specialties: ['Corte Clássico', 'Barba Terapia', 'Selagem'] },
            'Eduardo': { rating: 4.9, specialties: ['Pigmentação', 'Luzes', 'Navalhado'] },
        }
        
        return {
            name: barber.name,
            avgTime: avgTime,
            rating: barberData[barber.name]?.rating || 0,
            specialties: barberData[barber.name]?.specialties || [],
        };
    });


  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* --- RANKING DE PERFORMANCE HOJE --- */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Ranking de Performance (Hoje)</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Rank</TableHead>
                  <TableHead>Barbeiro</TableHead>
                  <TableHead className="text-right">Faturamento</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                 {rankingData.length > 0 ? rankingData.map((barber) => (
                  <TableRow key={barber.name}>
                    <TableCell>
                      <Trophy className={cn("w-5 h-5", getTrophyColor(barber.rank))} />
                    </TableCell>
                    <TableCell className="font-medium flex items-center gap-2">
                        <Image src={barber.image} alt={barber.name} width={24} height={24} className="rounded-full" data-ai-hint="man portrait"/>
                        {barber.name}
                    </TableCell>
                    <TableCell className="text-right">R$ {barber.revenue.toFixed(2)}</TableCell>
                  </TableRow>
                )) : (
                    <TableRow><TableCell colSpan={3} className="text-center h-24">Nenhum dado hoje.</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* --- COMPARATIVO FATURAMENTO 7 DIAS --- */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Comparativo de Faturamento (Últimos 7 Dias)</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyRevenueData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                <YAxis tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} tickFormatter={(value) => `R$${value}`} />
                <Tooltip
                    cursor={{fill: 'hsl(var(--accent))'}}
                    contentStyle={{
                        background: "hsl(var(--background))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "var(--radius)",
                    }}
                />
                <Legend />
                {barbers.map((barber, i) => (
                    <Bar key={barber.id} dataKey={barber.name} fill={`hsl(var(--chart-${i+1}))`} name={barber.name} radius={[4, 4, 0, 0]} />
                ))}
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

       {/* --- MÉTRICAS INDIVIDUAIS --- */}
       <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
          {barberMetrics.map(barber => (
            <Card key={barber.name}>
                <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                        <Image src={getBarberImage(barber.name)} alt={barber.name} width={40} height={40} className="rounded-full border-2 border-primary" data-ai-hint="man portrait"/>
                        {barber.name}
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between text-sm p-2 bg-muted/50 rounded-md">
                        <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-muted-foreground" />
                            <span>Tempo Médio Atendimento</span>
                        </div>
                        <span className="font-bold">{barber.avgTime.toFixed(0)} min</span>
                    </div>
                    <div className="flex items-center justify-between text-sm p-2 bg-muted/50 rounded-md">
                         <div className="flex items-center gap-2">
                            <Star className="w-4 h-4 text-muted-foreground" />
                            <span>Avaliação dos Clientes</span>
                        </div>
                        <div className="flex items-center gap-1 font-bold">
                            <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                            {barber.rating.toFixed(1)}
                        </div>
                    </div>
                     <div className="text-sm p-2 bg-muted/50 rounded-md">
                         <div className="flex items-center gap-2 mb-2">
                            <Scissors className="w-4 h-4 text-muted-foreground" />
                            <span>Especialidades</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {barber.specialties.map(spec => (
                                <Badge key={spec} variant="secondary">{spec}</Badge>
                            ))}
                        </div>
                    </div>
                </CardContent>
            </Card>
          ))}
      </div>
    </div>
  );
}
