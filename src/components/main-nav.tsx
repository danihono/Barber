"use client"
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Calendar, Users } from 'lucide-react';
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar';

const links = [
    { href: '/', label: 'Schedule', icon: Calendar, tooltip: "Schedule" },
    { href: '/customers', label: 'Customers', icon: Users, tooltip: "Customers" },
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
