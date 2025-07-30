import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CaixasPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Caixas</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Gerencie os caixas aqui.</p>
                </CardContent>
            </Card>
        </div>
    );
}
