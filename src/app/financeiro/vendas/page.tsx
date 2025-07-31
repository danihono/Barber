import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function VendasPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Vendas</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Gerencie as vendas aqui.</p>
                </CardContent>
            </Card>
        </div>
    );
}
