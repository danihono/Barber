import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarInset, SidebarFooter } from "@/components/ui/sidebar";
import { MainNav } from "@/components/main-nav";
import { Scissors } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Settings, LogOut } from "lucide-react";
import Image from "next/image";

export function MainLayout({ children }: { children: React.ReactNode }) {
    return (
        <SidebarProvider>
            <Sidebar>
                <div className="flex flex-col h-full">
                    <SidebarHeader className="p-4 flex flex-col items-center gap-2">
                        <div className="flex flex-col items-center group-data-[collapsible=icon]:hidden">
                            <Image src="https://i.postimg.cc/PqYJzZzN/ocartel-logo.png" alt="O Cartel Barbearia" width={120} height={120} />
                        </div>
                        <div className="hidden group-data-[collapsible=icon]:flex">
                           <Image src="https://i.postimg.cc/PqYJzZzN/ocartel-logo.png" alt="O Cartel Barbearia" width={32} height={32} />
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
                        <Button variant="ghost" className="w-full justify-start gap-2 text-destructive hover:text-destructive">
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
