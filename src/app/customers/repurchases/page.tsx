import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ClientesRecomprasPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Clientes Recompras</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Informações sobre recompras de clientes.</p>
                </CardContent>
            </Card>
        </div>
    );
}
