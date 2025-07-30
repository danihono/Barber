import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function HistoricoCaixasPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Histórico de Caixas</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Visualize o histórico de caixas aqui.</p>
                </CardContent>
            </Card>
        </div>
    );
}
