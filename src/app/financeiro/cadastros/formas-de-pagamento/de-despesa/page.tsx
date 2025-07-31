import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function FormasDePagamentoDespesaPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Formas de Pagamento - Despesa</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Aqui você pode gerenciar as formas de pagamento para despesas.</p>
                </CardContent>
            </Card>
        </div>
    );
}
