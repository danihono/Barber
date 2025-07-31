import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ClientePorPeriodoEServicoPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Relatório de Cliente por Período e Serviço</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Aqui você pode visualizar o relatório de cliente por período e serviço.</p>
                </CardContent>
            </Card>
        </div>
    );
}
