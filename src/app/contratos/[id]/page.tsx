"use client";

import * as React from "react";
import { useParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { fetchCustomers, contracts, Customer, Contract } from "@/lib/data";
import { User, FileText, Calendar, DollarSign, BadgeInfo, MoreVertical, Edit, FilePenLine } from "lucide-react";
import { format, parseISO, addMonths } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Button } from "@/components/ui/button";

type Installment = {
    id: string;
    code: string;
    dueDate: string;
    value: number;
    status: 'Paga' | 'Em aberto' | 'Atrasada';
    installmentNumber: number;
    generatedDate: string;
};

export default function ContratoDetailPage() {
    const params = useParams();
    const contractId = params.id as string;
    const [contract, setContract] = React.useState<Contract | null>(null);
    const [customer, setCustomer] = React.useState<Customer | null>(null);
    const [installments, setInstallments] = React.useState<Installment[]>([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const loadData = async () => {
            const contractData = contracts.find(c => c.id === contractId);
            if (contractData) {
                setContract(contractData);
                const customers = await fetchCustomers();
                const customerData = customers.find(c => c.id === contractData.customerId);
                setCustomer(customerData || null);

                // Generate installments based on contract
                const startDate = parseISO(contractData.transactionDate);
                const generatedInstallments: Installment[] = Array.from({ length: 12 }).map((_, i) => {
                    const dueDate = addMonths(startDate, i + 1);
                    return {
                        id: `${contractData.id}-${i + 1}`,
                        code: `288${i + 5}`, // Example code
                        dueDate: format(dueDate, 'dd/MM/yyyy'),
                        value: contractData.price,
                        status: i < 2 ? 'Paga' : 'Em aberto',
                        installmentNumber: i + 1,
                        generatedDate: format(startDate, 'dd/MM/yyyy'),
                    };
                });
                setInstallments(generatedInstallments);

            }
            setLoading(false);
        };
        if (contractId) {
            loadData();
        }
    }, [contractId]);

    const getStatusBadgeVariant = (status: 'Paga' | 'Em aberto' | 'Atrasada') => {
        switch (status) {
            case 'Paga': return 'default';
            case 'Em aberto': return 'secondary';
            case 'Atrasada': return 'destructive';
            default: return 'outline';
        }
    };

    if (loading) {
        return <div className="p-8">Carregando detalhes do contrato...</div>;
    }

    if (!contract || !customer) {
        return <div className="p-8">Contrato não encontrado.</div>;
    }

    return (
        <div className="p-4 sm:p-6 lg:p-8 space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                        <span>Detalhes do Contrato/Venda #{contract.id}</span>
                        <Button variant="outline">
                            <FilePenLine className="mr-2 h-4 w-4"/>
                            Ações rápidas
                        </Button>
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <Card className="bg-muted/30">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle className="flex items-center gap-2 text-xl"><User className="w-5 h-5" /> {customer.name}</CardTitle>
                                <CardDescription>CPF: {customer.cpf || "Não informado"}</CardDescription>
                            </div>
                        </CardHeader>
                        <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            <div className="flex items-center gap-3">
                                <FileText className="w-6 h-6 text-primary" />
                                <div>
                                    <p className="font-semibold text-sm">Plano</p>
                                    <p className="text-muted-foreground">{contract.planName}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <DollarSign className="w-6 h-6 text-primary" />
                                <div>
                                    <p className="font-semibold text-sm">Valor</p>
                                    <p className="text-muted-foreground">R$ {contract.price.toFixed(2)}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <Calendar className="w-6 h-6 text-primary" />
                                <div>
                                    <p className="font-semibold text-sm">Data da Venda</p>
                                    <p className="text-muted-foreground">{format(parseISO(contract.transactionDate), 'dd/MM/yyyy', { locale: ptBR })}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <BadgeInfo className="w-6 h-6 text-primary" />
                                <div>
                                    <p className="font-semibold text-sm">Status</p>
                                    <Badge variant={contract.status === 'Ativo' || contract.status === 'Ativa' ? 'default' : 'destructive'}>{contract.status}</Badge>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </CardContent>
            </Card>

            <Card>
                 <CardHeader>
                    <CardTitle>Histórico de Transações</CardTitle>
                    <CardDescription>Acompanhe todas as parcelas relacionadas a esta assinatura.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="rounded-lg border">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Cód.</TableHead>
                                    <TableHead>Vencimento</TableHead>
                                    <TableHead>Valor</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Parcela</TableHead>
                                    <TableHead>Gerada em</TableHead>
                                    <TableHead>Observações</TableHead>
                                    <TableHead className="text-right">Ações</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {installments.map((installment) => (
                                    <TableRow key={installment.id} className={installment.status === 'Paga' ? 'bg-green-500/10' : ''}>
                                        <TableCell>{installment.code}</TableCell>
                                        <TableCell>{installment.dueDate}</TableCell>
                                        <TableCell>R$ {installment.value.toFixed(2)}</TableCell>
                                        <TableCell>
                                            <Badge variant={getStatusBadgeVariant(installment.status)}>{installment.status}</Badge>
                                            {installment.status === 'Paga' && (
                                                <p className="text-xs text-muted-foreground mt-1">Paga fora do sistema</p>
                                            )}
                                        </TableCell>
                                        <TableCell>{installment.installmentNumber}/12</TableCell>
                                        <TableCell>{installment.generatedDate}</TableCell>
                                        <TableCell>
                                            <Button variant="link" className="p-0 h-auto">Insira sua observação</Button>
                                        </TableCell>
                                        <TableCell className="text-right">
                                             <Button variant="ghost" size="icon"><MoreVertical className="w-4 h-4" /></Button>
                                             <Button variant="ghost" size="icon"><Edit className="w-4 h-4" /></Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}