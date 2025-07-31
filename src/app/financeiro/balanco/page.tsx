import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function BalancoPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Balanço</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Aqui você pode visualizar o balanço financeiro.</p>
                </CardContent>
            </Card>
        </div>
    );
}
