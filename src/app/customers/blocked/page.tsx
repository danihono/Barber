import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ClientesBloqueadosPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Clientes Bloqueados</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Lista de clientes bloqueados.</p>
                </CardContent>
            </Card>
        </div>
    );
}
