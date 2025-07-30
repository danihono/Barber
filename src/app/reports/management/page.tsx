import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ManagementReportPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Relatório de Gestão</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Aqui você pode visualizar o relatório de gestão.</p>
                </CardContent>
            </Card>
        </div>
    );
}
