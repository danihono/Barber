import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function FaturamentoSimplificadoPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Faturamento Simplificado</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Visualize o faturamento simplificado aqui.</p>
                </CardContent>
            </Card>
        </div>
    );
}
