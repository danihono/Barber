import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const plans = [
    {
        name: "PLANO BARBA GOLD",
        price: "176,00",
        features: [
            "Acesso a cortes de barba ilimitados",
            "Produtos especiais para barba",
            "Descontos em outros serviços"
        ]
    },
    {
        name: "CABELO GOLD",
        price: "153,00",
        features: [
            "Acesso a cortes de cabelo ilimitados",
            "Tratamentos capilares",
            "Descontos em produtos"
        ]
    },
    {
        name: "MEDIO GOLD",
        price: "195,00",
        features: [
            "Combinação de cortes de cabelo e barba",
            "Produtos para cabelo e barba",
            "Prioridade de agendamento"
        ]
    },
    {
        name: "PREMIUM GOLD",
        price: "233,00",
        features: [
            "Todos os serviços inclusos",
            "Acesso VIP",
            "Bebidas de cortesia"
        ]
    }
];

export default function PlanosPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">Nossos Planos de Assinatura</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {plans.map((plan, index) => (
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
