import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ContasAReceberPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Contas a Receber</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Gerencie as contas a receber aqui.</p>
                </CardContent>
            </Card>
        </div>
    );
}
