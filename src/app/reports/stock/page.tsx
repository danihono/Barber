import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function StockReportPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Relatório de Estoque</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Aqui você pode visualizar o relatório de estoque.</p>
                </CardContent>
            </Card>
        </div>
    );
}
