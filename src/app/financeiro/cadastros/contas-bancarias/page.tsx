import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ContasBancariasPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Contas Bancárias</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Aqui você pode gerenciar as contas bancárias.</p>
                </CardContent>
            </Card>
        </div>
    );
}
