import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PreApprovedCustomersPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Clientes Pré-Aprovados</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Gerencie os clientes pré-aprovados aqui.</p>
                </CardContent>
            </Card>
        </div>
    );
}
