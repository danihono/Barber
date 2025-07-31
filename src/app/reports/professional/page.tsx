import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ProfessionalReportPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Relatório de Profissional</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Aqui você pode visualizar o relatório de desempenho profissional. Selecione uma opção no menu lateral.</p>
                </CardContent>
            </Card>
        </div>
    );
}
