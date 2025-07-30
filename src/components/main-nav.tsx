"use client"
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Calendar, Users } from 'lucide-react';
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar';

const links = [
    { href: '/', label: 'Agenda', icon: Calendar, tooltip: "Agenda" },
    { href: '/customers', label: 'Clientes', icon: Users, tooltip: "Clientes" },
];

export function MainNav() {
    const pathname = usePathname();

    return (
        <nav>
            <SidebarMenu>
                {links.map((link) => (
                    <SidebarMenuItem key={link.href}>
                        <SidebarMenuButton asChild isActive={pathname === link.href} tooltip={link.tooltip}>
                            <Link href={link.href}>
                                <link.icon />
                                <span className="group-data-[collapsible=icon]:hidden">{link.label}</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                ))}
            </SidebarMenu>
        </nav>
    );
}
