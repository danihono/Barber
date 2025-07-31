import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function FormasDePagamentoPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Formas de Pagamento</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Gerencie as formas de pagamento aqui.</p>
                </CardContent>
            </Card>
        </div>
    );
}
