"use client"

import { usePathname } from 'next/navigation'
import { MainLayout } from './main-layout'

// Define which routes should use the MainLayout (with sidebar)
const protectedRoutes = [
    '/',
    '/dashboard',
    '/customers',
    '/contratos',
    '/planos',
    '/reports',
    '/financeiro',
    '/caixa',
    '/minha-empresa',
    '/ticket-medio'
    // Add other protected prefixes here
];

const exactProtectedRoutes = ['/', '/dashboard'];


// Define routes that should NOT have any layout
const rawRoutes = [
    '/agendar',
    '/portal-do-barbeiro/login'
];

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route) && !rawRoutes.includes(pathname)) || exactProtectedRoutes.includes(pathname);
    const isRawRoute = rawRoutes.some(route => pathname.startsWith(route));

    // Special case for the root path
    if (pathname === '/') {
         return <MainLayout>{children}</MainLayout>;
    }
    
    if (isProtectedRoute) {
        return <MainLayout>{children}</MainLayout>;
    }

    // For raw routes or any other route, just render children without the main layout
    return <>{children}</>;
}
