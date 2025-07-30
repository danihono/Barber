import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PreCanceledCustomersPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Clientes Pré-Cancelados</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Gerencie os clientes pré-cancelados aqui.</p>
                </CardContent>
            </Card>
        </div>
    );
}
