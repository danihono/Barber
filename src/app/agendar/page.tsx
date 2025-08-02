"use client"
import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { barbers, services } from "@/lib/data";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

export default function AgendarPage() {
    const [selectedBarber, setSelectedBarber] = React.useState<string | null>(null);
    const [selectedService, setSelectedService] = React.useState<string | null>(null);

    return (
        <div className="min-h-screen bg-muted/40 flex items-center justify-center p-4">
            <Card className="w-full max-w-4xl shadow-2xl">
                <CardHeader className="text-center">
                    <CardTitle className="text-3xl font-bold">Faça seu Agendamento</CardTitle>
                    <CardDescription>Selecione o profissional, o serviço e o melhor horário para você.</CardDescription>
                </CardHeader>
                <CardContent className="p-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Coluna de Seleção */}
                        <div className="flex flex-col gap-6">
                            <div>
                                <h3 className="text-lg font-semibold mb-2">1. Escolha o Profissional</h3>
                                 <Select onValueChange={setSelectedBarber}>
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Selecione o barbeiro" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {barbers.map(barber => (
                                            <SelectItem key={barber.id} value={barber.id}>{barber.name}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                             <div>
                                <h3 className="text-lg font-semibold mb-2">2. Escolha o Serviço</h3>
                                <Select onValueChange={setSelectedService}>
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Selecione o serviço" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {services.map(service => (
                                            <SelectItem key={service.id} value={service.id}>{service.name} - R${service.price.toFixed(2)}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        {/* Coluna da Agenda (Placeholder) */}
                        <div className="flex flex-col items-center justify-center border-2 border-dashed rounded-lg p-8 bg-muted/50">
                            <h3 className="text-lg font-semibold mb-2 text-muted-foreground">3. Horários Disponíveis</h3>
                            <p className="text-center text-muted-foreground">
                                {selectedBarber ? "Selecione um dia para ver os horários." : "Selecione um profissional para ver a agenda."}
                            </p>
                            {/* A lógica da agenda virá aqui */}
                        </div>
                    </div>
                     <div className="mt-8 flex justify-end">
                        <Button size="lg" disabled={!selectedBarber || !selectedService}>Confirmar Agendamento</Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}