import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import type { LucideIcon } from 'lucide-react';

export type DashboardListItem = {
    id: string;
    primary: string;
    secondary: string;
    initials?: string;
};

type DashboardListCardProps = {
    title: string;
    items: DashboardListItem[];
    icon: LucideIcon;
};

export function DashboardListCard({ title, items, icon: Icon }: DashboardListCardProps) {
    return (
        <Card className="lg:col-span-1">
            <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                    <Icon className="w-5 h-5 text-muted-foreground" />
                    {title}
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {items.map((item) => (
                        <div key={item.id} className="flex items-center">
                            <Avatar className="h-9 w-9">
                                <AvatarFallback>{item.initials ?? item.primary.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="ml-4 space-y-1">
                                <p className="text-sm font-medium leading-none">{item.primary}</p>
                                <p className="text-sm text-muted-foreground">{item.secondary}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
