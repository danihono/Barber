import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PlanosPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Planos</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Gerencie os planos de assinatura aqui.</p>
                </CardContent>
            </Card>
        </div>
    );
}
