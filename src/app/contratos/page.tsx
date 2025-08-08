"use client"
import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { fetchCustomers, contracts, Customer } from "@/lib/data";
import { AlertTriangle, User, FileSignature, Users, Package, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { parse, isPast, format, parseISO } from "date-fns";
import { Button } from "@/components/ui/button";

export default function ContratosPage() {
    const [allCustomers, setAllCustomers] = React.useState<Customer[]>([]);
    const [loading, setLoading] = React.useState(true);
    const [currentPage, setCurrentPage] = React.useState(1);
    const contractsPerPage = 20;

    React.useEffect(() => {
        const loadData = async () => {
            setLoading(true);
            const fetched = await fetchCustomers();
            setAllCustomers(fetched);
            setLoading(false);
        };
        loadData();
    }, []);


    // Filter for delinquent customers
    const delinquentCustomers = allCustomers.filter(customer => {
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

    const getPlanBadgeVariant = (plan: 'Nenhum' | 'PLANO BARBA GOLD' | 'CABELO GOLD' | 'MEDIO GOLD' | 'PREMIUM GOLD') => {
        switch (plan) {
            case 'PREMIUM GOLD': return 'default';
            case 'CABELO GOLD': return 'secondary';
            case 'MEDIO GOLD': return 'secondary';
            case 'PLANO BARBA GOLD': return 'secondary';
            default: return 'outline';
        }
    }

     const getStatusBadgeVariant = (status: 'Ativo' | 'Inativo' | 'Cancelado' | 'Ativa') => {
        switch (status) {
            case 'Ativo': 
            case 'Ativa':
                return 'default';
            case 'Inativo': return 'secondary';
            case 'Cancelado': return 'destructive';
            default: return 'outline';
        }
    }

    const activeContracts = contracts.filter(c => c.status === 'Ativo' || c.status === 'Ativa');
    
    // Pagination logic
    const indexOfLastContract = currentPage * contractsPerPage;
    const indexOfFirstContract = indexOfLastContract - contractsPerPage;
    const currentContracts = activeContracts.slice(indexOfFirstContract, indexOfLastContract);
    const totalPages = Math.ceil(activeContracts.length / contractsPerPage);

    const handlePreviousPage = () => {
        setCurrentPage(prev => Math.max(prev - 1, 1));
    };

    const handleNextPage = () => {
        setCurrentPage(prev => Math.min(prev + 1, totalPages));
    };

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
                        Contratos de Planos Ativos
                    </CardTitle>
                    <CardDescription>
                        Clientes que possuem um plano de assinatura ativo.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {loading ? (
                         <div className="flex justify-center items-center py-8">
                            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                         </div>
                    ) : activeContracts.length > 0 ? (
                        <>
                            <div className="rounded-lg border">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Cód. Cliente</TableHead>
                                            <TableHead>Nome</TableHead>
                                            <TableHead>CPF</TableHead>
                                            <TableHead>Plano</TableHead>
                                            <TableHead>Valor</TableHead>
                                            <TableHead>Periodicidade</TableHead>
                                            <TableHead>Data Transação</TableHead>
                                            <TableHead>Status</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {currentContracts.map((contract) => {
                                            const customer = allCustomers.find(c => c.id === contract.customerId);
                                            if (!customer) return null;
                                            return (
                                                <TableRow key={contract.id}>
                                                    <TableCell className="font-mono text-xs">{customer.id}</TableCell>
                                                    <TableCell className="font-medium">{customer.name}</TableCell>
                                                    <TableCell>{customer.cpf || 'N/A'}</TableCell>
                                                    <TableCell>{contract.planName}</TableCell>
                                                    <TableCell>R$ {contract.price.toFixed(2)}</TableCell>
                                                    <TableCell>{contract.periodicity}</TableCell>
                                                    <TableCell>{format(parseISO(contract.transactionDate), 'dd/MM/yyyy')}</TableCell>
                                                    <TableCell>
                                                        <Badge variant={getStatusBadgeVariant(contract.status)}>{contract.status}</Badge>
                                                    </TableCell>
                                                </TableRow>
                                            )
                                        })}
                                    </TableBody>
                                </Table>
                            </div>
                            <div className="flex items-center justify-between mt-4">
                                <span className="text-sm text-muted-foreground">
                                    Página {currentPage} de {totalPages}
                                </span>
                                <div className="flex items-center gap-2">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={handlePreviousPage}
                                        disabled={currentPage === 1}
                                    >
                                        <ChevronLeft className="h-4 w-4 mr-1" />
                                        Anterior
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={handleNextPage}
                                        disabled={currentPage === totalPages}
                                    >
                                        Próximo
                                        <ChevronRight className="h-4 w-4 ml-1" />
                                    </Button>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="text-center py-8 text-muted-foreground">
                            <Users className="mx-auto h-12 w-12" />
                            <p className="mt-4 text-sm">Nenhum contrato ativo no momento.</p>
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
                    {loading ? (
                         <div className="flex justify-center items-center py-8">
                            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                         </div>
                    ) : delinquentCustomers.length > 0 ? (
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
