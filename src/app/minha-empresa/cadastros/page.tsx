import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function CadastrosEmpresaPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Cadastros</CardTitle>
                    <CardDescription>Gerencie os cadastros gerais da sua empresa selecionando uma das opções no menu lateral.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>Selecione uma opção como 'Clientes', 'Profissionais' ou 'Serviços' para começar.</p>
                </CardContent>
            </Card>
        </div>
    );
}
