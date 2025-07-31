import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TransactionHistoryPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Histórico de Transações dos Planos</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Aqui você pode visualizar o histórico de transações dos planos.</p>
                </CardContent>
            </Card>
        </div>
    );
}
