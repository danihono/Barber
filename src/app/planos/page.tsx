
"use client"
import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Search, User, FileText, Calendar, DollarSign, BadgeInfo, MoreVertical } from "lucide-react";
import { customers, contracts, Customer, Contract } from "@/lib/data";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Badge } from "@/components/ui/badge";
import { format, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";

const allPlans = [
    {
        name: "PLANO BARBA GOLD",
        price: "176,00",
        features: [
            "Barba ilimitada"
        ]
    },
    {
        name: "CABELO GOLD",
        price: "153,00",
        features: [
            "Cabelo ilimitado"
        ]
    },
    {
        name: "MEDIO GOLD",
        price: "195,00",
        features: [
            "Corte máquina e barba ilimitados"
        ]
    },
    {
        name: "PREMIUM GOLD",
        price: "233,00",
        features: [
            "Barba e cabelo ilimitados"
        ]
    }
];

export default function PlanosPage() {
    const [searchQuery, setSearchQuery] = React.useState("");
    const [selectedCustomer, setSelectedCustomer] = React.useState<Customer | null>(null);
    const [customerContract, setCustomerContract] = React.useState<Contract | null>(null);
    const [isPopoverOpen, setIsPopoverOpen] = React.useState(false);

    const filteredCustomers = searchQuery
        ? customers.filter(customer =>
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


    return (
        <div className="p-4 sm:p-6 lg:p-8 space-y-6">
             <Card>
                <CardHeader>
                    <CardTitle>Consultar Assinatura de Cliente</CardTitle>
                    <CardDescription>Pesquise por um cliente para ver os detalhes da sua assinatura ativa.</CardDescription>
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
                                         <Button variant="ghost" size="icon">
                                            <MoreVertical className="w-5 h-5" />
                                        </Button>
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
                    <CardTitle className="font-headline text-2xl">Nossos Planos de Assinatura</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {allPlans.map((plan, index) => (
                            <Card key={index} className="flex flex-col shadow-lg rounded-lg overflow-hidden">
                                <CardHeader className="bg-primary/10">
                                    <CardTitle className="text-xl text-primary font-bold text-center">{plan.name}</CardTitle>
                                </CardHeader>
                                <CardContent className="p-6 flex-grow flex flex-col">
                                    <div className="text-center mb-4">
                                        <span className="text-4xl font-extrabold">R${plan.price}</span>
                                        <span className="text-muted-foreground">/mês</span>
                                    </div>
                                    <ul className="space-y-3 mb-6 text-sm flex-grow">
                                        {plan.features.map((feature, i) => (
                                            <li key={i} className="flex items-center">
                                                <Check className="h-5 w-5 text-green-500 mr-2 shrink-0" />
                                                <span className="text-muted-foreground">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <Button className="w-full mt-auto bg-accent hover:bg-accent/90 text-accent-foreground font-bold">
                                        Assinar Plano
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
