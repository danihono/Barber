import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CadastrosPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Cadastros</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Gerencie os cadastros financeiros aqui.</p>
                </CardContent>
            </Card>
        </div>
    );
}
