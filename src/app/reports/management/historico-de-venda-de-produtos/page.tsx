import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function HistoricoDeVendaDeProdutosPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Relatório de Histórico de Venda de Produtos</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Aqui você pode visualizar o histórico de venda de produtos.</p>
                </CardContent>
            </Card>
        </div>
    );
}
