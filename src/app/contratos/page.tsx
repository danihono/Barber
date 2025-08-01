import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { customers } from "@/lib/data";
import { AlertTriangle, User, FileSignature, Users, Package } from "lucide-react";
import { parse, isPast, format } from "date-fns";
import { ptBR } from "date-fns/locale";

export default function ContratosPage() {
    // Filter for delinquent customers
    const delinquentCustomers = customers.filter(customer => {
        if (!customer.nextPayment || customer.plan === "Nenhum") {
            return false;
        }
        try {
            // Assuming date format is dd/MM/yyyy
            const nextPaymentDate = parse(customer.nextPayment, 'dd/MM/yyyy', new Date());
            return isPast(nextPaymentDate);
        } catch (error) {
            console.error(`Invalid date format for customer ${customer.id}: ${customer.nextPayment}`);
            return false;
        }
    });
    
    // Filter for customers with an active plan
    const activePlanCustomers = customers.filter(customer => customer.plan !== "Nenhum");

    const getPlanBadgeVariant = (plan: 'Nenhum' | 'PLANO BARBA GOLD' | 'CABELO GOLD' | 'MEDIO GOLD' | 'PREMIUM GOLD') => {
        switch (plan) {
            case 'PREMIUM GOLD': return 'default';
            case 'CABELO GOLD': return 'secondary';
            case 'MEDIO GOLD': return 'secondary';
            case 'PLANO BARBA GOLD': return 'secondary';
            default: return 'outline';
        }
    }

    return (
        <div className="p-4 sm:p-6 lg:p-8 space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <FileSignature className="w-6 h-6" />
                        Contratos e Vendas
                    </CardTitle>
                    <CardDescription>
                        Gerencie os contratos e vendas gerais aqui.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p>Esta seção pode ser usada para exibir um resumo das vendas, contratos recentes, etc.</p>
                </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-primary">
                        <Package className="w-6 h-6" />
                        Clientes com Planos Ativos
                    </CardTitle>
                    <CardDescription>
                        Clientes que possuem um plano de assinatura ativo.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {activePlanCustomers.length > 0 ? (
                        <div className="rounded-lg border">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Nome</TableHead>
                                        <TableHead>Plano</TableHead>
                                        <TableHead className="text-right">Próximo Vencimento</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {activePlanCustomers.map((customer) => (
                                        <TableRow key={customer.id}>
                                            <TableCell className="font-medium">{customer.name}</TableCell>
                                            <TableCell>
                                                <Badge variant={getPlanBadgeVariant(customer.plan)}>{customer.plan}</Badge>
                                            </TableCell>
                                            <TableCell className="text-right font-medium">
                                                {customer.nextPayment || 'N/A'}
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    ) : (
                        <div className="text-center py-8 text-muted-foreground">
                            <Users className="mx-auto h-12 w-12" />
                            <p className="mt-4 text-sm">Nenhum cliente com plano ativo no momento.</p>
                        </div>
                    )}
                </CardContent>
            </Card>

            <Card className="border-destructive">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-destructive">
                        <AlertTriangle className="w-6 h-6" />
                        Clientes Inadimplentes
                    </CardTitle>
                    <CardDescription>
                        Clientes com pagamentos de planos de assinatura em atraso.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {delinquentCustomers.length > 0 ? (
                        <div className="rounded-lg border">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Nome</TableHead>
                                        <TableHead>Plano</TableHead>
                                        <TableHead className="text-right">Vencimento</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {delinquentCustomers.map((customer) => (
                                        <TableRow key={customer.id}>
                                            <TableCell className="font-medium">{customer.name}</TableCell>
                                            <TableCell>
                                                <Badge variant={getPlanBadgeVariant(customer.plan)}>{customer.plan}</Badge>
                                            </TableCell>
                                            <TableCell className="text-right text-destructive font-semibold">
                                                {customer.nextPayment}
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    ) : (
                        <div className="text-center py-8 text-muted-foreground">
                            <Users className="mx-auto h-12 w-12" />
                            <p className="mt-4 text-sm">Nenhum cliente inadimplente no momento. Bom trabalho!</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
