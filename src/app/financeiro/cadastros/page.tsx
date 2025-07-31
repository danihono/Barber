import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function CadastrosFinanceiroPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Cadastros Financeiros</CardTitle>
                    <CardDescription>Gerencie seus cadastros financeiros selecionando uma das opções no menu lateral.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>Selecione uma opção como Contas Bancárias, Categorias Financeiras ou Formas de Pagamento para começar.</p>
                </CardContent>
            </Card>
        </div>
    );
}
