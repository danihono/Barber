"use client"
import * as React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Ban, Calendar, User, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { ScheduleView } from "@/components/schedule-view";
import { barbers } from "@/lib/data";

export default function PortalDoBarbeiroPage() {
    const router = useRouter();
    const [barberName, setBarberName] = React.useState<string | null>(null);
    const [barberId, setBarberId] = React.useState<string | null>(null);

    React.useEffect(() => {
        const storedName = localStorage.getItem("barber_name");
        if (storedName) {
            const barber = barbers.find(b => b.name.toLowerCase() === storedName.toLowerCase());
            if (barber) {
                setBarberName(barber.name);
                setBarberId(barber.id);
            } else {
                router.push('/portal-do-barbeiro/login');
            }
        } else {
            // Redirect to login if no barber is "logged in"
             router.push('/portal-do-barbeiro/login');
        }
    }, [router]);
    
    const handleLogout = () => {
        localStorage.removeItem("barber_name");
        router.push('/portal-do-barbeiro/login');
    };

    if (!barberName || !barberId) {
        return (
             <div className="flex min-h-screen items-center justify-center">
                <p>Redirecionando para o login...</p>
            </div>
        )
    }

    return (
        <div className="p-4 sm:p-6 lg:p-8 space-y-6">
             <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle className="text-3xl font-bold flex items-center gap-2">
                           <User className="w-8 h-8" /> Bem-vindo, {barberName}!
                        </CardTitle>
                        <CardDescription>Aqui você gerencia sua agenda e acompanha seu desempenho.</CardDescription>
                    </div>
                     <Button variant="outline" onClick={handleLogout}>
                        <LogOut className="mr-2 h-4 w-4" />
                        Sair
                    </Button>
                </CardHeader>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle>Bloquear Horários</CardTitle>
                        <Ban className="w-6 h-6 text-destructive" />
                    </CardHeader>
                    <CardContent>
                        <p>Clique em um horário vago na agenda para bloquear.</p>
                    </CardContent>
                </Card>
                <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle>Meus Ganhos</CardTitle>
                        <BarChart className="w-6 h-6 text-green-600" />
                    </CardHeader>
                    <CardContent>
                        <p>Acompanhe suas comissões e faturamento.</p>
                        <Button className="mt-4 w-full" variant="secondary">Calcular Ganhos</Button>
                    </CardContent>
                </Card>
            </div>

            <div>
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><Calendar/> Minha Agenda</h2>
                <ScheduleView viewMode="barber" barberId={barberId} />
            </div>
        </div>
    );
}
