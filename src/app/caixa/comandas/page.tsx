import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ComandasPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Comandas</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Gerencie as comandas aqui.</p>
                </CardContent>
            </Card>
        </div>
    );
}
