"use client"
import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { fetchCustomers } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { NewCustomerDialog } from "./new-customer-dialog";
import { MoreHorizontal, Search, Users, Eye, Edit } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuLabel, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { Input } from "./ui/input";
import { CustomerDetailsDialog } from "./customer-details-dialog";
import { EditCustomerDialog } from "./edit-customer-dialog"; // Import EditCustomerDialog
import type { Customer } from "@/lib/data";


export function CustomerView() {
    const [customers, setCustomers] = React.useState<Customer[]>([]);
    const [loading, setLoading] = React.useState(true);
    const [searchQuery, setSearchQuery] = React.useState("");
    const [selectedCustomer, setSelectedCustomer] = React.useState<Customer | null>(null);
    const [isDetailsOpen, setIsDetailsOpen] = React.useState(false);
    const [isEditOpen, setIsEditOpen] = React.useState(false); // State for edit dialog

    React.useEffect(() => {
        const loadCustomers = async () => {
            setLoading(true);
            const fetchedCustomers = await fetchCustomers();
            setCustomers(fetchedCustomers);
            setLoading(false);
        };
        loadCustomers();
    }, []);


    const getPlanBadgeVariant = (plan: 'Nenhum' | 'PLANO BARBA GOLD' | 'CABELO GOLD' | 'MEDIO GOLD' | 'PREMIUM GOLD') => {
        switch (plan) {
            case 'PREMIUM GOLD': return 'default';
            case 'CABELO GOLD': return 'secondary';
            case 'MEDIO GOLD': return 'secondary';
            case 'PLANO BARBA GOLD': return 'secondary';
            default: return 'outline';
        }
    }

    const handleViewDetails = (customer: Customer) => {
        setSelectedCustomer(customer);
        setIsDetailsOpen(true);
    }

    const handleEdit = (customer: Customer) => {
        setSelectedCustomer(customer);
        setIsEditOpen(true);
    }

    const filteredCustomers = customers.filter(customer =>
        customer.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const totalCustomers = customers.length;

    return (
        <>
            <Card className="shadow-lg">
                <CardHeader className="flex flex-row items-center justify-between gap-4">
                    <CardTitle className="font-headline">Clientes</CardTitle>
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 bg-muted/50 p-2 rounded-md">
                            <Users className="h-5 w-5 text-muted-foreground" />
                            <span className="text-sm font-semibold">{totalCustomers}</span>
                            <span className="text-sm text-muted-foreground">Clientes</span>
                        </div>
                        <div className="relative w-full max-w-sm">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                type="search"
                                placeholder="Pesquisar cliente..."
                                className="pl-8"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <NewCustomerDialog />
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="rounded-lg border">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Nome</TableHead>
                                    <TableHead className="hidden md:table-cell">Contato</TableHead>
                                    <TableHead>Status do Plano</TableHead>
                                    <TableHead className="hidden sm:table-cell">Próximo Pagamento</TableHead>
                                    <TableHead><span className="sr-only">Ações</span></TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {loading ? (
                                    <TableRow>
                                        <TableCell colSpan={5} className="h-24 text-center">
                                            Carregando clientes...
                                        </TableCell>
                                    </TableRow>
                                ) : filteredCustomers.length > 0 ? (
                                    filteredCustomers.map((customer) => (
                                        <TableRow key={customer.id}>
                                            <TableCell className="font-medium">{customer.name}</TableCell>
                                            <TableCell className="hidden md:table-cell">
                                                <div className="text-sm text-muted-foreground">{customer.email}</div>
                                                <div className="text-sm text-muted-foreground">{customer.phone}</div>
                                            </TableCell>
                                            <TableCell>
                                                <Badge variant={getPlanBadgeVariant(customer.plan)} className="capitalize">{customer.plan}</Badge>
                                            </TableCell>
                                            <TableCell className="hidden sm:table-cell">{customer.nextPayment || 'N/A'}</TableCell>
                                            <TableCell className="text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleViewDetails(customer)}>
                                                        <Eye className="h-4 w-4" />
                                                        <span className="sr-only">Ver Detalhes</span>
                                                    </Button>
                                                    <DropdownMenu>
                                                        <DropdownMenuTrigger asChild>
                                                            <Button variant="ghost" className="h-8 w-8 p-0">
                                                                <span className="sr-only">Abrir menu</span>
                                                                <MoreHorizontal className="h-4 w-4" />
                                                            </Button>
                                                        </DropdownMenuTrigger>
                                                        <DropdownMenuContent align="end">
                                                            <DropdownMenuLabel>Ações</DropdownMenuLabel>
                                                            <DropdownMenuItem onSelect={() => handleViewDetails(customer)}>Ver Detalhes</DropdownMenuItem>
                                                            <DropdownMenuItem onSelect={() => handleEdit(customer)}>Editar Cliente</DropdownMenuItem>
                                                            <DropdownMenuItem>Ver Histórico de Pagamento</DropdownMenuItem>
                                                            <DropdownMenuSeparator />
                                                            <DropdownMenuItem className="text-destructive focus:bg-destructive/10 focus:text-destructive">Excluir Cliente</DropdownMenuItem>
                                                        </DropdownMenuContent>
                                                    </DropdownMenu>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={5} className="h-24 text-center">
                                            Nenhum cliente encontrado.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
            {selectedCustomer && (
                <CustomerDetailsDialog 
                    customer={selectedCustomer}
                    open={isDetailsOpen}
                    onOpenChange={setIsDetailsOpen}
                />
            )}
             {selectedCustomer && (
                <EditCustomerDialog 
                    customer={selectedCustomer}
                    open={isEditOpen}
                    onOpenChange={setIsEditOpen}
                />
            )}
        </>
    );
}
