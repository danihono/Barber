import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CriarDespesaPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Criar Despesa</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Crie uma nova despesa aqui.</p>
                </CardContent>
            </Card>
        </div>
    );
}
