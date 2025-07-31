import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CadastrosFinanceiroPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Cadastros Financeiros</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Aqui você pode gerenciar os cadastros financeiros.</p>
                </CardContent>
            </Card>
        </div>
    );
}
