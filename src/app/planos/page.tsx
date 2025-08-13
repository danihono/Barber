
"use client"
import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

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
    return (
        <div className="p-4 sm:p-6 lg:p-8 space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">Nossos Planos de Assinatura</CardTitle>
                    <CardDescription>Escolha o plano ideal para seu estilo e economize.</CardDescription>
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
