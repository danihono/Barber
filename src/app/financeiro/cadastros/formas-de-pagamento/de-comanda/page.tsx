import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function FormasDePagamentoComandaPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Formas de Pagamento - Comanda</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Aqui você pode gerenciar as formas de pagamento para comandas.</p>
                </CardContent>
            </Card>
        </div>
    );
}
