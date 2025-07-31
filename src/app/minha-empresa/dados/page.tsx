import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DadosEmpresaPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Dados da Empresa</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Gerencie os dados da sua empresa aqui.</p>
                </CardContent>
            </Card>
        </div>
    );
}
