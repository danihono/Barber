import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function FormasDePagamentoCadastroPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Formas de Pagamento</CardTitle>
                    <CardDescription>Gerencie as formas de pagamento selecionando uma das opções no menu lateral.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>Selecione uma opção como 'De Comanda' ou 'De Despesa' para começar.</p>
                </CardContent>
            </Card>
        </div>
    );
}
