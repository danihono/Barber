import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CategoriasFinanceirasPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Categorias Financeiras</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Aqui você pode gerenciar as categorias financeiras.</p>
                </CardContent>
            </Card>
        </div>
    );
}
