import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function EstoquePage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Estoque</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Gerencie seu estoque de produtos aqui.</p>
                </CardContent>
            </Card>
        </div>
    );
}
