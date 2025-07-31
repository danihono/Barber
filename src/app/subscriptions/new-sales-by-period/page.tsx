import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function NewSalesByPeriodPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Vendas Novas por Período</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Aqui você pode visualizar as novas vendas por período.</p>
                </CardContent>
            </Card>
        </div>
    );
}
