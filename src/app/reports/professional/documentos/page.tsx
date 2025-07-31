import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DocumentosPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Documentos do Profissional</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Aqui você pode visualizar os documentos do profissional.</p>
                </CardContent>
            </Card>
        </div>
    );
}
