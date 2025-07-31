import { NewCustomerForm } from "@/components/new-customer-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function CadastrarClientesPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card className="max-w-4xl mx-auto">
                <CardHeader>
                    <CardTitle>Cadastrar Novo Cliente</CardTitle>
                    <CardDescription>Preencha os campos abaixo para adicionar um novo cliente ao sistema.</CardDescription>
                </CardHeader>
                <CardContent>
                    <NewCustomerForm />
                </CardContent>
            </Card>
        </div>
    );
}
