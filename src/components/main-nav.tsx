"use client"
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Calendar, Users, BarChart2, DollarSign, CreditCard, ChevronDown, ChevronUp } from 'lucide-react';
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarMenuSub, SidebarMenuSubButton } from '@/components/ui/sidebar';
import React from 'react';

const links = [
    { href: '/', label: 'Agendamentos', icon: Calendar, tooltip: "Agendamentos" },
    { 
        label: 'Gestão', 
        icon: Users, 
        tooltip: "Gestão",
        subLinks: [
            { href: '/customers', label: 'Clientes', icon: Users, tooltip: "Clientes" },
        ]
    },
    { 
        label: 'Relatórios', 
        icon: BarChart2, 
        tooltip: "Relatórios",
        subLinks: [] 
    },
    { 
        label: 'Caixa', 
        icon: DollarSign, 
        tooltip: "Caixa",
        subLinks: [] 
    },
    { 
        label: 'Financeiro', 
        icon: DollarSign, 
        tooltip: "Financeiro",
        subLinks: [] 
    },
    { href: '/subscriptions', label: 'Painel de Assinaturas', icon: CreditCard, tooltip: "Painel de Assinaturas" },
];

export function MainNav() {
    const pathname = usePathname();
    const [openMenus, setOpenMenus] = React.useState<Record<string, boolean>>({});

    const toggleMenu = (label: string) => {
        setOpenMenus(prev => ({ ...prev, [label]: !prev[label] }));
    }

    return (
        <nav>
            <SidebarMenu>
                {links.map((link) => (
                    <SidebarMenuItem key={link.label}>
                        {link.subLinks ? (
                            <>
                                <SidebarMenuButton 
                                    onClick={() => toggleMenu(link.label)} 
                                    isActive={link.subLinks.some(sub => pathname === sub.href)}
                                    tooltip={link.tooltip}
                                >
                                    <link.icon />
                                    <span className="group-data-[collapsible=icon]:hidden">{link.label}</span>
                                    {openMenus[link.label] ? <ChevronUp className="ml-auto h-4 w-4" /> : <ChevronDown className="ml-auto h-4 w-4" />}
                                </SidebarMenuButton>
                                {openMenus[link.label] && (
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
