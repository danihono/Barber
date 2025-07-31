import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ContasAPagarPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Contas a Pagar</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Aqui você pode gerenciar as contas a pagar.</p>
                </CardContent>
            </Card>
        </div>
    );
}
