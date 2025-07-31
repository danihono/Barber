import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ComissoesDeServicosPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Relatório de Comissões de Serviços</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Aqui você pode visualizar o relatório de comissões de serviços.</p>
                </CardContent>
            </Card>
        </div>
    );
}
