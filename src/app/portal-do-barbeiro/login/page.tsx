"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { Scissors } from "lucide-react";

export default function BarberLoginPage() {
    const router = useRouter();
    const { toast } = useToast();
    const { login, user } = useAuth();
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [loading, setLoading] = React.useState(false);

    const handleLogin = async () => {
        setLoading(true);
        try {
            await login(email, password);
            router.push("/portal-do-barbeiro");
        } catch (error: any) {
            let description = "Ocorreu um erro desconhecido.";
            if (error.code === 'auth/invalid-credential' || error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
                description = "E-mail ou senha inválidos. Por favor, verifique suas credenciais e tente novamente.";
            } else if (error.code === 'auth/invalid-email') {
                description = "O formato do e-mail é inválido.";
            }
            toast({
                variant: "destructive",
                title: "Falha no Login",
                description: description,
            });
            setLoading(false);
        }
    };
    
    // Redirect if user is already logged in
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
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                            id="email"
                            type="email"
                            placeholder="seu@email.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            disabled={loading}
                            required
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
                            disabled={loading}
                            required
                        />
                    </div>
                     <Button type="submit" className="w-full" onClick={handleLogin} disabled={loading}>
                        {loading ? 'Entrando...' : 'Entrar'}
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
