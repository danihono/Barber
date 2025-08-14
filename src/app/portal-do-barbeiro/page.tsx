"use client"
import * as React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Ban, Calendar, User, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { ScheduleView } from "@/components/schedule-view";
import { barbers } from "@/lib/data";
import { useAuth } from "@/hooks/use-auth";
import { Skeleton } from "@/components/ui/skeleton";

export default function PortalDoBarbeiroPage() {
    const router = useRouter();
    const { user, logout, loading } = useAuth(); 
    const [barberId, setBarberId] = React.useState<string | null>(null);

    React.useEffect(() => {
        if (!loading && !user) {
            router.push('/portal-do-barbeiro/login');
        } else if (user && user.displayName) {
            const barber = barbers.find(b => b.name.toLowerCase() === user.displayName!.toLowerCase());
            if (barber) {
                setBarberId(barber.id);
            } else {
                // This might happen briefly if sessionStorage is cleared and auth state is resetting
                console.warn(`Barber "${user.displayName}" not found in data list.`);
                // If not found, maybe redirect to login as a fallback
                logout().finally(() => router.push('/portal-do-barbeiro/login'));
            }
        }
    }, [user, loading, router, logout]);
    
    
    const handleLogout = async () => {
        await logout();
        router.push('/portal-do-barbeiro/login');
    };
    

    if (loading || !user || !barberId) { 
        return (
             <div className="p-4 sm:p-6 lg:p-8 space-y-6">
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                         <div className="space-y-2">
                            <Skeleton className="h-8 w-48" />
                            <Skeleton className="h-4 w-64" />
                        </div>
                        <Skeleton className="h-10 w-20" />
                    </CardHeader>
                </Card>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card><CardContent className="p-6"><Skeleton className="h-24 w-full" /></CardContent></Card>
                    <Card><CardContent className="p-6"><Skeleton className="h-24 w-full" /></CardContent></Card>
                </div>
                 <div>
                    <Skeleton className="h-8 w-1/4 mb-4" />
                    <Card><CardContent className="p-6"><Skeleton className="h-96 w-full" /></CardContent></Card>
                </div>
            </div>
        )
    }
    
    const barberName = user?.displayName || 'Barbeiro';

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
                     <Button variant="outline" onClick={handleLogout}><LogOut className="mr-2 h-4 w-4"/>Sair</Button>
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
                {barberId ? (
                    <ScheduleView viewMode="barber" barberId={barberId} />
                ) : (
                    <Card>
                        <CardContent className="p-6 text-center text-muted-foreground">
                            Não foi possível carregar a agenda. O nome de exibição do usuário não corresponde a nenhum barbeiro cadastrado.
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    );
}
