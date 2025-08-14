"use client"
import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarInset, SidebarFooter } from "@/components/ui/sidebar";
import { MainNav } from "@/components/main-nav";
import { Scissors } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Settings, LogOut } from "lucide-react";
import Image from "next/image";
import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";


export function MainLayout({ children }: { children: React.ReactNode }) {
    const { logout } = useAuth();
    const router = useRouter();

    const handleLogout = async () => {
        try {
            await logout();
            router.push('/portal-do-barbeiro/login');
        } catch (error) {
            console.error("Failed to log out", error);
        }
    }


    return (
        <SidebarProvider>
            <Sidebar>
                <div className="flex flex-col h-full">
                    <SidebarHeader className="p-4 flex items-center gap-2">
                         <div className="flex items-center gap-2 group-data-[collapsible=icon]:hidden">
                            <Scissors className="w-8 h-8 text-sidebar-primary" />
                            <h1 className="text-xl font-bold text-sidebar-primary font-headline">O CARTEL</h1>
                        </div>
                        <div className="hidden group-data-[collapsible=icon]:flex">
                            <Scissors className="w-6 h-6 text-sidebar-primary" />
                        </div>
                    </SidebarHeader>
                    <SidebarContent className="p-2">
                        <MainNav />
                    </SidebarContent>
                    <SidebarFooter className="p-2 mt-auto">
                        <div className="flex items-center gap-2 p-2 rounded-md bg-sidebar-accent/50">
                            <Avatar className="h-9 w-9">
                                <AvatarImage src="https://i.postimg.cc/RqbTZn2b/kling-20250805-Image-Reference-An-ultra-2024-0.png" alt="Admin" />
                                <AvatarFallback>A</AvatarFallback>
                            </Avatar>
                            <div className="flex flex-col group-data-[collapsible=icon]:hidden">
                                <span className="text-sm font-semibold">Admin</span>
                                <span className="text-xs text-muted-foreground">admin@cartel.co</span>
                            </div>
                        </div>
                        <Button variant="ghost" className="w-full justify-start gap-2">
                            <Settings className="w-4 h-4" />
                            <span className="group-data-[collapsible=icon]:hidden">Configurações</span>
                        </Button>
                        <Button variant="ghost" className="w-full justify-start gap-2 text-destructive hover:text-destructive" onClick={handleLogout}>
                            <LogOut className="w-4 h-4" />
                            <span className="group-data-[collapsible=icon]:hidden">Sair</span>
                        </Button>
                    </SidebarFooter>
                </div>
            </Sidebar>
            <SidebarInset>
                {children}
            </SidebarInset>
        </SidebarProvider>
    )
}
