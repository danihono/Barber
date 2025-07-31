"use client"
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Calendar, Users, BarChart2, DollarSign, CreditCard, ChevronDown, UserCheck, UserX, CalendarOff, FileText, Package, Briefcase, Award, History, ShoppingCart, TrendingUp, Landmark, FileSignature, UserMinus, PlusCircle } from 'lucide-react';
import { SidebarMenuItem, SidebarMenuButton, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem } from '@/components/ui/sidebar';
import React from 'react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { cn } from '@/lib/utils';

const links = [
    { href: '/', label: 'Agendamentos', icon: Calendar, tooltip: "Agendamentos" },
    {
        label: 'Gestão',
        icon: Users,
        tooltip: "Gestão",
        subLinks: [
            { href: '/customers', label: 'Clientes', icon: Users, tooltip: "Clientes" },
            { href: '/pre-approved-customers', label: 'Cliente pré-aprovado', icon: UserCheck, tooltip: 'Clientes Pré-Aprovados' },
            { href: '/pre-canceled-customers', label: 'Cliente pré-cancelado', icon: UserX, tooltip: 'Clientes Pré-Cancelados' },
            { href: '/holiday-hours', label: 'Horários de feriados', icon: CalendarOff, tooltip: 'Horários de Feriados' },
        ]
    },
    {
        label: 'Relatórios',
        icon: BarChart2,
        tooltip: "Relatórios",
        subLinks: [
            { href: '/reports/management', label: 'Gestão', icon: Briefcase, tooltip: "Relatório de Gestão" },
            { href: '/reports/stock', label: 'Estoque', icon: Package, tooltip: "Relatório de Estoque" },
            { href: '/reports/professional', label: 'Profissional', icon: Award, tooltip: "Relatório de Profissional" },
            { href: '/reports/subscriptions', label: 'Assinaturas', icon: CreditCard, tooltip: "Relatório de Assinaturas" },
            {
                label: 'Financeiro',
                icon: Landmark,
                tooltip: "Financeiro",
                subLinks: [
                    { href: '/financeiro/vendas', label: 'Vendas', icon: ShoppingCart, tooltip: "Vendas" },
                    { href: '/financeiro/formas-de-pagamento', label: 'Formas de pagamento', icon: CreditCard, tooltip: "Formas de Pagamento" },
                    { href: '/financeiro/faturamento', label: 'Faturamento', icon: TrendingUp, tooltip: "Faturamento" },
                    { href: '/financeiro/historico-de-movimentacoes', label: 'Histórico de movimentações', icon: History, tooltip: "Histórico de Movimentações" },
                    { href: '/financeiro/faturamento-simplificado', label: 'Faturamento simplificado', icon: FileText, tooltip: "Faturamento Simplificado" },
                ]
            },
        ]
    },
    {
        label: 'Caixa',
        icon: DollarSign,
        tooltip: "Caixa",
        subLinks: [
            { href: '/caixa/comandas', label: 'Comandas', icon: FileText, tooltip: "Comandas" },
            { href: '/caixa/caixas', label: 'Caixas', icon: FileText, tooltip: "Caixas" },
            { href: '/caixa/historico-de-caixas', label: 'Histórico de Caixas', icon: History, tooltip: "Histórico de Caixas" },
        ]
    },
    { href: '/planos', label: 'Planos', icon: FileText, tooltip: "Planos" },
    {
        label: 'Assinaturas',
        icon: CreditCard,
        tooltip: "Assinaturas",
        subLinks: [
            { href: '/subscriptions/subscriber-count', label: 'Quantidade de Assinantes', icon: Users, tooltip: "Quantidade de Assinantes" },
            { href: '/subscriptions/cancellations-by-period', label: 'Cancelados por Período', icon: UserMinus, tooltip: "Cancelados por Período" },
            { href: '/subscriptions/new-sales-by-period', label: 'Vendas Novas por Período', icon: PlusCircle, tooltip: "Vendas Novas por Período" },
            { href: '/subscriptions/transaction-history', label: 'Histórico de Transações', icon: History, tooltip: "Histórico de Transações" },
            { href: '/subscriptions/sales-by-origin', label: 'Vendas por Origem', icon: Landmark, tooltip: "Vendas por Origem" },
            { href: '/subscriptions/subscription-changes', label: 'Alterações nas Assinaturas', icon: FileSignature, tooltip: "Alterações nas Assinaturas" },
        ]
    },
    { href: '/contratos', label: 'Contratos/Vendas', icon: FileSignature, tooltip: "Contratos/Vendas" },
];

function checkActive(pathname: string, link: any): boolean {
    if (link.href && pathname.startsWith(link.href)) {
        if (link.href === '/') {
            return pathname === '/';
        }
        return true;
    }
    if (link.subLinks) {
        return link.subLinks.some((sub: any) => checkActive(pathname, sub));
    }
    return false;
}

export function MainNav() {
    const pathname = usePathname();

    const renderLinks = (links: any[], isSubmenu = false, level = 0): React.ReactNode[] => {
        return links.map((link, index) => {
            const uniqueKey = `${link.label}-${level}-${index}`;
            const isActive = checkActive(pathname, link);

            if (link.subLinks) {
                return (
                    <SidebarMenuItem key={uniqueKey}>
                        <Collapsible>
                            <CollapsibleTrigger asChild>
                                <SidebarMenuButton
                                    isActive={isActive}
                                    tooltip={link.tooltip}
                                    className="w-full"
                                >
                                    {link.icon && <link.icon />}
                                    <span className="group-data-[collapsible=icon]:hidden">{link.label}</span>
                                    <ChevronDown className="ml-auto h-4 w-4 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                                </SidebarMenuButton>
                            </CollapsibleTrigger>
                            <CollapsibleContent>
                                <SidebarMenuSub className="gap-4">
                                    {renderLinks(link.subLinks, true, level + 1)}
                                </SidebarMenuSub>
                            </CollapsibleContent>
                        </Collapsible>
                    </SidebarMenuItem>
                );
            }
            
            if (isSubmenu) {
                return (
                     <SidebarMenuSubItem key={uniqueKey}>
                        <SidebarMenuSubButton asChild isActive={pathname === link.href}>
                           <Link href={link.href!}>{link.label}</Link>
                        </SidebarMenuSubButton>
                     </SidebarMenuSubItem>
                )
            }

            return (
                <SidebarMenuItem key={uniqueKey}>
                    <SidebarMenuButton asChild isActive={pathname === link.href} tooltip={link.tooltip}>
                        <Link href={link.href!}>
                            {link.icon && <link.icon />}
                            <span className="group-data-[collapsible=icon]:hidden">{link.label}</span>
                        </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            );
        });
    };

    return (
        <nav>
            <ul className="flex w-full min-w-0 flex-col gap-1">
                {renderLinks(links)}
            </ul>
        </nav>
    );
}
