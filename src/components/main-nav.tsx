"use client"
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Calendar, Users, BarChart2, DollarSign, CreditCard, ChevronDown, ChevronUp, UserCheck, UserX, CalendarOff, FileText, Package, Briefcase, Award, Archive, History, Receipt, Wallet, ArrowUpCircle, ArrowDownCircle, PlusCircle, Pencil, FileSignature, ShoppingCart, TrendingUp, Landmark } from 'lucide-react';
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem } from '@/components/ui/sidebar';
import React from 'react';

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
                icon: Wallet, 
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
            { href: '/caixa/caixas', label: 'Caixas', icon: Archive, tooltip: "Caixas" },
            { href: '/caixa/historico-de-caixas', label: 'Histórico de Caixas', icon: History, tooltip: "Histórico de Caixas" },
        ] 
    },
    { href: '/subscriptions', label: 'Planos', icon: FileText, tooltip: "Planos" },
    { href: '/contratos', label: 'Contratos/Vendas', icon: FileSignature, tooltip: "Contratos/Vendas" },
];

export function MainNav() {
    const pathname = usePathname();
    const [openMenus, setOpenMenus] = React.useState<Record<string, boolean>>(() => {
        const initialState: Record<string, boolean> = { "Gestão": false, "Caixa": false, "Relatórios": false, "Financeiro": false };
        links.forEach(link => {
            if (link.subLinks) {
                const isCurrentPathInSublinks = link.subLinks.some(sub => sub.href && pathname.startsWith(sub.href));
                if (isCurrentPathInSublinks) {
                    initialState[link.label] = true;
                }
                link.subLinks.forEach(subLink => {
                    if (subLink.subLinks && subLink.subLinks.some(sub => sub.href && pathname.startsWith(sub.href))) {
                         initialState[link.label] = true;
                         initialState[subLink.label] = true;
                    }
                });
            }
        });
        return initialState;
    });

    const toggleMenu = (label: string) => {
        setOpenMenus(prev => ({ ...prev, [label]: !prev[label] }));
    }

    const renderLinks = (links: any[], isSubmenu = false) => {
        return links.map((link, index) => {
            if (link.subLinks) {
                return (
                    <SidebarMenuItem key={`${link.label}-${index}`}>
                        <SidebarMenuButton 
                            onClick={() => toggleMenu(link.label)} 
                            isActive={link.subLinks.some((sub: any) => sub.href && pathname.startsWith(sub.href))}
                            tooltip={link.tooltip}
                        >
                            {link.icon && <link.icon />}
                            <span className="group-data-[collapsible=icon]:hidden">{link.label}</span>
                            {openMenus[link.label] ? <ChevronUp className="ml-auto h-4 w-4" /> : <ChevronDown className="ml-auto h-4 w-4" />}
                        </SidebarMenuButton>
                        {openMenus[link.label] && (
                            <SidebarMenuSub>
                                {renderLinks(link.subLinks, true)}
                            </SidebarMenuSub>
                        )}
                    </SidebarMenuItem>
                );
            }
            
            const button = (
                <SidebarMenuSubButton asChild isActive={pathname === link.href}>
                    <Link href={link.href!}>{link.label}</Link>
                </SidebarMenuSubButton>
            );

            return isSubmenu ? (
                <SidebarMenuSubItem key={`${link.label}-${index}`}>
                   {button}
                </SidebarMenuSubItem>
            ) : (
                <SidebarMenuItem key={`${link.label}-${index}`}>
                    <SidebarMenuButton asChild isActive={pathname === link.href} tooltip={link.tooltip}>
                        <Link href={link.href!}>
                            <link.icon />
                            <span className="group-data-[collapsible=icon]:hidden">{link.label}</span>
                        </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            );
        });
    };

    return (
        <nav>
            <SidebarMenu>
                {renderLinks(links)}
            </SidebarMenu>
        </nav>
    );
}