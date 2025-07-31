import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SubscriberCountPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Quantidade de Assinantes</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Aqui você pode visualizar a quantidade de assinantes.</p>
                </CardContent>
            </Card>
        </div>
    );
}
