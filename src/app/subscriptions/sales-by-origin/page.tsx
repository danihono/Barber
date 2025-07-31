import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SalesByOriginPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Vendas por Origem</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Aqui você pode visualizar as vendas por origem.</p>
                </CardContent>
            </Card>
        </div>
    );
}
