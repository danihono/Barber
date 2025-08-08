"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { useCallback, useEffect } from "react"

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
import { Customer, addCustomer, updateCustomer } from "@/lib/data"

const customerFormSchema = z.object({
  name: z.string().min(2, "O nome deve ter pelo menos 2 caracteres."),
  email: z.string().email("Por favor, insira um endereço de e-mail válido.").optional().or(z.literal('')),
  howDidYouHear: z.string().min(1, "Por favor, selecione uma opção.").optional(),
  phone: z.string().min(10, "Por favor, insira um número de telefone válido."),
  birthDate: z.string().optional(), // Could be improved with a date picker and date validation
  cpf: z.string().optional(),
  zipCode: z.string().optional(),
  street: z.string().optional(),
  neighborhood: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  number: z.string().optional(),
})

type CustomerFormValues = z.infer<typeof customerFormSchema>

type NewCustomerFormProps = {
    customer?: Customer | null;
    onSuccess?: () => void;
}

export function NewCustomerForm({ customer, onSuccess }: NewCustomerFormProps) {
  const { toast } = useToast()

  const form = useForm<CustomerFormValues>({
    resolver: zodResolver(customerFormSchema),
    defaultValues: {
      name: "",
      email: "",
      howDidYouHear: "",
      phone: "",
      birthDate: "",
      cpf: "",
      zipCode: "",
      street: "",
      neighborhood: "",
      city: "",
      state: "",
      number: "",
    },
  })

  useEffect(() => {
    if (customer) {
        form.reset({
            name: customer.name,
            email: customer.email,
            phone: customer.phone,
            birthDate: customer.birthDate,
            cpf: customer.cpf,
            howDidYouHear: customer.howDidYouHear,
            street: customer.address?.street,
            neighborhood: customer.address?.neighborhood,
            city: customer.address?.city,
            state: customer.address?.state,
            number: customer.address?.number,
            zipCode: customer.address?.zipCode,
        })
    }
  }, [customer, form])

  const handleZipCodeBlur = useCallback(async (event: React.FocusEvent<HTMLInputElement>) => {
    const zipCode = event.target.value.replace(/\D/g, '');
    if (zipCode.length !== 8) {
      return;
    }

    try {
      const response = await fetch(`https://viacep.com.br/ws/${zipCode}/json/`);
      const data = await response.json();

      if (data.erro) {
        toast({
          variant: "destructive",
          title: "CEP não encontrado",
          description: "Por favor, verifique o CEP digitado.",
        });
        return;
      }

      form.setValue('street', data.logradouro);
      form.setValue('neighborhood', data.bairro);
      form.setValue('city', data.localidade);
      form.setValue('state', data.uf);
      
      toast({
        title: "Endereço preenchido",
        description: "O endereço foi preenchido automaticamente.",
      })

    } catch (error) {
      toast({
        variant: "destructive",
        title: "Erro ao buscar CEP",
        description: "Não foi possível buscar o endereço. Tente novamente.",
      });
    }
  }, [form, toast]);

  async function onSubmit(data: CustomerFormValues) {
    const customerData = {
        name: data.name,
        email: data.email || '',
        phone: data.phone,
        birthDate: data.birthDate,
        cpf: data.cpf,
        howDidYouHear: data.howDidYouHear,
        address: {
            street: data.street || '',
            neighborhood: data.neighborhood || '',
            city: data.city || '',
            state: data.state || '',
            number: data.number || '',
            zipCode: data.zipCode || ''
        }
    };

    try {
        if (customer) {
            // Update existing customer
            await updateCustomer(customer.id, customerData);
            toast({
                title: "Cliente Atualizado!",
                description: `As informações de ${data.name} foram atualizadas com sucesso.`,
            });
        } else {
            // Add new customer
            await addCustomer(customerData);
            toast({
                title: "Cliente Adicionado!",
                description: `${data.name} foi adicionado com sucesso.`,
            });
        }
        
        if (onSuccess) {
            onSuccess();
        } else {
            form.reset();
        }

    } catch (error) {
        toast({
            variant: "destructive",
            title: "Erro ao salvar",
            description: "Não foi possível salvar as informações do cliente. Tente novamente.",
        });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Nome Completo</FormLabel>
                        <FormControl>
                            <Input placeholder="Ex: João da Silva" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                            <Input type="email" placeholder="Ex: joao.silva@email.com" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                
                <FormField
                    control={form.control}
                    name="howDidYouHear"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Como Conheceu</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Selecione como conheceu a barbearia" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                            <SelectItem value="indicacao">Indicação</SelectItem>
                            <SelectItem value="instagram">Instagram</SelectItem>
                            <SelectItem value="google">Google</SelectItem>
                            <SelectItem value="fachada">Passou em frente</SelectItem>
                            <SelectItem value="outro">Outro</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                
                 <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Telefone</FormLabel>
                        <FormControl>
                            <Input placeholder="Ex: (19) 99999-9999" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                <div className="grid grid-cols-2 gap-4">
                    <FormField
                        control={form.control}
                        name="birthDate"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Data de Nascimento</FormLabel>
                            <FormControl>
                                <Input placeholder="DD/MM/AAAA" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="cpf"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>CPF</FormLabel>
                            <FormControl>
                                <Input placeholder="000.000.000-00" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>
            </div>
            <div className="space-y-4">
                 <FormField
                    control={form.control}
                    name="zipCode"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>CEP</FormLabel>
                        <FormControl>
                            <Input placeholder="12345-678" {...field} onBlur={handleZipCodeBlur} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="street"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Logradouro</FormLabel>
                        <FormControl>
                            <Input placeholder="Ex: Rua das Flores" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="neighborhood"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Bairro</FormLabel>
                        <FormControl>
                            <Input placeholder="Ex: Centro" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                <div className="grid grid-cols-3 gap-4">
                    <FormField
                        control={form.control}
                        name="city"
                        render={({ field }) => (
                            <FormItem className="col-span-2">
                            <FormLabel>Cidade</FormLabel>
                            <FormControl>
                                <Input placeholder="Ex: Vinhedo" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="state"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>UF</FormLabel>
                            <FormControl>
                                <Input placeholder="SP" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>
                <FormField
                        control={form.control}
                        name="number"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Número</FormLabel>
                            <FormControl>
                                <Input placeholder="123" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
            </div>
        </div>
        <div className="flex justify-end">
          <Button type="submit" className="bg-accent hover:bg-accent/90 text-accent-foreground">
            {customer ? "Salvar Alterações" : "Salvar Cliente"}
          </Button>
        </div>
      </form>
    </Form>
  )
}
