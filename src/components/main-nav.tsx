"use client"
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Calendar, Users, BarChart2, DollarSign, CreditCard, ChevronDown, UserCheck, UserX, CalendarOff, FileText, Package, Briefcase, Award, History, ShoppingCart, TrendingUp, Landmark, FileSignature, UserMinus, PlusCircle, Scissors, User, List, UserPlus, UserCog, Repeat, Scale, ArrowDown, ArrowUp, Edit, Settings, FilePlus, Banknote, Building, Tag, LayoutDashboard, Link2 } from 'lucide-react';
import { SidebarMenuItem, SidebarMenuButton, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem } from '@/components/ui/sidebar';
import React from 'react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { cn } from '@/lib/utils';

const links = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, tooltip: "Dashboard" },
    { href: '/', label: 'Agendamentos', icon: Calendar, tooltip: "Agendamentos" },
    {
        label: 'Gestão',
        icon: Users,
        tooltip: "Gestão",
        subLinks: [
            {
                label: 'Clientes',
                icon: Users,
                tooltip: "Clientes",
                subLinks: [
                    { href: '/customers', label: 'Lista de Clientes', icon: List, tooltip: "Lista de Clientes" },
                    { href: '/customers/new', label: 'Cadastrar Clientes', icon: UserPlus, tooltip: "Cadastrar Clientes" },
                    { href: '/customers/blocked', label: 'Clientes Bloqueados', icon: UserCog, tooltip: "Clientes Bloqueados" },
                    { href: '/customers/repurchases', label: 'Clientes Recompras', icon: Repeat, tooltip: "Clientes Recompras" },
                ]
            },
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
            {
                label: 'Gestão',
                icon: Briefcase,
                tooltip: "Relatório de Gestão",
                subLinks: [
                    { href: '/reports/management/frequencia-de-cliente', label: 'Frequência de Cliente', icon: Users, tooltip: "Frequência de Cliente" },
                    { href: '/reports/management/cliente-por-periodo-e-servico', label: 'Cliente por Período e Serviço', icon: Users, tooltip: "Cliente por Período e Serviço" },
                    { href: '/reports/management/servicos', label: 'Serviços', icon: Scissors, tooltip: "Serviços" },
                    { href: '/reports/management/historico-de-agendamentos', label: 'Histórico de Agendamentos', icon: History, tooltip: "Histórico de Agendamentos" },
                    { href: '/reports/management/historico-de-venda-de-produtos', label: 'Histórico de Venda de Produtos', icon: History, tooltip: "Histórico de Venda de Produtos" },
                ]
            },
            {
                label: 'Profissional',
                icon: Award,
                tooltip: "Relatório de Profissional",
                subLinks: [
                    { href: '/reports/professional/ticket-medio-por-atendimento', label: 'Ticket médio por atendimento', icon: FileText, tooltip: "Ticket médio por atendimento" },
                    { href: '/reports/professional/ticket-medio-de-clientes-distintos', label: 'Ticket médio de clientes distintos', icon: FileText, tooltip: "Ticket médio de clientes distintos" },
                    { href: '/reports/professional/comissoes-de-servicos', label: 'Comissões de serviços', icon: FileText, tooltip: "Comissões de serviços" },
                    { href: '/reports/professional/comissao-de-produtos', label: 'Comissão de produtos', icon: FileText, tooltip: "Comissão de produtos" },
                    { href: '/reports/professional/documentos', label: 'Documentos', icon: FileText, tooltip: "Documentos" },
                ]
            },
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
        ]
    },
    {
        label: 'Financeiro',
        icon: DollarSign,
        tooltip: "Financeiro",
        subLinks: [
            { href: '/financeiro/balanco', label: 'Balanço', icon: Scale, tooltip: "Balanço" },
            { href: '/financeiro/contas-a-pagar', label: 'Contas a Pagar', icon: ArrowDown, tooltip: "Contas a Pagar" },
            { href: '/financeiro/contas-a-receber', label: 'Contas a Receber', icon: ArrowUp, tooltip: "Contas a Receber" },
            { href: '/financeiro/criar-despesa', label: 'Criar Despesa', icon: FilePlus, tooltip: "Criar Despesa" },
            { href: '/financeiro/criar-receita', label: 'Criar Receita', icon: FilePlus, tooltip: "Criar Receita" },
            {
                label: 'Cadastros',
                icon: Settings,
                tooltip: "Cadastros",
                subLinks: [
                    { href: '/financeiro/cadastros/contas-bancarias', label: 'Contas Bancárias', icon: Landmark, tooltip: "Contas Bancárias" },
                    { href: '/financeiro/cadastros/categorias-financeiras', label: 'Categorias Financeiras', icon: List, tooltip: "Categorias Financeiras" },
                    {
                        label: 'Formas de Pagamento',
                        icon: CreditCard,
                        tooltip: "Formas de Pagamento",
                        subLinks: [
                            { href: '/financeiro/cadastros/formas-de-pagamento/de-comanda', label: 'De Comanda', icon: FileText, tooltip: "De Comanda" },
                            { href: '/financeiro/cadastros/formas-de-pagamento/de-despesa', label: 'De Despesa', icon: FileText, tooltip: "De Despesa" },
                        ]
                    },
                ]
            },
        ]
    },
    {
        label: 'Caixa',
        icon: Banknote,
        tooltip: "Caixa",
        subLinks: [
            { href: '/caixa/comandas', label: 'Comandas', icon: FileText, tooltip: "Comandas" },
            { href: '/caixa/caixas', label: 'Caixas', icon: FileText, tooltip: "Caixas" },
            { href: '/caixa/historico-de-caixas', label: 'Histórico de Caixas', icon: History, tooltip: "Histórico de Caixas" },
        ]
    },
    { href: '/planos', label: 'Planos', icon: FileText, tooltip: "Planos" },
    { href: '/contratos', label: 'Contratos/Vendas', icon: FileSignature, tooltip: "Contratos/Vendas" },
    {
        label: 'Ticket Médio',
        icon: DollarSign,
        tooltip: "Ticket Médio",
        subLinks: [
            { href: '/ticket-medio/por-profissional', label: 'Por profissional', icon: User, tooltip: "Por profissional" },
            { href: '/ticket-medio/por-cliente', label: 'Por cliente', icon: Users, tooltip: "Por cliente" },
            { href: '/ticket-medio/por-atendimento', label: 'Por atendimento', icon: FileText, tooltip: "Por atendimento" },
        ]
    },
     {
        label: 'Links Externos',
        icon: Link2,
        tooltip: "Links Externos",
        subLinks: [
            { href: '/agendar', label: 'Agendamento (Cliente)', icon: Calendar, tooltip: "Agendamento (Cliente)" },
            { href: '/portal-do-barbeiro/login', label: 'Portal (Barbeiro)', icon: User, tooltip: "Portal (Barbeiro)" },
        ]
    },
    {
        label: 'Minha Empresa',
        icon: Building,
        tooltip: "Minha Empresa",
        subLinks: [
            { href: '/minha-empresa/dados', label: 'Dados', icon: FileText, tooltip: "Dados da Empresa" },
            { href: '/minha-empresa/estoque', label: 'Estoque', icon: Package, tooltip: "Estoque" },
            { href: '/minha-empresa/grupos-de-acesso', label: 'Grupos de Acesso', icon: Users, tooltip: "Grupos de Acesso" },
            { href: '/minha-empresa/configuracoes-de-whatsapp', label: 'Configurações de WhatsApp', icon: Settings, tooltip: "Configurações de WhatsApp" },
            {
                label: 'Cadastros',
                icon: FilePlus,
                tooltip: "Cadastros",
                subLinks: [
                    { href: '/minha-empresa/cadastros/clientes', label: 'Clientes', icon: Users, tooltip: "Cadastro de Clientes" },
                    { href: '/minha-empresa/cadastros/profissionais', label: 'Profissionais', icon: Award, tooltip: "Cadastro de Profissionais" },
                    { href: '/minha-empresa/cadastros/servicos', label: 'Serviços', icon: Scissors, tooltip: "Cadastro de Serviços" },
                    { href: '/minha-empresa/cadastros/promocoes', label: 'Promoções', icon: Tag, tooltip: "Cadastro de Promoções" },
                    { href: '/minha-empresa/cadastros/categorias', label: 'Categorias', icon: List, tooltip: "Cadastro de Categorias" },
                ]
            },
        ]
    },
];

function checkActive(pathname: string, link: any): boolean {
    if (link.href && pathname.startsWith(link.href)) {
        if (link.href === '/') {
            // Special case for home to avoid matching all sub-routes
            return pathname === '/';
        }
        if (link.href === '/dashboard'){
            return pathname === '/dashboard'
        }
        if (link.href === '/portal-do-barbeiro/login'){
            return pathname.startsWith('/portal-do-barbeiro');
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
                                <SidebarMenuSub className="gap-5">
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
