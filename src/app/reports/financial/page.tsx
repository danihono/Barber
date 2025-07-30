import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function FinancialReportPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Relatório Financeiro</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Aqui você pode visualizar o relatório financeiro.</p>
                </CardContent>
            </Card>
        </div>
    );
}
