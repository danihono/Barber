import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { customers } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { NewCustomerDialog } from "./new-customer-dialog";
import { MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuLabel, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";

export function CustomerView() {

    const getPlanBadgeVariant = (plan: 'None' | 'Basic' | 'Premium') => {
        switch (plan) {
            case 'Premium': return 'default';
            case 'Basic': return 'secondary';
            default: return 'outline';
        }
    }

    return (
        <Card className="shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="font-headline">Customers</CardTitle>
                <NewCustomerDialog />
            </CardHeader>
            <CardContent>
                <div className="rounded-lg border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead className="hidden md:table-cell">Contact</TableHead>
                                <TableHead>Plan Status</TableHead>
                                <TableHead className="hidden sm:table-cell">Next Payment</TableHead>
                                <TableHead><span className="sr-only">Actions</span></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {customers.map((customer) => (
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
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" className="h-8 w-8 p-0">
                                                    <span className="sr-only">Open menu</span>
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                <DropdownMenuItem>Edit Customer</DropdownMenuItem>
                                                <DropdownMenuItem>View Payment History</DropdownMenuItem>
                                                <DropdownMenuSeparator />
                                                <DropdownMenuItem className="text-destructive focus:bg-destructive/10 focus:text-destructive">Delete Customer</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    );
}
