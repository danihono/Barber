import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function FinanceiroPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Financeiro</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Gerencie as finanças aqui. Selecione uma opção no menu lateral.</p>
                </CardContent>
            </Card>
        </div>
    );
}
