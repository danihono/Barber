"use client";

import * as React from "react";
import { useParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { fetchCustomers, contracts, Customer, Contract } from "@/lib/data";
import { User, FileText, Calendar, DollarSign, BadgeInfo, MoreVertical, Edit, FilePenLine, Link, Mail, MessageSquare, Info, Receipt, Bell, XCircle } from "lucide-react";
import { format, parseISO, addMonths, parse } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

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
    const { toast } = useToast();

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
    
    const handleSendWhatsApp = () => {
        if (customer?.phone) {
            const phoneNumber = customer.phone.replace(/\D/g, '');
            const message = encodeURIComponent(`Olá ${customer.name}, aqui está o link para o seu contrato: [LINK AQUI]`);
            window.open(`https://wa.me/55${phoneNumber}?text=${message}`, '_blank');
        }
    };

    const handleSendEmail = () => {
        if (customer?.email) {
            const subject = encodeURIComponent(`Seu Contrato com O Cartel Barbearia`);
            const body = encodeURIComponent(`Olá ${customer.name},\n\nAqui está o link para o seu contrato: [LINK AQUI]\n\nObrigado!`);
            window.location.href = `mailto:${customer.email}?subject=${subject}&body=${body}`;
        }
    };

    const handleGenerateBoleto = () => {
        // Placeholder function to simulate API call
        console.log("Simulando chamada à API de geração de boletos...");
        toast({
            title: "Boleto Gerado (Simulação)",
            description: "A interface está pronta. A integração real com a API pode ser feita aqui.",
        });
    }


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
                         <span className="text-sm font-normal text-muted-foreground">
                            Dashboard / Contratos/Vendas / Detalhes do Contrato/Venda
                        </span>
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <Card className="bg-muted/30">
                        <CardHeader>
                            <CardTitle className="text-lg">Ações Rápidas</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-wrap gap-2">
                             <Button variant="outline"><Link className="mr-2 h-4 w-4"/>Link para pagamento</Button>
                             <Button variant="outline" onClick={handleSendEmail} disabled={!customer.email}><Mail className="mr-2 h-4 w-4"/>Reenviar Link por e-mail</Button>
                             <Button variant="outline" onClick={handleSendWhatsApp} disabled={!customer.phone}><MessageSquare className="mr-2 h-4 w-4"/>Enviar Link por WhatsApp</Button>
                             <Button variant="outline" onClick={handleGenerateBoleto}><Receipt className="mr-2 h-4 w-4"/>Gerar Boleto</Button>
                             <Button variant="outline"><Receipt className="mr-2 h-4 w-4"/>Gerar carnê</Button>
                             <Button variant="outline"><Bell className="mr-2 h-4 w-4"/>Notificações enviadas</Button>
                             <Button variant="destructive-outline"><XCircle className="mr-2 h-4 w-4"/>Cancelar</Button>
                        </CardContent>
                    </Card>
                </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                    <CardHeader><CardTitle>Dados Gerais</CardTitle></CardHeader>
                    <CardContent className="space-y-3 text-sm">
                        <div className="flex justify-between"><span>Cliente:</span> <span className="font-semibold">{customer.name}</span></div>
                        <div className="flex justify-between"><span>Status:</span> <Badge variant={contract.status === 'Ativo' || contract.status === 'Ativa' ? 'default' : 'destructive'}>{contract.status}</Badge></div>
                        <div className="flex justify-between"><span>Data de cadastro:</span> <span className="font-semibold">{customer.registrationDate ? format(parse(customer.registrationDate, 'dd/MM/yyyy', new Date()), "dd/MM/yyyy - HH:mm") : 'N/A'}</span></div>
                        <div className="flex justify-between"><span>Última atualização:</span> <span className="font-semibold">{format(new Date(), "dd/MM/yyyy - HH:mm")}</span></div>
                        <div className="flex justify-between"><span>Último reajuste:</span> <span className="font-semibold">{format(new Date(), "dd/MM/yyyy - HH:mm")}</span></div>
                        <div className="flex justify-between"><span>Cadastrado por:</span> <span className="font-semibold">O cartel barbearia</span></div>
                        <div className="flex justify-between"><span>Observações:</span> <Button variant="link" className="p-0 h-auto">Insira sua observação</Button></div>
                        <div className="flex justify-between"><span>ID de integração:</span> <Button variant="link" className="p-0 h-auto">Informe o ID de integração</Button></div>
                        <div className="flex justify-between"><span>Operadora:</span> <span className="font-semibold">Boleto</span></div>
                    </CardContent>
                </Card>
                <Card>
                     <CardHeader><CardTitle>Dados do Contrato</CardTitle></CardHeader>
                    <CardContent className="space-y-3 text-sm">
                        <div className="flex justify-between"><span>Plano:</span> <span className="font-semibold">{contract.planName}</span></div>
                        <div className="flex justify-between"><span>Periodicidade:</span> <span className="font-semibold">{contract.periodicity}</span></div>
                        <div className="flex justify-between"><span>Data da 1ª transação:</span> <span className="font-semibold">{format(parseISO(contract.transactionDate), 'dd/MM/yyyy')}</span></div>
                        <div className="flex justify-between"><span>Qtde de Transações:</span> <span className="font-semibold">12</span></div>
                        <div className="flex justify-between"><span>Multa por atraso:</span> <span className="font-semibold">10,00%</span></div>
                        <div className="flex justify-between"><span>Juros ao mês:</span> <span className="font-semibold">1,00%</span></div>
                        <div className="flex justify-between items-center">
                            <span>Prazo máximo emissão de 2ª via: <Info className="inline w-3 h-3 text-muted-foreground" /></span> 
                            <span className="font-semibold">30 dias após o vencimento</span>
                        </div>
                    </CardContent>
                </Card>
            </div>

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
