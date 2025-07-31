import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CadastroClientesPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Cadastro de Clientes</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Gerencie o cadastro de clientes aqui.</p>
                </CardContent>
            </Card>
        </div>
    );
}
