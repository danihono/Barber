import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CadastrarClientesPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Cadastrar Cliente</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Formulário para cadastrar novos clientes.</p>
                </CardContent>
            </Card>
        </div>
    );
}
