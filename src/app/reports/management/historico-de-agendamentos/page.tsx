import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function HistoricoDeAgendamentosPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Relatório de Histórico de Agendamentos</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Aqui você pode visualizar o histórico de agendamentos.</p>
                </CardContent>
            </Card>
        </div>
    );
}
