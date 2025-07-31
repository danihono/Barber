import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SubscriptionChangesPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Alterações nas Assinaturas</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Aqui você pode visualizar as alterações nas assinaturas.</p>
                </CardContent>
            </Card>
        </div>
    );
}
