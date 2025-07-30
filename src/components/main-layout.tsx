import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarInset, SidebarFooter } from "@/components/ui/sidebar";
import { MainNav } from "@/components/main-nav";
import { Scissors } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Settings, LogOut } from "lucide-react";

export function MainLayout({ children }: { children: React.ReactNode }) {
    return (
        <SidebarProvider>
            <Sidebar>
                <div className="flex flex-col h-full">
                    <SidebarHeader className="p-4 flex flex-col items-center gap-2">
                        <div className="flex flex-col items-center group-data-[collapsible=icon]:hidden">
                            <h1 className="text-2xl font-semibold font-headline text-sidebar-primary">O Cartel</h1>
                            <Scissors className="w-6 h-6 text-sidebar-primary" />
                        </div>
                        <div className="hidden group-data-[collapsible=icon]:flex">
                            <Scissors className="w-8 h-8 text-sidebar-primary" />
                        </div>
                    </SidebarHeader>
                    <SidebarContent className="p-2">
                        <MainNav />
                    </SidebarContent>
                    <SidebarFooter className="p-2 mt-auto">
                        <div className="flex items-center gap-2 p-2 rounded-md bg-sidebar-accent/50">
                            <Avatar className="h-9 w-9">
                                <AvatarImage src="https://placehold.co/40x40.png" alt="Admin" data-ai-hint="person" />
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