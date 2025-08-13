"use client"
import * as React from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { fetchCustomers, contracts, Customer, Contract } from "@/lib/data";
import { AlertTriangle, User, FileSignature, Users, Package, ChevronLeft, ChevronRight, Loader2, Search, FileText, Calendar, DollarSign, BadgeInfo, MoreVertical, Eye, FilePlus } from "lucide-react";
import { parse, isPast, format, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { NewContractDialog } from "@/components/new-contract-dialog";


export default function ContratosPage() {
    const [allCustomers, setAllCustomers] = React.useState<Customer[]>([]);
    const [loading, setLoading] = React.useState(true);
    const [currentPage, setCurrentPage] = React.useState(1);
    const contractsPerPage = 20;

    const [searchQuery, setSearchQuery] = React.useState("");
    const [selectedCustomer, setSelectedCustomer] = React.useState<Customer | null>(null);
    const [customerContract, setCustomerContract] = React.useState<Contract | null>(null);
    const [isPopoverOpen, setIsPopoverOpen] = React.useState(false);
    const router = useRouter();


    React.useEffect(() => {
        const loadData = async () => {
            setLoading(true);
            const fetched = await fetchCustomers();
            setAllCustomers(fetched);
            setLoading(false);
        };
        loadData();
    }, []);

    const filteredCustomers = searchQuery
        ? allCustomers.filter(customer =>
            customer.name.toLowerCase().includes(searchQuery.toLowerCase())
        )
        : [];

    const handleCustomerSelect = (customer: Customer) => {
        setSelectedCustomer(customer);
        const contract = contracts.find(c => c.customerId === customer.id && (c.status === 'Ativo' || c.status === 'Ativa'));
        setCustomerContract(contract || null);
        setSearchQuery(customer.name);
        setIsPopoverOpen(false);
    };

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
    
    const handleViewContractDetails = (contractId: string) => {
        router.push(`/contratos/${contractId}`);
    }

    const handleSuccess = () => {
        // This function will be called after a new contract is successfully added.
        // We can use it to refresh the contracts list, for example.
        // For now, let's just log a message. A full implementation would refetch data.
        console.log("New contract added, refresh needed.");
    }

    return (
        <div className="p-4 sm:p-6 lg:p-8 space-y-6">
             <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle className="flex items-center gap-2">
                            <FileSignature className="w-6 h-6" />
                            Consultar Assinatura de Cliente
                        </CardTitle>
                        <CardDescription>
                            Pesquise por um cliente para ver os detalhes da sua assinatura ativa ou cadastre um novo contrato.
                        </CardDescription>
                    </div>
                     <NewContractDialog onSuccess={handleSuccess} />
                </CardHeader>
                <CardContent>
                     <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
                        <PopoverTrigger asChild>
                             <div className="relative w-full max-w-lg">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input
                                    type="search"
                                    placeholder="Digite o nome do cliente..."
                                    className="pl-10 text-base"
                                    value={searchQuery}
                                    onChange={(e) => {
                                        setSearchQuery(e.target.value);
                                        if (!isPopoverOpen) setIsPopoverOpen(true);
                                    }}
                                />
                            </div>
                        </PopoverTrigger>
                         {searchQuery && (
                            <PopoverContent className="w-[--radix-popover-trigger-width] p-0" align="start">
                                <Command>
                                    <CommandList>
                                        <CommandEmpty>Nenhum cliente encontrado.</CommandEmpty>
                                        <CommandGroup>
                                            {filteredCustomers.map((customer) => (
                                                <CommandItem
                                                    key={customer.id}
                                                    value={customer.name}
                                                    onSelect={() => handleCustomerSelect(customer)}
                                                >
                                                    {customer.name}
                                                </CommandItem>
                                            ))}
                                        </CommandGroup>
                                    </CommandList>
                                </Command>
                            </PopoverContent>
                        )}
                    </Popover>

                    {selectedCustomer && (
                         <div className="mt-6">
                            {customerContract ? (
                                <Card className="bg-muted/30">
                                    <CardHeader className="flex flex-row items-center justify-between">
                                        <div>
                                            <CardTitle className="flex items-center gap-2"><User className="w-5 h-5" /> {selectedCustomer.name}</CardTitle>
                                            <CardDescription>CPF: {selectedCustomer.cpf || "Não informado"}</CardDescription>
                                        </div>
                                         <Button variant="outline" size="sm" onClick={() => handleViewContractDetails(customerContract.id)}>Ver Detalhes</Button>
                                    </CardHeader>
                                    <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                        <div className="flex items-center gap-3">
                                            <FileText className="w-6 h-6 text-primary" />
                                            <div>
                                                <p className="font-semibold text-sm">Plano</p>
                                                <p className="text-muted-foreground">{customerContract.planName}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <DollarSign className="w-6 h-6 text-primary" />
                                            <div>
                                                <p className="font-semibold text-sm">Valor</p>
                                                <p className="text-muted-foreground">R$ {customerContract.price.toFixed(2)}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <Calendar className="w-6 h-6 text-primary" />
                                            <div>
                                                <p className="font-semibold text-sm">Data da Venda</p>
                                                <p className="text-muted-foreground">{format(parseISO(customerContract.transactionDate), 'dd/MM/yyyy', { locale: ptBR })}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <BadgeInfo className="w-6 h-6 text-primary" />
                                            <div>
                                                <p className="font-semibold text-sm">Status</p>
                                                <Badge variant={getStatusBadgeVariant(customerContract.status)}>{customerContract.status}</Badge>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ) : (
                                 <div className="text-center py-8 text-muted-foreground border rounded-lg">
                                    <User className="mx-auto h-12 w-12" />
                                    <p className="mt-4 text-sm font-semibold">{selectedCustomer.name}</p>
                                    <p className="mt-1 text-sm">Este cliente não possui uma assinatura ativa no momento.</p>
                                </div>
                            )}
                         </div>
                    )}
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
                                            <TableHead>Nome</TableHead>
                                            <TableHead>CPF</TableHead>
                                            <TableHead>Plano</TableHead>
                                            <TableHead>Valor</TableHead>
                                            <TableHead>Data Transação</TableHead>
                                            <TableHead>Status</TableHead>
                                            <TableHead><span className="sr-only">Ações</span></TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {currentContracts.map((contract) => {
                                            const customer = allCustomers.find(c => c.id === contract.customerId);
                                            if (!customer) return null;
                                            return (
                                                <TableRow key={contract.id}>
                                                    <TableCell className="font-medium">{customer.name}</TableCell>
                                                    <TableCell>{customer.cpf || 'N/A'}</TableCell>
                                                    <TableCell>{contract.planName}</TableCell>
                                                    <TableCell>R$ {contract.price.toFixed(2)}</TableCell>
                                                    <TableCell>{format(parseISO(contract.transactionDate), 'dd/MM/yyyy')}</TableCell>
                                                    <TableCell>
                                                        <Badge variant={getStatusBadgeVariant(contract.status)}>{contract.status}</Badge>
                                                    </TableCell>
                                                    <TableCell className="text-right">
                                                         <DropdownMenu>
                                                            <DropdownMenuTrigger asChild>
                                                                <Button variant="ghost" className="h-8 w-8 p-0">
                                                                    <span className="sr-only">Abrir menu</span>
                                                                    <MoreVertical className="h-4 w-4" />
                                                                </Button>
                                                            </DropdownMenuTrigger>
                                                            <DropdownMenuContent align="end">
                                                                <DropdownMenuItem onSelect={() => handleViewContractDetails(contract.id)}>
                                                                    <Eye className="mr-2 h-4 w-4" /> Ver Detalhes
                                                                </DropdownMenuItem>
                                                            </DropdownMenuContent>
                                                        </DropdownMenu>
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
