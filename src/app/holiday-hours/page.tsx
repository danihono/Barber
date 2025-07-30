import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function HolidayHoursPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Horários de Feriados</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Gerencie os horários de feriados aqui.</p>
                </CardContent>
            </Card>
        </div>
    );
}
