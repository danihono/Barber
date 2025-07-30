"use client"
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Calendar, Users, BarChart2, DollarSign, CreditCard, ChevronDown, ChevronUp, UserCheck, UserX, CalendarOff, FileText, Package, Briefcase, Award, Archive, History, Receipt, Wallet, ArrowUpCircle, ArrowDownCircle, PlusCircle, Pencil, FileSignature } from 'lucide-react';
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
            { href: '/reports/financial', label: 'Financeiro', icon: FileText, tooltip: "Relatório Financeiro" },
            { href: '/reports/management', label: 'Gestão', icon: Briefcase, tooltip: "Relatório de Gestão" },
            { href: '/reports/stock', label: 'Estoque', icon: Package, tooltip: "Relatório de Estoque" },
            { href: '/reports/professional', label: 'Profissional', icon: Award, tooltip: "Relatório de Profissional" },
            { href: '/reports/subscriptions', label: 'Assinaturas', icon: CreditCard, tooltip: "Relatório de Assinaturas" },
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
    { 
        label: 'Financeiro', 
        icon: Wallet, 
        tooltip: "Financeiro",
        subLinks: [
            { href: '/financeiro/comissoes', label: 'Comissões', icon: Receipt, tooltip: "Comissões" },
            { href: '/financeiro/balanco', label: 'Balanço', icon: BarChart2, tooltip: "Balanço" },
            { href: '/financeiro/contas-a-pagar', label: 'Contas a Pagar', icon: ArrowUpCircle, tooltip: "Contas a Pagar" },
            { href: '/financeiro/contas-a-receber', label: 'Contas a Receber', icon: ArrowDownCircle, tooltip: "Contas a Receber" },
            { href: '/financeiro/criar-despesa', label: 'Criar Despesa', icon: PlusCircle, tooltip: "Criar Despesa" },
            { href: '/financeiro/criar-receita', label: 'Criar Receita', icon: PlusCircle, tooltip: "Criar Receita" },
            { href: '/financeiro/cadastros', label: 'Cadastros', icon: Pencil, tooltip: "Cadastros" },
        ] 
    },
    { 
        label: 'Painel de Assinaturas', 
        icon: CreditCard, 
        tooltip: "Painel de Assinaturas",
        subLinks: [
            { href: '/subscriptions', label: 'Planos', icon: FileText, tooltip: "Planos de Assinatura" },
            { href: '/subscriptions/contratos-ativos', label: 'Contratos Ativos', icon: FileSignature, tooltip: "Contratos Ativos" },
        ]
    },
];

export function MainNav() {
    const pathname = usePathname();
    const [openMenus, setOpenMenus] = React.useState<Record<string, boolean>>({ "Gestão": true, "Relatórios": false, "Caixa": false, "Financeiro": false, "Painel de Assinaturas": false });

    const toggleMenu = (label: string) => {
        setOpenMenus(prev => ({ ...prev, [label]: !prev[label] }));
    }

    React.useEffect(() => {
        links.forEach(link => {
            if (link.subLinks && link.subLinks.some(sub => pathname.startsWith(sub.href))) {
                setOpenMenus(prev => ({...prev, [link.label]: true}));
            }
        });
    }, [pathname]);

    return (
        <nav>
            <SidebarMenu>
                {links.map((link) => (
                    <SidebarMenuItem key={link.label}>
                        {link.subLinks ? (
                             <>
                                <SidebarMenuButton 
                                    onClick={() => toggleMenu(link.label)} 
                                    isActive={link.subLinks.some(sub => pathname.startsWith(sub.href))}
                                    tooltip={link.tooltip}
                                >
                                    <link.icon />
                                    <span className="group-data-[collapsible=icon]:hidden">{link.label}</span>
                                    {link.subLinks.length > 0 && (openMenus[link.label] ? <ChevronUp className="ml-auto h-4 w-4" /> : <ChevronDown className="ml-auto h-4 w-4" />)}
                                </SidebarMenuButton>
                                {openMenus[link.label] && link.subLinks.length > 0 && (
                                    <SidebarMenuSub>
                                        {link.subLinks.map(subLink => (
                                             <SidebarMenuSubItem key={subLink.href}>
                                                <SidebarMenuSubButton asChild isActive={pathname === subLink.href}>
                                                    <Link href={subLink.href}>{subLink.label}</Link>
                                                </SidebarMenuSubButton>
                                            </SidebarMenuSubItem>
                                        ))}
                                    </SidebarMenuSub>
                                )}
                            </>
                        ) : (
                            <SidebarMenuButton asChild isActive={pathname === link.href} tooltip={link.tooltip}>
                                <Link href={link.href!}>
                                    <link.icon />
                                    <span className="group-data-[collapsible=icon]:hidden">{link.label}</span>
                                </Link>
                            </SidebarMenuButton>
                        )}
                    </SidebarMenuItem>
                ))}
            </SidebarMenu>
        </nav>
    );
}
