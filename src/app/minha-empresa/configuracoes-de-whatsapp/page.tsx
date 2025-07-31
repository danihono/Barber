import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ConfiguracoesWhatsappPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Configurações de WhatsApp</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Configure as integrações e notificações do WhatsApp aqui.</p>
                </CardContent>
            </Card>
        </div>
    );
}
