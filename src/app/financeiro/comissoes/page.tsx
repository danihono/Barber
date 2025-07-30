import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ComissoesPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Comissões</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Gerencie as comissões aqui.</p>
                </CardContent>
            </Card>
        </div>
    );
}
