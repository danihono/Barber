import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CadastrosEmpresaPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Cadastros da Empresa</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Gerencie os cadastros gerais da sua empresa aqui.</p>
                </CardContent>
            </Card>
        </div>
    );
}
