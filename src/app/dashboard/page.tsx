import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function DashboardPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Tabs defaultValue="operacional">
                <div className="flex items-center justify-between mb-6">
                    <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                    <TabsList>
                        <TabsTrigger value="operacional">Operacional</TabsTrigger>
                        <TabsTrigger value="estrategico">Estratégico</TabsTrigger>
                    </TabsList>
                </div>
                <TabsContent value="operacional">
                    <Card>
                        <CardHeader>
                            <CardTitle>Visão Operacional</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p>Aqui você pode visualizar os dados operacionais do dia a dia.</p>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="estrategico">
                    <Card>
                        <CardHeader>
                            <CardTitle>Visão Estratégica</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p>Aqui você pode visualizar os dados estratégicos para tomada de decisão.</p>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
