"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { Scissors } from "lucide-react";

export default function BarberLoginPage() {
    const router = useRouter();
    const { user } = useAuth();
    const [loading, setLoading] = React.useState(false);

    const handleLogin = () => {
        setLoading(true);
        router.push("/portal-do-barbeiro");
    };
    
    // Redirect if user is already logged in (for when auth is re-enabled)
    React.useEffect(() => {
        if(user) {
            router.push("/portal-do-barbeiro");
        }
    }, [user, router]);

    return (
        <div className="flex min-h-screen items-center justify-center bg-muted/40 p-4">
            <Card className="w-full max-w-sm">
                <CardHeader className="text-center">
                    <Scissors className="mx-auto h-12 w-12 text-primary" />
                    <CardTitle className="mt-4 text-2xl font-bold">Portal do Barbeiro</CardTitle>
                    <CardDescription>Acesse sua agenda e seus ganhos.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                     <Button type="submit" className="w-full" onClick={handleLogin} disabled={loading}>
                        {loading ? 'Entrando...' : 'Entrar no Portal'}
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
