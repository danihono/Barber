import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function BalancoPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Balanço</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Visualize o balanço financeiro aqui.</p>
                </CardContent>
            </Card>
        </div>
    );
}
