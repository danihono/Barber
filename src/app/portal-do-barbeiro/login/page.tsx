"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Scissors } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

export default function BarberLoginPage() {
    const router = useRouter();
    const { user, loginWithBarberName, loading: authLoading } = useAuth();
    const { toast } = useToast();
    const [name, setName] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [loading, setLoading] = React.useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await loginWithBarberName(name, password);
            // The useEffect will handle the redirect
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : "Ocorreu um erro desconhecido.";
            toast({
                variant: "destructive",
                title: "Falha no Login",
                description: errorMessage,
            });
            setLoading(false);
        }
    };
    
    React.useEffect(() => {
        // Redirect if user is already logged in and auth is not loading anymore
        if (!authLoading && user) {
            router.push("/portal-do-barbeiro");
        }
    }, [user, authLoading, router]);

    // Don't render the form if we are still checking auth and a user might exist
    if (authLoading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-muted/40 p-4">
                <p>Verificando autenticação...</p>
            </div>
        );
    }


    return (
        <div className="flex min-h-screen items-center justify-center bg-muted/40 p-4">
            <Card className="w-full max-w-sm mx-auto">
                <CardHeader className="text-center">
                    <Scissors className="mx-auto h-12 w-12 text-primary" />
                    <CardTitle className="mt-4 text-2xl font-bold">Portal do Barbeiro</CardTitle>
                    <CardDescription>Acesse sua agenda e seus ganhos.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleLogin} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">Nome do Barbeiro</Label>
                            <Input 
                                id="name" 
                                placeholder="Digite seu nome" 
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required 
                                autoComplete="username"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="password">Senha</Label>
                            <Input 
                                id="password" 
                                type="password" 
                                placeholder="Sua senha"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required 
                                autoComplete="current-password"
                            />
                        </div>
                        <Button type="submit" className="w-full" disabled={loading || !name || !password}>
                            {loading ? 'Entrando...' : 'Entrar'}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
