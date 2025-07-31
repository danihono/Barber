import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TicketMedioPorProfissionalPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Ticket Médio por Profissional</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Visualize o ticket médio por profissional aqui.</p>
                </CardContent>
            </Card>
        </div>
    );
}
