import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function ManagementReportPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Relatórios de Gestão</CardTitle>
                    <CardDescription>Aqui você pode visualizar os relatórios de gestão. Selecione uma opção no menu lateral.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>Selecione uma opção como 'Frequência de Cliente' ou 'Serviços' para começar.</p>
                </CardContent>
            </Card>
        </div>
    );
}
