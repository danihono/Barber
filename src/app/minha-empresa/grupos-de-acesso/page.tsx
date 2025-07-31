import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function GruposDeAcessoPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Grupos de Acesso</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Gerencie os grupos de acesso e permissões de usuários aqui.</p>
                </CardContent>
            </Card>
        </div>
    );
}
