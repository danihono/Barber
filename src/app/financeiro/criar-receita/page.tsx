import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CriarReceitaPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Criar Receita</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Aqui você pode criar uma nova receita.</p>
                </CardContent>
            </Card>
        </div>
    );
}
