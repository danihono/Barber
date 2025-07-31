import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CadastroCategoriasPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Cadastro de Categorias</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Gerencie o cadastro de categorias aqui.</p>
                </CardContent>
            </Card>
        </div>
    );
}
