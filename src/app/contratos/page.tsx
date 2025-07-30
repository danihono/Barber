import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ContratosPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Contratos/Vendas</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Gerencie os contratos e vendas aqui.</p>
                </CardContent>
            </Card>
        </div>
    );
}
