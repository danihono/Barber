import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BarChart, Block, Calendar } from "lucide-react";

export default function PortalDoBarbeiroPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8 space-y-6">
             <Card>
                <CardHeader>
                    <CardTitle className="text-3xl font-bold">Portal do Barbeiro</CardTitle>
                    <CardDescription>Bem-vindo! Aqui você gerencia sua agenda e acompanha seu desempenho.</CardDescription>
                </CardHeader>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle>Minha Agenda</CardTitle>
                        <Calendar className="w-6 h-6 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <p>Visualize seus próximos agendamentos.</p>
                    </CardContent>
                </Card>
                 <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle>Bloquear Horários</CardTitle>
                        <Block className="w-6 h-6 text-destructive" />
                    </CardHeader>
                    <CardContent>
                        <p>Marque seus intervalos ou horários indisponíveis.</p>
                    </CardContent>
                </Card>
                <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle>Meus Ganhos</CardTitle>
                        <BarChart className="w-6 h-6 text-green-600" />
                    </CardHeader>
                    <CardContent>
                        <p>Acompanhe suas comissões e faturamento.</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}