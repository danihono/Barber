export type Customer = {
    id: string;
    name: string;
    email: string;
    phone: string;
    plan: 'Nenhum' | 'Básico' | 'Premium';
    nextPayment: string | null;
    preferences: string[];
};

export type Barber = {
    id: string;
    name: string;
};

export type Service = {
    id: string;
    name: string;
    duration: number; // in minutes
    price: number;
};

export type Appointment = {
    id: string;
    customerId: string;
    barberId: string;
    serviceId: string;
    date: string; // YYYY-MM-DD
    time: string; // HH:mm
};

export const customers: Customer[] = [
    { id: '1', name: 'John Doe', email: 'john.d@example.com', phone: '123-456-7890', plan: 'Premium', nextPayment: '2024-08-01', preferences: ['Fades', 'Hot Towel Shave'] },
    { id: '2', name: 'Jane Smith', email: 'jane.s@example.com', phone: '234-567-8901', plan: 'Básico', nextPayment: '2024-07-25', preferences: ['Classic Cut'] },
    { id: '3', name: 'Mike Johnson', email: 'mike.j@example.com', phone: '345-678-9012', plan: 'Nenhum', nextPayment: null, preferences: ['Beard Trim'] },
    { id: '4', name: 'Emily Brown', email: 'emily.b@example.com', phone: '456-789-0123', plan: 'Premium', nextPayment: '2024-08-15', preferences: ['Coloring', 'Fades'] },
];

export const barbers: Barber[] = [
    { id: '1', name: 'Everton' },
    { id: '2', name: 'Eduardo' },
    { id: '3', name: 'Raimundo' },
];

export const services: Service[] = [
    { id: '1', name: 'Barba', duration: 30, price: 30 },
    { id: '2', name: 'Corte de Cabelo', duration: 45, price: 45 },
    { id: '3', name: 'Corte Maquina', duration: 30, price: 35 },
    { id: '4', name: 'Depilação de Orelha', duration: 15, price: 15 },
    { id: '5', name: 'Depilação Nariz', duration: 15, price: 15 },
    { id: '6', name: 'Hidratação', duration: 45, price: 50 },
    { id: '7', name: 'Limpeza de Pele Facial', duration: 60, price: 80 },
    { id: '8', name: 'Luzes', duration: 90, price: 120 },
    { id: '9', name: 'Pezinho Barba', duration: 15, price: 10 },
    { id: '10', name: 'Pigmentação', duration: 60, price: 70 },
    { id: '11', name: 'Platinado', duration: 120, price: 200 },
    { id: '12', name: 'Relaxamento', duration: 60, price: 90 },
    { id: '13', name: 'Selagem', duration: 90, price: 150 },
    { id: '14', name: 'Sobrancelha', duration: 20, price: 25 },
    { id: '15', name: 'Tintura', duration: 60, price: 80 },
];

// Get today's date to make appointments relevant
const today = new Date();
const getDay = (dayOffset: number) => {
    const date = new Date(today);
    date.setDate(today.getDate() + dayOffset);
    return date.toISOString().split('T')[0];
}

export const appointments: Appointment[] = [
    { id: '101', customerId: '1', barberId: '1', serviceId: '4', date: getDay(0), time: '10:00' },
    { id: '102', customerId: '2', barberId: '2', serviceId: '1', date: getDay(0), time: '11:00' },
    { id: '103', customerId: '3', barberId: '1', serviceId: '2', date: getDay(1), time: '14:00' },
    { id: '104', customerId: '4', barberId: '3', serviceId: '1', date: getDay(2), time: '09:00' },
    { id: '105', customerId: '1', barberId: '2', serviceId: '3', date: getDay(2), time: '15:00' },
];
