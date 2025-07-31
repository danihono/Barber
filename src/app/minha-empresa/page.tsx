import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function MinhaEmpresaPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Minha Empresa</CardTitle>
                    <CardDescription>Gerencie as informações e configurações da sua empresa aqui. Selecione uma opção no menu lateral.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>Selecione uma opção como 'Dados', 'Estoque' ou 'Configurações' para começar.</p>
                </CardContent>
            </Card>
        </div>
    );
}
