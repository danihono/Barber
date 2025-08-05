"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { barbers } from "@/lib/data";
import { Scissors } from "lucide-react";

export default function BarberLoginPage() {
    const router = useRouter();
    const { toast } = useToast();
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");

    const handleLogin = () => {
        // Mock authentication
        const barberExists = barbers.some(b => b.name.toLowerCase() === email.toLowerCase());

        if (barberExists && password) {
            // In a real app, you'd set a session/token
            // For now, we'll just redirect, assuming login is for 'Everton'
            // to show a populated schedule.
            localStorage.setItem("barber_name", email);
            router.push("/portal-do-barbeiro");
        } else {
            toast({
                variant: "destructive",
                title: "Falha no Login",
                description: "Nome de usuário ou senha inválidos. Tente usar 'Everton', 'Eduardo' ou 'Raimundo'.",
            });
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-muted/40 p-4">
            <Card className="w-full max-w-sm">
                <CardHeader className="text-center">
                    <Scissors className="mx-auto h-12 w-12 text-primary" />
                    <CardTitle className="mt-4 text-2xl font-bold">Portal do Barbeiro</CardTitle>
                    <CardDescription>Acesse sua agenda e seus ganhos.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="email">Usuário</Label>
                        <Input
                            id="email"
                            type="text"
                            placeholder="Digite seu nome (Ex: Everton)"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password">Senha</Label>
                        <Input
                            id="password"
                            type="password"
                            placeholder="Qualquer senha"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                     <Button type="submit" className="w-full" onClick={handleLogin}>
                        Entrar
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
