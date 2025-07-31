import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function FormasDePagamentoCadastroPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Formas de Pagamento</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Aqui você pode gerenciar as formas de pagamento.</p>
                </CardContent>
            </Card>
        </div>
    );
}
