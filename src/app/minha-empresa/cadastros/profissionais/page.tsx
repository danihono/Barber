import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CadastroProfissionaisPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Cadastro de Profissionais</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Gerencie o cadastro de profissionais aqui.</p>
                </CardContent>
            </Card>
        </div>
    );
}
