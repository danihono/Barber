import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TicketMedioPorAtendimentoPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Relatório de Ticket Médio por Atendimento</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Aqui você pode visualizar o relatório de ticket médio por atendimento.</p>
                </CardContent>
            </Card>
        </div>
    );
}
