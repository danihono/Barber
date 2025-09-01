"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Trophy, Clock, Star, Scissors } from "lucide-react";
import { cn } from '@/lib/utils';
import Image from 'next/image';

// --- DADOS DE EXEMPLO (PLACEHOLDERS) ---

const getBarberImage = (name: string) => {
    if (name === 'Everton') return "https://i.postimg.cc/RqbTZn2b/kling-20250805-Image-Reference-An-ultra-2024-0.png";
    if (name === 'Raimundo') return "https://i.postimg.cc/bdvTPRVt/kling-20250805-Image-Reference-An-ultra-r-2072-0.png";
    if (name === 'Eduardo') return "https://i.postimg.cc/F7dVdH4F/kling-20250805-Image-Reference-An-ultra-r-2070-0.png";
    return `https://placehold.co/100x100.png`;
}

const rankingData = [
  { rank: 1, name: 'Everton', revenue: 480.00, appointments: 6, image: getBarberImage('Everton') },
  { rank: 2, name: 'Raimundo', revenue: 440.00, appointments: 6, image: getBarberImage('Raimundo') },
  { rank: 3, name: 'Eduardo', revenue: 425.50, appointments: 6, image: getBarberImage('Eduardo') },
];

const weeklyRevenueData = [
  { day: 'Seg', Everton: 300, Eduardo: 250, Raimundo: 280 },
  { day: 'Ter', Everton: 350, Eduardo: 300, Raimundo: 320 },
  { day: 'Qua', Everton: 480, Eduardo: 425, Raimundo: 440 },
  { day: 'Qui', Everton: 450, Eduardo: 400, Raimundo: 410 },
  { day: 'Sex', Everton: 600, Eduardo: 550, Raimundo: 580 },
  { day: 'Sáb', Everton: 750, Eduardo: 700, Raimundo: 720 },
  { day: 'Dom', Everton: 150, Eduardo: 100, Raimundo: 120 },
];

const barberMetrics = [
    { name: 'Everton', avgTime: 40, rating: 4.9, specialties: ['Corte Moderno', 'Platinado', 'Fade'] },
    { name: 'Raimundo', avgTime: 45, rating: 4.8, specialties: ['Corte Clássico', 'Barba Terapia', 'Selagem'] },
    { name: 'Eduardo', avgTime: 42, rating: 4.9, specialties: ['Pigmentação', 'Luzes', 'Navalhado'] },
];

const getTrophyColor = (rank: number) => {
    if (rank === 1) return "text-amber-400";
    if (rank === 2) return "text-slate-400";
    if (rank === 3) return "text-amber-600";
    return "text-muted-foreground";
}

export function ComparativoBarbeirosDashboard() {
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
                {rankingData.map((barber) => (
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
                ))}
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
                <Bar dataKey="Everton" fill="hsl(var(--chart-1))" name="Everton" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Eduardo" fill="hsl(var(--chart-2))" name="Eduardo" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Raimundo" fill="hsl(var(--chart-3))" name="Raimundo" radius={[4, 4, 0, 0]} />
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
                        <span className="font-bold">{barber.avgTime} min</span>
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
