import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function FrequenciaDeClientePage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Relatório de Frequência de Cliente</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Aqui você pode visualizar o relatório de frequência de cliente.</p>
                </CardContent>
            </Card>
        </div>
    );
}
