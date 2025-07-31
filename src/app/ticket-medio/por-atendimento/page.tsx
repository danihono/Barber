import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TicketMedioPorAtendimentoPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Ticket Médio por Atendimento</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Visualize o ticket médio por atendimento aqui.</p>
                </CardContent>
            </Card>
        </div>
    );
}
