import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ContratosAtivosPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Contratos Ativos</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Visualize os contratos ativos aqui.</p>
                </CardContent>
            </Card>
        </div>
    );
}
