import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CancellationsByPeriodPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Cancelados por Período</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Aqui você pode visualizar os cancelamentos por período.</p>
                </CardContent>
            </Card>
        </div>
    );
}
