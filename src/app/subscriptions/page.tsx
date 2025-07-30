import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SubscriptionsPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Painel de Assinaturas</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Gerencie as assinaturas dos seus clientes aqui.</p>
                </CardContent>
            </Card>
        </div>
    );
}
