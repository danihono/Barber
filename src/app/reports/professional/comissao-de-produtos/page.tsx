import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ComissaoDeProdutosPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Relatório de Comissão de Produtos</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Aqui você pode visualizar o relatório de comissão de produtos.</p>
                </CardContent>
            </Card>
        </div>
    );
}
