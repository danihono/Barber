"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CheckCircle, Edit, Flag, Target, TrendingUp, Users } from "lucide-react";
import Image from "next/image";
import { appointments, barbers, contracts, customers } from "@/lib/data";
import { getMonth, getYear, isThisMonth, parseISO, subMonths } from "date-fns";

const getBarberImage = (name: string) => {
    if (name === 'Everton Carvalho') return "https://i.postimg.cc/RqbTZn2b/kling-20250805-Image-Reference-An-ultra-2024-0.png";
    if (name === 'Raimundo') return "https://i.postimg.cc/bdvTPRVt/kling-20250805-Image-Reference-An-ultra-r-2072-0.png";
    if (name === 'Eduardo') return "https://i.postimg.cc/F7dVdH4F/kling-20250805-Image-Reference-An-ultra-r-2070-0.png";
    return `https://placehold.co/100x100.png`;
}

export function MetasObjetivosDashboard() {
  const now = new Date();
  
  // Goals (can be moved to a config file)
  const GOALS = {
      dailyRevenue: 1500,
      weeklyRevenue: 9000,
      monthlyRevenue: 36000,
      annualRevenue: 432000,
      monthlyNewCustomers: 60,
      monthlyPlanSales: 15,
      barberMonthlyRevenue: 6000,
      barberRating: 4.8,
      barberAttendance: 98,
  }

  // --- DYNAMIC CALCULATIONS ---
  
  const thisMonthAppointments = appointments.filter(a => a.status === 'concluido' && isThisMonth(parseISO(a.date)));
  const thisMonthRevenue = thisMonthAppointments.reduce((sum, a) => sum + (a.amountPaid || 0), 0);
  
  const thisMonthNewCustomers = customers.filter(c => c.registrationDate && isThisMonth(parseISO(c.registrationDate))).length;
  
  const thisMonthPlanSales = contracts.filter(c => isThisMonth(parseISO(c.transactionDate))).length;

  const monthlyGoals = {
      revenue: { current: thisMonthRevenue, goal: GOALS.monthlyRevenue },
      newCustomers: { current: thisMonthNewCustomers, goal: GOALS.monthlyNewCustomers },
      planSales: { current: thisMonthPlanSales, goal: GOALS.monthlyPlanSales },
  };

  const barberGoals = barbers.map(barber => {
    const barberApps = thisMonthAppointments.filter(a => a.barberId === barber.id);
    const revenue = barberApps.reduce((sum, a) => sum + (a.amountPaid || 0), 0);

    // Placeholder data
    const barberData:any = {
        'Everton Carvalho': { rating: 4.9, attendance: 98 },
        'Eduardo': { rating: 4.9, attendance: 99 },
        'Raimundo': { rating: 4.8, attendance: 97 },
    }
    
    return {
        name: barber.name,
        image: getBarberImage(barber.name),
        revenue: { current: revenue, goal: GOALS.barberMonthlyRevenue },
        ratingGoal: barberData[barber.name]?.rating || 0,
        attendanceGoal: barberData[barber.name]?.attendance || 0,
    }
  });
  
  const getHistoricProgress = (monthsAgo: number) => {
    const targetMonth = getMonth(subMonths(now, monthsAgo));
    const targetYear = getYear(subMonths(now, monthsAgo));

    const monthAppointments = appointments.filter(a => a.status === 'concluido' && getMonth(parseISO(a.date)) === targetMonth && getYear(parseISO(a.date)) === targetYear);
    const revenue = monthAppointments.reduce((sum, a) => sum + (a.amountPaid || 0), 0);

    const newCustomers = customers.filter(c => c.registrationDate && getMonth(parseISO(c.registrationDate)) === targetMonth && getYear(parseISO(c.registrationDate)) === targetYear).length;
    
    const planSales = contracts.filter(c => getMonth(parseISO(c.transactionDate)) === targetMonth && getYear(parseISO(c.transactionDate)) === targetYear).length;

    return {
        revenue: GOALS.monthlyRevenue > 0 ? (revenue / GOALS.monthlyRevenue * 100).toFixed(0) + '%' : '0%',
        newCustomers: GOALS.monthlyNewCustomers > 0 ? (newCustomers / GOALS.monthlyNewCustomers * 100).toFixed(0) + '%' : '0%',
        planSales: GOALS.monthlyPlanSales > 0 ? (planSales / GOALS.monthlyPlanSales * 100).toFixed(0) + '%' : '0%',
    }
  };
  
  const history = [
    { period: "Mês Anterior", ...getHistoricProgress(1) },
    { period: "2 Meses Atrás", ...getHistoricProgress(2) },
  ];

  const annualProjection = thisMonthRevenue > 0 ? (thisMonthRevenue / (now.getDate() / 30.44)) * 12 : 0; // Simple projection

  return (
    <div className="space-y-6">
      {/* --- DEFINIÇÃO DE METAS --- */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Definição de Metas</CardTitle>
            <CardDescription>Visualize e edite as metas principais do negócio.</CardDescription>
          </div>
          <Button variant="outline"><Edit className="mr-2 h-4 w-4" /> Editar Metas</Button>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="p-4 bg-muted/50 rounded-lg">
            <p className="text-sm font-medium text-muted-foreground">Meta Diária (Faturamento)</p>
            <p className="text-2xl font-bold">R$ {GOALS.dailyRevenue.toFixed(2)}</p>
          </div>
           <div className="p-4 bg-muted/50 rounded-lg">
            <p className="text-sm font-medium text-muted-foreground">Meta Semanal (Faturamento)</p>
            <p className="text-2xl font-bold">R$ {GOALS.weeklyRevenue.toFixed(2)}</p>
          </div>
           <div className="p-4 bg-muted/50 rounded-lg">
            <p className="text-sm font-medium text-muted-foreground">Meta Mensal (Faturamento)</p>
            <p className="text-2xl font-bold">R$ {GOALS.monthlyRevenue.toFixed(2)}</p>
          </div>
           <div className="p-4 bg-muted/50 rounded-lg">
            <p className="text-sm font-medium text-muted-foreground">Meta Anual (Faturamento)</p>
            <p className="text-2xl font-bold">R$ {GOALS.annualRevenue.toFixed(2)}</p>
          </div>
        </CardContent>
      </Card>

      {/* --- PROGRESSO MENSAL --- */}
      <Card>
        <CardHeader>
            <CardTitle className="flex items-center gap-2"><Flag className="w-5 h-5 text-muted-foreground"/> Progresso das Metas Mensais</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
            <div>
                <div className="flex justify-between items-end mb-1">
                    <span className="font-semibold">Faturamento</span>
                    <span className="text-sm text-muted-foreground">
                        {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(monthlyGoals.revenue.current)} / {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(monthlyGoals.revenue.goal)}
                    </span>
                </div>
                <Progress value={(monthlyGoals.revenue.current / monthlyGoals.revenue.goal) * 100} />
            </div>
             <div>
                <div className="flex justify-between items-end mb-1">
                    <span className="font-semibold">Novos Clientes</span>
                    <span className="text-sm text-muted-foreground">{monthlyGoals.newCustomers.current} / {monthlyGoals.newCustomers.goal}</span>
                </div>
                <Progress value={(monthlyGoals.newCustomers.current / monthlyGoals.newCustomers.goal) * 100} />
            </div>
             <div>
                <div className="flex justify-between items-end mb-1">
                    <span className="font-semibold">Venda de Planos</span>
                    <span className="text-sm text-muted-foreground">{monthlyGoals.planSales.current} / {monthlyGoals.planSales.goal}</span>
                </div>
                <Progress value={(monthlyGoals.planSales.current / monthlyGoals.planSales.goal) * 100} />
            </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
         {/* --- PROJEÇÃO ANUAL --- */}
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><TrendingUp className="w-5 h-5 text-muted-foreground"/> Projeção Anual</CardTitle>
                <CardDescription>Estimativa com base no desempenho atual.</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-3xl font-bold text-green-600">{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(annualProjection)}</p>
                <p className="text-sm text-muted-foreground">Uma projeção de <span className="font-bold text-green-600">{GOALS.annualRevenue > 0 ? (annualProjection / GOALS.annualRevenue * 100).toFixed(1) : 0}%</span> da meta anual.</p>
            </CardContent>
        </Card>
        {/* --- HISTÓRICO DE ATINGIMENTO --- */}
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-muted-foreground"/> Histórico de Atingimento</CardTitle>
                <CardDescription>Performance dos meses anteriores.</CardDescription>
            </CardHeader>
             <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Período</TableHead>
                            <TableHead>Faturamento</TableHead>
                            <TableHead>Novos Clientes</TableHead>
                            <TableHead>Planos</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {history.map(item => (
                            <TableRow key={item.period}>
                                <TableCell>{item.period}</TableCell>
                                <TableCell className="font-medium text-green-600">{item.revenue}</TableCell>
                                <TableCell className="font-medium text-green-600">{item.newCustomers}</TableCell>
                                <TableCell className="font-medium text-green-600">{item.planSales}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
      </div>

       {/* --- METAS POR BARBEIRO --- */}
      <Card>
        <CardHeader>
            <CardTitle className="flex items-center gap-2"><Users className="w-5 h-5 text-muted-foreground"/> Metas por Barbeiro (Mês)</CardTitle>
            <CardDescription>Acompanhe a performance individual da equipe.</CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Barbeiro</TableHead>
                        <TableHead>Progresso Faturamento</TableHead>
                        <TableHead>Avaliação (Meta)</TableHead>
                        <TableHead>Frequência (Meta)</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {barberGoals.map(barber => (
                        <TableRow key={barber.name}>
                            <TableCell className="font-medium flex items-center gap-2">
                                <Image src={barber.image} alt={barber.name} width={24} height={24} className="rounded-full" data-ai-hint="man portrait"/>
                                {barber.name}
                            </TableCell>
                            <TableCell>
                                <div className="flex flex-col">
                                    <Progress value={(barber.revenue.current / barber.revenue.goal) * 100} className="h-2 mb-1"/>
                                    <span className="text-xs text-muted-foreground">{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(barber.revenue.current)} / {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(barber.revenue.goal)}</span>
                                </div>
                            </TableCell>
                            <TableCell>{barber.ratingGoal.toFixed(1)} estrelas</TableCell>
                            <TableCell>{barber.attendanceGoal}%</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
      </Card>
    </div>
  );
}
