import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TicketMedioPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Ticket Médio</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Visualize o ticket médio aqui. Selecione uma opção no menu lateral.</p>
                </CardContent>
            </Card>
        </div>
    );
}
