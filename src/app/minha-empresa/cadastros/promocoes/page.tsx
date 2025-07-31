import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CadastroPromocoesPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Cadastro de Promoções</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Gerencie o cadastro de promoções aqui.</p>
                </CardContent>
            </Card>
        </div>
    );
}
