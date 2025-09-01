"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CheckCircle, Edit, Flag, Target, TrendingUp, Users } from "lucide-react";
import Image from "next/image";

// --- DADOS DE EXEMPLO (PLACEHOLDERS) ---

const monthlyGoals = {
    revenue: { current: 18540.50, goal: 25000 },
    newCustomers: { current: 42, goal: 60 },
    planSales: { current: 8, goal: 15 },
};

const barberGoals = [
    { name: 'Everton', image: "https://i.postimg.cc/RqbTZn2b/kling-20250805-Image-Reference-An-ultra-2024-0.png", revenue: { current: 4800, goal: 6000 }, ratingGoal: 4.9, attendanceGoal: 98 },
    { name: 'Eduardo', image: "https://i.postimg.cc/F7dVdH4F/kling-20250805-Image-Reference-An-ultra-r-2070-0.png", revenue: { current: 4250, goal: 5800 }, ratingGoal: 4.9, attendanceGoal: 99 },
    { name: 'Raimundo', image: "https://i.postimg.cc/bdvTPRVt/kling-20250805-Image-Reference-An-ultra-r-2072-0.png", revenue: { current: 4400, goal: 5800 }, ratingGoal: 4.8, attendanceGoal: 97 },
];

const history = [
    { period: "Mês Anterior", revenue: "105%", newCustomers: "98%", planSales: "110%" },
    { period: "2 Meses Atrás", revenue: "102%", newCustomers: "105%", planSales: "100%" },
];

export function MetasObjetivosDashboard() {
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
            <p className="text-2xl font-bold">R$ 1.500</p>
          </div>
           <div className="p-4 bg-muted/50 rounded-lg">
            <p className="text-sm font-medium text-muted-foreground">Meta Semanal (Faturamento)</p>
            <p className="text-2xl font-bold">R$ 9.000</p>
          </div>
           <div className="p-4 bg-muted/50 rounded-lg">
            <p className="text-sm font-medium text-muted-foreground">Meta Mensal (Faturamento)</p>
            <p className="text-2xl font-bold">R$ 36.000</p>
          </div>
           <div className="p-4 bg-muted/50 rounded-lg">
            <p className="text-sm font-medium text-muted-foreground">Meta Anual (Faturamento)</p>
            <p className="text-2xl font-bold">R$ 432.000</p>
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
                <p className="text-3xl font-bold text-green-600">R$ 451.250,00</p>
                <p className="text-sm text-muted-foreground">Uma projeção de <span className="font-bold text-green-600">104%</span> da meta anual.</p>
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
                        <TableHead>Meta Avaliação</TableHead>
                        <TableHead>Meta Frequência</TableHead>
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
