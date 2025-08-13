"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { useEffect, useState } from "react"
import { format, parseISO } from "date-fns"
import { Check, ChevronsUpDown } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { Customer, addContract, customers as allCustomers } from "@/lib/data"
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "./ui/command"
import { cn } from "@/lib/utils"

const contractFormSchema = z.object({
  customerId: z.string().min(1, "Por favor, selecione um cliente."),
  planName: z.enum(['PLANO BARBA GOLD', 'CABELO GOLD', 'MEDIO GOLD', 'PREMIUM GOLD'], {
    required_error: "Por favor, selecione um plano."
  }),
  price: z.coerce.number().min(1, "O valor deve ser maior que zero."),
  paymentMethod: z.string().min(1, "Por favor, selecione uma forma de pagamento."),
  transactionDate: z.date({ required_error: "A data da transação é obrigatória." }),
})

type ContractFormValues = z.infer<typeof contractFormSchema>

type NewContractFormProps = {
    onSuccess?: () => void;
}

const planPrices: Record<string, number> = {
    'PLANO BARBA GOLD': 176.00,
    'CABELO GOLD': 153.00,
    'MEDIO GOLD': 195.00,
    'PREMIUM GOLD': 233.00,
};

export function NewContractForm({ onSuccess }: NewContractFormProps) {
  const { toast } = useToast()
  const [popoverOpen, setPopoverOpen] = useState(false)

  const form = useForm<ContractFormValues>({
    resolver: zodResolver(contractFormSchema),
    defaultValues: {
      customerId: "",
      transactionDate: new Date(),
      price: 0,
    },
  })
  
  const selectedPlan = form.watch("planName");

  useEffect(() => {
    if (selectedPlan && planPrices[selectedPlan]) {
        form.setValue("price", planPrices[selectedPlan]);
    }
  }, [selectedPlan, form]);

  async function onSubmit(data: ContractFormValues) {
    try {
        await addContract({
            customerId: data.customerId,
            planName: data.planName,
            price: data.price,
            periodicity: 'Mensal',
            transactionDate: format(data.transactionDate, 'yyyy-MM-dd'),
            status: 'Ativo',
        });

        toast({
            title: "Contrato Adicionado!",
            description: `O plano ${data.planName} foi adicionado para o cliente.`,
        });
        
        if (onSuccess) {
            onSuccess();
        } else {
            form.reset();
        }

    } catch (error) {
        toast({
            variant: "destructive",
            title: "Erro ao salvar",
            description: "Não foi possível salvar o contrato. Tente novamente.",
        });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 pt-4">
        <FormField
            control={form.control}
            name="customerId"
            render={({ field }) => (
                <FormItem className="flex flex-col">
                    <FormLabel>Cliente</FormLabel>
                    <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
                        <PopoverTrigger asChild>
                            <FormControl>
                                <Button
                                    variant="outline"
                                    role="combobox"
                                    className={cn(
                                        "w-full justify-between",
                                        !field.value && "text-muted-foreground"
                                    )}
                                >
                                    {field.value
                                        ? allCustomers.find(
                                            (customer) => customer.id === field.value
                                        )?.name
                                        : "Selecione um cliente"}
                                    <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                </Button>
                            </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-[--radix-popover-trigger-width] p-0" align="start">
                            <Command>
                                <CommandInput placeholder="Pesquisar cliente..."/>
                                <CommandEmpty>Nenhum cliente encontrado.</CommandEmpty>
                                <CommandList>
                                    <CommandGroup>
                                        {allCustomers.map((customer) => (
                                            <CommandItem
                                                value={customer.name}
                                                key={customer.id}
                                                onSelect={() => {
                                                    form.setValue("customerId", customer.id)
                                                    setPopoverOpen(false)
                                                }}
                                            >
                                                <Check
                                                    className={cn(
                                                        "mr-2 h-4 w-4",
                                                        customer.id === field.value
                                                            ? "opacity-100"
                                                            : "opacity-0"
                                                    )}
                                                />
                                                {customer.name}
                                            </CommandItem>
                                        ))}
                                    </CommandGroup>
                                </CommandList>
                            </Command>
                        </PopoverContent>
                    </Popover>
                    <FormMessage />
                </FormItem>
            )}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
                control={form.control}
                name="planName"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Plano</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                        <SelectTrigger>
                            <SelectValue placeholder="Selecione o plano" />
                        </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            <SelectItem value="PLANO BARBA GOLD">PLANO BARBA GOLD</SelectItem>
                            <SelectItem value="CABELO GOLD">CABELO GOLD</SelectItem>
                            <SelectItem value="MEDIO GOLD">MEDIO GOLD</SelectItem>
                            <SelectItem value="PREMIUM GOLD">PREMIUM GOLD</SelectItem>
                        </SelectContent>
                    </Select>
                    <FormMessage />
                    </FormItem>
                )}
            />
            <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Valor</FormLabel>
                    <FormControl>
                        <Input type="number" placeholder="195.00" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
            />
        </div>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <FormField
                control={form.control}
                name="paymentMethod"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Forma de Pagamento</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                        <SelectTrigger>
                            <SelectValue placeholder="Selecione a forma de pagamento" />
                        </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            <SelectItem value="Boleto">Boleto</SelectItem>
                            <SelectItem value="Cartao de Credito">Cartão de Crédito</SelectItem>
                            <SelectItem value="PIX">PIX</SelectItem>
                        </SelectContent>
                    </Select>
                    <FormMessage />
                    </FormItem>
                )}
            />
             <FormField
                control={form.control}
                name="transactionDate"
                render={({ field }) => (
                     <FormItem className="flex flex-col pt-2">
                        <FormLabel>Data da Transação</FormLabel>
                        <FormControl>
                            <Input 
                                type="date"
                                value={field.value ? format(field.value, 'yyyy-MM-dd') : ''}
                                onChange={(e) => {
                                    if (e.target.value) {
                                        field.onChange(parseISO(e.target.value));
                                    }
                                }}
                                onBlur={field.onBlur}
                                name={field.name}
                                ref={field.ref}
                            />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />
        </div>

        <div className="flex justify-end">
          <Button type="submit" className="bg-accent hover:bg-accent/90 text-accent-foreground">
            Salvar Contrato
          </Button>
        </div>
      </form>
    </Form>
  )
}
