"use client"
import * as React from "react";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { barbers, services, customers, Customer, addAppointment, fetchCustomers } from "@/lib/data";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { CalendarIcon, User, Scissors, Clock } from "lucide-react";
import { format } from "date-fns";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function AgendarPage() {
    const { toast } = useToast();
    const [allCustomers, setAllCustomers] = React.useState<Customer[]>([]);
    const [loginInput, setLoginInput] = React.useState("");
    const [isAuthenticated, setIsAuthenticated] = React.useState(false);
    const [authenticatedCustomer, setAuthenticatedCustomer] = React.useState<Customer | null>(null);
    const [selectedBarber, setSelectedBarber] = React.useState<string | null>(null);
    const [selectedService, setSelectedService] = React.useState<string | null>(null);
    const [selectedDate, setSelectedDate] = React.useState<Date | undefined>(new Date());
    const [selectedTime, setSelectedTime] = React.useState<string | null>(null);

     React.useEffect(() => {
        const loadData = async () => {
            const fetched = await fetchCustomers();
            setAllCustomers(fetched);
        };
        loadData();
    }, []);

    const handleLogin = () => {
        if (loginInput) {
            const cleanInputPhone = loginInput.replace(/\D/g, '');
            const customer = allCustomers.find(c => c.phone.replace(/\D/g, '') === cleanInputPhone);
            
            if (customer) {
                setAuthenticatedCustomer(customer);
                setIsAuthenticated(true);
            } else {
                toast({
                    variant: "destructive",
                    title: "Cliente não encontrado",
                    description: "Não encontramos um cliente com o telefone fornecido. Verifique o número e tente novamente.",
                })
            }
        }
    }

    const handleBooking = async () => {
        if (isBookingComplete && authenticatedCustomer) {
            const service = services.find(s => s.id === selectedService);
            if (!service || !selectedDate) return;

            try {
                await addAppointment({
                    customerId: authenticatedCustomer.id,
                    barberId: selectedBarber!,
                    serviceIds: [selectedService!],
                    date: selectedDate,
                    time: selectedTime!,
                    status: 'agendado' as const,
                    origin: 'app' as const,
                });

                toast({
                    title: "Agendamento Confirmado!",
                    description: `Seu horário foi marcado com sucesso para ${format(selectedDate, 'dd/MM/yyyy')} às ${selectedTime}.`,
                });
                
                // Reset state after booking
                setSelectedBarber(null);
                setSelectedService(null);
                setSelectedDate(new Date());
                setSelectedTime(null);
            } catch (error) {
                 toast({
                    variant: "destructive",
                    title: "Erro no Agendamento",
                    description: "Ocorreu um erro ao salvar seu agendamento. Tente novamente.",
                });
            }

        } else {
             toast({
                variant: "destructive",
                title: "Erro no Agendamento",
                description: "Por favor, preencha todos os campos para continuar.",
            })
        }
    };


    const timeSlots = Array.from({ length: (20 - 9) * 2 }, (_, i) => {
        const hour = Math.floor(i / 2) + 9;
        const minute = (i % 2) * 30;
        if (hour >= 20) return null;
        return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
    }).filter(Boolean) as string[];

    const isBookingComplete = selectedService && selectedDate && selectedBarber && selectedTime;

    const getBarberImage = (name: string) => {
        if (name === 'Everton') {
            return "https://i.postimg.cc/RqbTZn2b/kling-20250805-Image-Reference-An-ultra-2024-0.png";
        }
        if (name === 'Raimundo') {
            return "https://i.postimg.cc/bdvTPRVt/kling-20250805-Image-Reference-An-ultra-r-2072-0.png";
        }
        if (name === 'Eduardo') {
            return "https://i.postimg.cc/F7dVdH4F/kling-20250805-Image-Reference-An-ultra-r-2070-0.png";
        }
        return `https://placehold.co/100x100.png`;
    }

    return (
        <div className="min-h-screen bg-muted/40 flex flex-col items-center justify-start sm:justify-center p-4 antialiased">
            <div className="text-center my-6">
                <h1 className="text-4xl font-bold font-headline text-primary">O Cartel Barbearia</h1>
                <p className="text-muted-foreground">Seu estilo, nossa paixão.</p>
            </div>

            <Card className="w-full max-w-5xl shadow-2xl">
                {!isAuthenticated ? (
                    <>
                        <CardHeader className="text-center">
                            <CardTitle className="text-2xl sm:text-3xl font-bold">Bem-vindo!</CardTitle>
                            <CardDescription>Para começar, digite seu número de telefone para identificarmos seu cadastro.</CardDescription>
                        </CardHeader>
                        <CardContent className="flex flex-col items-center gap-4 p-6 sm:p-8">
                            <div className="w-full max-w-sm">
                                <Label htmlFor="login" className="sr-only">Telefone</Label>
                                <Input 
                                    id="login" 
                                    placeholder="Digite seu número de telefone" 
                                    value={loginInput} 
                                    onChange={(e) => setLoginInput(e.target.value)} 
                                    className="text-center text-lg"
                                />
                            </div>
                            <Button size="lg" onClick={handleLogin} disabled={!loginInput}>Entrar e Agendar</Button>
                        </CardContent>
                    </>
                ) : (
                    <>
                        <CardHeader className="text-center">
                             {authenticatedCustomer ? (
                                <CardTitle className="text-2xl sm:text-3xl font-bold">Bem-vindo, {authenticatedCustomer.name.split(' ')[0]}!</CardTitle>
                            ) : (
                                <CardTitle className="text-2xl sm:text-3xl font-bold">Faça seu Agendamento</CardTitle>
                            )}
                            <CardDescription>Siga os passos abaixo para garantir seu horário conosco.</CardDescription>
                        </CardHeader>
                        <CardContent className="p-4 sm:p-8 space-y-6">
                            <ScrollArea className="h-[calc(100vh-22rem)] sm:h-auto">
                                <div className="p-1 sm:p-2 space-y-6">
                                    {/* PASSO 1: SERVIÇO E DATA */}
                                    <div className="p-4 sm:p-6 border rounded-lg bg-background">
                                        <h3 className="text-lg sm:text-xl font-semibold mb-4 flex items-center gap-2"><span className="flex items-center justify-center h-8 w-8 rounded-full bg-primary text-primary-foreground font-bold shrink-0">1</span> Escolha o Serviço e a Data</h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                                                    className="rounded-md border p-0 sm:p-3"
                                                    disabled={(date) => date < new Date(new Date().setHours(0,0,0,0))}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    
                                    {/* PASSO 2: PROFISSIONAL */}
                                    {selectedService && selectedDate && (
                                        <div className="p-4 sm:p-6 border rounded-lg bg-background">
                                            <h3 className="text-lg sm:text-xl font-semibold mb-4 flex items-center gap-2"><span className="flex items-center justify-center h-8 w-8 rounded-full bg-primary text-primary-foreground font-bold shrink-0">2</span> Escolha o Profissional</h3>
                                            <div className="grid grid-cols-3 gap-2 sm:gap-4">
                                                {barbers.map(barber => (
                                                    <Button 
                                                        key={barber.id} 
                                                        variant={selectedBarber === barber.id ? 'default' : 'outline'}
                                                        className="h-auto p-2 flex flex-col gap-2 transition-transform transform hover:scale-105"
                                                        onClick={() => setSelectedBarber(barber.id)}
                                                    >
                                                        <Image src={getBarberImage(barber.name)} alt={barber.name} width={60} height={60} className="rounded-full border-2 border-primary object-cover" data-ai-hint="man portrait" />
                                                        <span className="font-bold text-sm sm:text-lg">{barber.name}</span>
                                                    </Button>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* PASSO 3: HORÁRIO */}
                                    {selectedBarber && (
                                        <div className="p-4 sm:p-6 border rounded-lg bg-background">
                                            <h3 className="text-lg sm:text-xl font-semibold mb-4 flex items-center gap-2"><span className="flex items-center justify-center h-8 w-8 rounded-full bg-primary text-primary-foreground font-bold shrink-0">3</span> Escolha o Horário</h3>
                                            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2 sm:gap-3">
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
                                </div>
                             </ScrollArea>
                             <div className="mt-6 flex justify-end px-1 sm:px-2">
                                <Button size="lg" disabled={!isBookingComplete} onClick={handleBooking}>Confirmar Agendamento</Button>
                            </div>
                        </CardContent>
                    </>
                )}
            </Card>
        </div>
    );
}
    
