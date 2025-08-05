"use client"
import * as React from "react";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { barbers, services, customers, Customer } from "@/lib/data";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { CalendarIcon, User, Scissors, Clock } from "lucide-react";

export default function AgendarPage() {
    const { toast } = useToast();
    const [cpf, setCpf] = React.useState("");
    const [isAuthenticated, setIsAuthenticated] = React.useState(false);
    const [authenticatedCustomer, setAuthenticatedCustomer] = React.useState<Customer | null>(null);
    const [selectedBarber, setSelectedBarber] = React.useState<string | null>(null);
    const [selectedService, setSelectedService] = React.useState<string | null>(null);
    const [selectedDate, setSelectedDate] = React.useState<Date | undefined>(new Date());
    const [selectedTime, setSelectedTime] = React.useState<string | null>(null);

    const handleLogin = () => {
        if (cpf) {
            const cleanInputCpf = cpf.replace(/\D/g, '');
            const customer = customers.find(c => c.cpf && c.cpf.replace(/\D/g, '') === cleanInputCpf);
            
            if (customer) {
                setAuthenticatedCustomer(customer);
                setIsAuthenticated(true);
            } else {
                toast({
                    variant: "destructive",
                    title: "CPF não encontrado",
                    description: "Não encontramos um cliente com o CPF fornecido. Verifique o número e tente novamente.",
                })
            }
        }
    }

    const timeSlots = Array.from({ length: (20 - 9) * 2 }, (_, i) => {
        const hour = Math.floor(i / 2) + 9;
        const minute = (i % 2) * 30;
        if (hour >= 20) return null;
        return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
    }).filter(Boolean) as string[];

    const isBookingComplete = selectedService && selectedDate && selectedBarber && selectedTime;

    const getBarberImage = (name: string) => {
        if (name === 'Everton') {
            return "https://storage.googleapis.com/aip-dev-sec-sandbox-2436f5.appspot.com/public/project_cltjq1n5u/users/user_cltjq1n63/1f313afc-8438-4b55-827c-411a7ef32095.png";
        }
        if (name === 'Raimundo') {
            return "https://storage.googleapis.com/aip-dev-sec-sandbox-2436f5.appspot.com/public/project_cltjq1n5u/users/user_cltjq1n63/f5b2484a-c0b7-4148-9366-e8581a646549.png";
        }
        if (name === 'Eduardo') {
            return "https://storage.googleapis.com/aip-dev-sec-sandbox-2436f5.appspot.com/public/project_cltjq1n5u/users/user_cltjq1n63/058e5e54-533a-442a-99e7-56e3de325797.png";
        }
        return `https://placehold.co/100x100.png`;
    }

    return (
        <div className="min-h-screen bg-muted/40 flex flex-col items-center justify-center p-4 antialiased">
            <div className="text-center mb-8">
                <h1 className="text-4xl font-bold font-headline text-primary">O Cartel Barbearia</h1>
                <p className="text-muted-foreground">Seu estilo, nossa paixão.</p>
            </div>

            <Card className="w-full max-w-5xl shadow-2xl">
                {!isAuthenticated ? (
                    <>
                        <CardHeader className="text-center">
                            <CardTitle className="text-3xl font-bold">Bem-vindo!</CardTitle>
                            <CardDescription>Para começar, digite seu CPF para identificarmos seu cadastro.</CardDescription>
                        </CardHeader>
                        <CardContent className="flex flex-col items-center gap-4 p-8">
                            <div className="w-full max-w-sm">
                                <Label htmlFor="cpf" className="sr-only">CPF</Label>
                                <Input 
                                    id="cpf" 
                                    placeholder="Digite seu CPF" 
                                    value={cpf} 
                                    onChange={(e) => setCpf(e.target.value)} 
                                    className="text-center text-lg"
                                />
                            </div>
                            <Button size="lg" onClick={handleLogin} disabled={!cpf}>Entrar e Agendar</Button>
                        </CardContent>
                    </>
                ) : (
                    <>
                        <CardHeader className="text-center">
                             {authenticatedCustomer ? (
                                <CardTitle className="text-3xl font-bold">Bem-vindo, {authenticatedCustomer.name.split(' ')[0]}!</CardTitle>
                            ) : (
                                <CardTitle className="text-3xl font-bold">Faça seu Agendamento</CardTitle>
                            )}
                            <CardDescription>Siga os passos abaixo para garantir seu horário conosco.</CardDescription>
                        </CardHeader>
                        <CardContent className="p-8 space-y-8">
                            {/* PASSO 1: SERVIÇO E DATA */}
                            <div className="p-6 border rounded-lg bg-background">
                                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2"><span className="flex items-center justify-center h-8 w-8 rounded-full bg-primary text-primary-foreground font-bold">1</span> Escolha o Serviço e a Data</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="flex flex-col gap-4">
                                         <div className="space-y-2">
                                            <Label className="font-semibold flex items-center gap-2"><Scissors className="w-4 h-4"/> Selecione o Serviço</Label>
                                            <Select onValueChange={setSelectedService}>
                                                <SelectTrigger className="w-full text-base py-6">
                                                    <SelectValue placeholder="Clique para ver os serviços" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {services.map(service => (
                                                        <SelectItem key={service.id} value={service.id} className="text-base">{service.name} - R${service.price.toFixed(2)}</SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>
                                    <div className="flex justify-center">
                                        <Calendar
                                            mode="single"
                                            selected={selectedDate}
                                            onSelect={setSelectedDate}
                                            className="rounded-md border"
                                            disabled={(date) => date < new Date(new Date().setHours(0,0,0,0))}
                                        />
                                    </div>
                                </div>
                            </div>
                            
                            {/* PASSO 2: PROFISSIONAL */}
                             {selectedService && selectedDate && (
                                <div className="p-6 border rounded-lg bg-background">
                                    <h3 className="text-xl font-semibold mb-4 flex items-center gap-2"><span className="flex items-center justify-center h-8 w-8 rounded-full bg-primary text-primary-foreground font-bold">2</span> Escolha o Profissional</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        {barbers.map(barber => (
                                            <Button 
                                                key={barber.id} 
                                                variant={selectedBarber === barber.id ? 'default' : 'outline'}
                                                className="h-auto p-4 flex flex-col gap-2 transition-transform transform hover:scale-105"
                                                onClick={() => setSelectedBarber(barber.id)}
                                            >
                                                <Image src={getBarberImage(barber.name)} alt={barber.name} width={80} height={80} className="rounded-full border-2 border-primary object-cover" data-ai-hint="man portrait" />
                                                <span className="font-bold text-lg">{barber.name}</span>
                                            </Button>
                                        ))}
                                    </div>
                                </div>
                             )}

                            {/* PASSO 3: HORÁRIO */}
                            {selectedBarber && (
                                <div className="p-6 border rounded-lg bg-background">
                                    <h3 className="text-xl font-semibold mb-4 flex items-center gap-2"><span className="flex items-center justify-center h-8 w-8 rounded-full bg-primary text-primary-foreground font-bold">3</span> Escolha o Horário</h3>
                                    <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-3">
                                        {timeSlots.map(time => (
                                            <Button 
                                                key={time} 
                                                variant={selectedTime === time ? 'default' : 'outline'}
                                                onClick={() => setSelectedTime(time)}
                                            >
                                                {time}
                                            </Button>
                                        ))}
                                    </div>
                                </div>
                            )}

                             <div className="mt-8 flex justify-end">
                                <Button size="lg" disabled={!isBookingComplete}>Confirmar Agendamento</Button>
                            </div>
                        </CardContent>
                    </>
                )}
            </Card>
        </div>
    );
}
