

import { db } from './firebase';
import { collection, getDocs, addDoc, doc, setDoc, deleteDoc, writeBatch } from "firebase/firestore";
import { format } from 'date-fns';

export type Customer = {
    id: string;
    name: string;
    email: string;
    phone: string;
    plan: 'Nenhum' | 'PLANO BARBA GOLD' | 'CABELO GOLD' | 'MEDIO GOLD' | 'PREMIUM GOLD';
    nextPayment: string | null;
    preferences: string[];
    cpf?: string;
    address?: {
        street: string;
        neighborhood: string;
        number: string;
        state: string;
        city: string;
        zipCode?: string;
    };
    birthDate?: string;
    registrationDate?: string;
    lastVisit?: string; // YYYY-MM-DD
    howDidYouHear?: string;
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
    serviceIds: string[];
    date: string; // YYYY-MM-DD
    time: string; // HH:mm
    duration: number; // in minutes
    status: 'agendado' | 'concluido' | 'cancelado' | 'nao_compareceu' | 'bloqueado';
    amountPaid?: number;
    paymentMethod?: 'dinheiro' | 'cartao_credito' | 'cartao_debito' | 'pix' | 'pendente' | 'outros_plano';
};

export type Contract = {
    id: string;
    customerId: string;
    planName: 'PLANO BARBA GOLD' | 'CABELO GOLD' | 'MEDIO GOLD' | 'PREMIUM GOLD';
    price: number;
    periodicity: 'Mensal';
    transactionDate: string; // YYYY-MM-DD
    status: 'Ativo' | 'Inativo' | 'Cancelado' | 'Ativa';
}

const initialCustomers: Omit<Customer, 'preferences' | 'address' | 'lastVisit' | 'howDidYouHear' >[] = [
    { id: '900445', name: 'ADRIANO MACHADO', email: 'adriano@example.com', phone: '(19) 99345-7799', plan: 'PREMIUM GOLD', nextPayment: '10/08/2024', birthDate: '05/01/1988', registrationDate: '25/07/2024', cpf: '123.456.789-01' },
    { id: '515429', name: 'AMIGO DO EVERTON', email: 'amigo@example.com', phone: '(19) 98876-5432', plan: 'MEDIO GOLD', nextPayment: '15/08/2024', birthDate: '10/02/1990', registrationDate: '22/07/2024', cpf: '123.456.789-02' },
    { id: '900405', name: 'ANDERSON DA SILVA', email: 'anderson@example.com', phone: '(19) 99123-4567', plan: 'CABELO GOLD', nextPayment: '20/08/2024', birthDate: '15/03/1992', registrationDate: '19/07/2024', cpf: '123.456.789-03' },
    { id: '900456', name: 'ANDRE LUIS', email: 'andre@example.com', phone: '(19) 99876-1234', plan: 'PLANO BARBA GOLD', nextPayment: '25/08/2024', birthDate: '20/04/1985', registrationDate: '11/07/2024', cpf: '123.456.789-04' },
    { id: '515477', name: 'ANTONIO CARLOS', email: 'antonio@example.com', phone: '(19) 99654-3210', plan: 'PREMIUM GOLD', nextPayment: '30/08/2024', birthDate: '25/05/1978', registrationDate: '12/07/2024', cpf: '123.456.789-05' },
    { id: '555088', name: 'BENICIO', email: 'benicio@example.com', phone: '(19) 99111-2222', plan: 'MEDIO GOLD', nextPayment: '01/09/2024', birthDate: '30/06/2000', registrationDate: '26/07/2024', cpf: '123.456.789-06' },
    { id: '900392', name: 'BRUNO GABRIEL', email: 'bruno@example.com', phone: '(19) 99222-3333', plan: 'PREMIUM GOLD', nextPayment: '05/09/2024', birthDate: '01/07/1995', registrationDate: '22/07/2024', cpf: '123.456.789-07' },
];


export const importInitialCustomers = async () => {
    const batch = writeBatch(db);
    const customersRef = collection(db, "customers");

    for (const customerData of initialCustomers) {
        const customerDoc = {
            name: customerData.name,
            email: customerData.email,
            phone: customerData.phone,
            plan: customerData.plan,
            nextPayment: customerData.nextPayment,
            birthDate: customerData.birthDate,
            registrationDate: customerData.registrationDate,
            cpf: customerData.cpf || '',
            preferences: [],
            howDidYouHear: 'importacao',
            address: {
                street: '',
                neighborhood: '',
                city: '',
                state: '',
                number: '',
                zipCode: ''
            }
        };
        const docRef = doc(customersRef, customerData.id);
        batch.set(docRef, customerDoc);
    }

    try {
        await batch.commit();
        console.log("Initial customers imported successfully!");
        return { success: true, message: `${initialCustomers.length} clientes importados com sucesso!` };
    } catch (error) {
        console.error("Error importing initial customers: ", error);
        return { success: false, message: "Erro ao importar clientes." };
    }
};


export let customers: Customer[] = [];

// Fetch customers from Firestore
export const fetchCustomers = async () => {
    try {
        const querySnapshot = await getDocs(collection(db, "customers"));
        customers = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Customer));
        return customers;
    } catch (error) {
        console.error("Error fetching customers: ", error);
        return [];
    }
};

// Add a new customer to Firestore
export const addCustomer = async (customerData: Omit<Customer, 'id' | 'plan' | 'nextPayment' | 'preferences' | 'registrationDate'>) => {
    try {
        const docRef = await addDoc(collection(db, "customers"), {
            ...customerData,
            plan: 'Nenhum',
            nextPayment: null,
            preferences: [],
            registrationDate: new Date().toLocaleDateString('pt-BR'), // dd/MM/yyyy
        });
        console.log("Customer added with ID: ", docRef.id);
        const newCustomer = { id: docRef.id, ...customerData } as Customer;
        await fetchCustomers(); // Refresh local cache
        return newCustomer;
    } catch (error) {
        console.error("Error adding customer: ", error);
        throw error;
    }
};

// Update an existing customer in Firestore
export const updateCustomer = async (customerId: string, customerData: Partial<Omit<Customer, 'id'>>) => {
    try {
        const customerRef = doc(db, "customers", customerId);
        await setDoc(customerRef, customerData, { merge: true });
        console.log("Customer updated with ID: ", customerId);
        await fetchCustomers(); // Refresh local cache
    } catch (error) {
        console.error("Error updating customer: ", error);
        throw error;
    }
};

// Delete a customer from Firestore
export const deleteCustomer = async (customerId: string) => {
    try {
        await deleteDoc(doc(db, "customers", customerId));
        console.log("Customer deleted with ID: ", customerId);
        await fetchCustomers(); // Refresh local cache
    } catch (error) {
        console.error("Error deleting customer: ", error);
        throw error;
    }
};


export const barbers: Barber[] = [
    { id: '1', name: 'Everton' },
    { id: '2', name: 'Eduardo' },
    { id: '3', name: 'Raimundo' },
];

export const services: Service[] = [
    { id: '1', name: 'Barba', duration: 30, price: 75 },
    { id: '2', name: 'Corte de Cabelo', duration: 45, price: 75 },
    { id: '3', name: 'Corte Maquina', duration: 30, price: 60 },
    { id: '4', name: 'Depilação de Orelha', duration: 15, price: 35 },
    { id: '5', name: 'Depilação Nariz', duration: 15, price: 35 },
    { id: '6', name: 'Hidratação', duration: 45, price: 50 },
    { id: '7', name: 'Limpeza de Pele Facial', duration: 60, price: 80 },
    { id: '8', name: 'Luzes', duration: 90, price: 120 },
    { id: '9', name: 'Pezinho Barba', duration: 15, price: 10 },
    { id: '10', name: 'Pigmentação', duration: 60, price: 70 },
    { id: '11', name: 'Platinado', duration: 120, price: 200 },
    { id: '12', name: 'Relaxamento', duration: 60, price: 90 },
    { id: '13', name: 'Selagem', duration: 90, price: 150 },
    { id: '14', name: 'Sobrancelha', duration: 20, price: 18 },
    { id: '15', name: 'Tintura', duration: 60, price: 80 },
];

export let appointments: Appointment[] = [];

// Fetch appointments from Firestore
export const fetchAppointments = async () => {
    try {
        const querySnapshot = await getDocs(collection(db, "appointments"));
        appointments = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Appointment));
        return appointments;
    } catch (error) {
        console.error("Error fetching appointments: ", error);
        return [];
    }
};


// Add a new appointment to Firestore
export const addAppointment = async (appointmentData: Omit<Appointment, 'id' | 'duration' | 'amountPaid'> & { serviceIds?: string[] }) => {
    const servicesDetails = (appointmentData.serviceIds || []).map(id => services.find(s => s.id === id)).filter(Boolean) as Service[];
    const duration = servicesDetails.reduce((acc, service) => acc + service.duration, 0);
    const amountPaid = servicesDetails.reduce((acc, service) => acc + service.price, 0);

    const newAppointmentData = {
        ...appointmentData,
        serviceIds: appointmentData.serviceIds || [],
        duration,
        amountPaid,
        date: format(new Date(appointmentData.date), 'yyyy-MM-dd'),
    };

    try {
        const docRef = await addDoc(collection(db, "appointments"), newAppointmentData);
        console.log("Appointment added with ID: ", docRef.id);
        const newAppointment = { id: docRef.id, ...newAppointmentData } as Appointment;
        await fetchAppointments(); // Refresh local cache
        return newAppointment;
    } catch (error) {
        console.error("Error adding appointment: ", error);
        throw error;
    }
};

// Update an existing appointment in Firestore
export const updateAppointment = async (appointmentId: string, appointmentData: Partial<Omit<Appointment, 'id'>>) => {
    try {
        const appointmentRef = doc(db, "appointments", appointmentId);
        // Firestore doesn't like Date objects, ensure it's a string
        if (appointmentData.date && appointmentData.date instanceof Date) {
            appointmentData.date = format(appointmentData.date, 'yyyy-MM-dd');
        }
        await setDoc(appointmentRef, appointmentData, { merge: true });
        console.log("Appointment updated with ID: ", appointmentId);
        await fetchAppointments(); // Refresh local cache
    } catch (error) {
        console.error("Error updating appointment: ", error);
        throw error;
    }
};

// Delete an appointment from Firestore
export const deleteAppointment = async (appointmentId: string) => {
    try {
        await deleteDoc(doc(db, "appointments", appointmentId));
        console.log("Appointment deleted with ID: ", appointmentId);
        await fetchAppointments(); // Refresh local cache
    } catch (error) {
        console.error("Error deleting appointment: ", error);
        throw error;
    }
};


export const contracts: Contract[] = [
    {id: '1', customerId: '900445', planName: 'PREMIUM GOLD', price: 233.00, periodicity: 'Mensal', transactionDate: '2024-07-25', status: 'Ativo'},
    {id: '2', customerId: '515429', planName: 'MEDIO GOLD', price: 195.00, periodicity: 'Mensal', transactionDate: '2024-07-22', status: 'Ativo'},
    {id: '3', customerId: '900405', planName: 'CABELO GOLD', price: 153.00, periodicity: 'Mensal', transactionDate: '2024-07-19', status: 'Ativo'},
    {id: '4', customerId: '900456', planName: 'PLANO BARBA GOLD', price: 176.00, periodicity: 'Mensal', transactionDate: '2024-07-11', status: 'Ativa'},
    {id: '5', customerId: '515477', planName: 'PREMIUM GOLD', price: 233.00, periodicity: 'Mensal', transactionDate: '2024-07-12', status: 'Ativa'},
    {id: '6', customerId: '555088', planName: 'MEDIO GOLD', price: 195.00, periodicity: 'Mensal', transactionDate: '2024-07-26', status: 'Cancelado'},
    {id: '7', customerId: '900392', planName: 'PREMIUM GOLD', price: 233.00, periodicity: 'Mensal', transactionDate: '2024-07-22', status: 'Ativo'},
    {id: '8', customerId: '900396', planName: 'CABELO GOLD', price: 153.00, periodicity: 'Mensal', transactionDate: '2024-07-30', status: 'Ativo'},
    {id: '9', customerId: '900402', planName: 'MEDIO GOLD', price: 195.00, periodicity: 'Mensal', transactionDate: '2024-07-25', status: 'Ativo'},
    {id: '10', customerId: '900406', planName: 'PREMIUM GOLD', price: 233.00, periodicity: 'Mensal', transactionDate: '2024-07-26', status: 'Ativa'},
    {id: '11', customerId: '900409', planName: 'CABELO GOLD', price: 153.00, periodicity: 'Mensal', transactionDate: '2024-07-30', status: 'Ativa'},
    {id: '12', customerId: '900410', planName: 'PREMIUM GOLD', price: 233.00, periodicity: 'Mensal', transactionDate: '2024-07-16', status: 'Ativa'},
    {id: '13', customerId: '900411', planName: 'CABELO GOLD', price: 153.00, periodicity: 'Mensal', transactionDate: '2024-07-30', status: 'Ativa'},
    {id: '14', customerId: '900419', planName: 'MEDIO GOLD', price: 195.00, periodicity: 'Mensal', transactionDate: '2024-07-24', status: 'Ativo'},
    {id: '15', customerId: '900423', planName: 'PREMIUM GOLD', price: 233.00, periodicity: 'Mensal', transactionDate: '2024-07-19', status: 'Ativo'},
    {id: '16', customerId: '900425', planName: 'MEDIO GOLD', price: 195.00, periodicity: 'Mensal', transactionDate: '2024-07-22', status: 'Ativo'},
    {id: '17', customerId: '900429', planName: 'PREMIUM GOLD', price: 233.00, periodicity: 'Mensal', transactionDate: '2024-07-25', status: 'Ativo'},
    {id: '18', customerId: '900430', planName: 'PREMIUM GOLD', price: 233.00, periodicity: 'Mensal', transactionDate: '2024-07-17', status: 'Ativa'},
    {id: '19', customerId: '900431', planName: 'MEDIO GOLD', price: 195.00, periodicity: 'Mensal', transactionDate: '2024-07-24', status: 'Ativo'},
    {id: '20', customerId: '900438', planName: 'CABELO GOLD', price: 153.00, periodicity: 'Mensal', transactionDate: '2024-07-24', status: 'Ativa'},
    {id: '21', customerId: '900440', planName: 'CABELO GOLD', price: 153.00, periodicity: 'Mensal', transactionDate: '2024-08-01', status: 'Ativa'},
    {id: '22', customerId: '900442', planName: 'CABELO GOLD', price: 153.00, periodicity: 'Mensal', transactionDate: '2024-07-25', status: 'Ativa'},
    {id: '23', customerId: '900443', planName: 'CABELO GOLD', price: 153.00, periodicity: 'Mensal', transactionDate: '2024-07-11', status: 'Ativa'},
    {id: '24', customerId: '900444', planName: 'CABELO GOLD', price: 153.00, periodicity: 'Mensal', transactionDate: '2024-07-30', status: 'Ativa'},
    {id: '25', customerId: '900451', planName: 'PREMIUM GOLD', price: 233.00, periodicity: 'Mensal', transactionDate: '2024-07-29', status: 'Ativa'},
    {id: '26', customerId: '900453', planName: 'MEDIO GOLD', price: 195.00, periodicity: 'Mensal', transactionDate: '2024-07-24', status: 'Ativa'},
    {id: '27', customerId: '900460', planName: 'PREMIUM GOLD', price: 233.00, periodicity: 'Mensal', transactionDate: '2024-07-26', status: 'Ativa'},
    {id: '28', customerId: '900461', planName: 'PREMIUM GOLD', price: 233.00, periodicity: 'Mensal', transactionDate: '2024-07-19', status: 'Ativa'},
    {id: '29', customerId: '900481', planName: 'MEDIO GOLD', price: 195.00, periodicity: 'Mensal', transactionDate: '2024-07-25', status: 'Ativa'},
    {id: '30', customerId: '900482', planName: 'MEDIO GOLD', price: 195.00, periodicity: 'Mensal', transactionDate: '2024-07-30', status: 'Ativa'},
    {id: '31', customerId: '900486', planName: 'PREMIUM GOLD', price: 233.00, periodicity: 'Mensal', transactionDate: '2024-07-26', status: 'Ativa'},
    {id: '32', customerId: '900487', planName: 'PREMIUM GOLD', price: 233.00, periodicity: 'Mensal', transactionDate: '2024-07-24', status: 'Ativa'},
    {id: '33', customerId: '900493', planName: 'PREMIUM GOLD', price: 233.00, periodicity: 'Mensal', transactionDate: '2025-06-20', status: 'Ativa'},
    {id: '34', customerId: '900496', planName: 'CABELO GOLD', price: 153.00, periodicity: 'Mensal', transactionDate: '2024-07-24', status: 'Ativa'},
    {id: '35', customerId: '900500', planName: 'PREMIUM GOLD', price: 233.00, periodicity: 'Mensal', transactionDate: '2024-07-29', status: 'Ativa'},
    {id: '36', customerId: '900505', planName: 'PREMIUM GOLD', price: 233.00, periodicity: 'Mensal', transactionDate: '2024-07-25', status: 'Ativa'},
    {id: '37', customerId: '900509', planName: 'PREMIUM GOLD', price: 233.00, periodicity: 'Mensal', transactionDate: '2024-07-25', status: 'Ativa'},
    {id: '38', customerId: '900510', planName: 'PREMIUM GOLD', price: 233.00, periodicity: 'Mensal', transactionDate: '2024-07-24', status: 'Ativa'},
    {id: '39', customerId: '900513', planName: 'PLANO BARBA GOLD', price: 176.00, periodicity: 'Mensal', transactionDate: '2025-07-07', status: 'Ativa'},
    {id: '40', customerId: '945562', planName: 'PREMIUM GOLD', price: 233.00, periodicity: 'Mensal', transactionDate: '2025-07-25', status: 'Ativa'},
    {id: '41', customerId: '994736', planName: 'MEDIO GOLD', price: 195.00, periodicity: 'Mensal', transactionDate: '2025-07-19', status: 'Ativa'},
    {id: '42', customerId: '996935', planName: 'PREMIUM GOLD', price: 233.00, periodicity: 'Mensal', transactionDate: '2025-07-25', status: 'Ativa'},
    {id: '43', customerId: '999545', planName: 'PREMIUM GOLD', price: 233.00, periodicity: 'Mensal', transactionDate: '2025-07-26', status: 'Ativa'},
    {id: '44', customerId: '999590', planName: 'PREMIUM GOLD', price: 233.00, periodicity: 'Mensal', transactionDate: '2025-07-25', status: 'Ativa'},
    {id: '45', customerId: '1000125', planName: 'CABELO GOLD', price: 153.00, periodicity: 'Mensal', transactionDate: '2025-07-25', status: 'Ativa'},
    {id: '46', customerId: '1003480', planName: 'PREMIUM GOLD', price: 233.00, periodicity: 'Mensal', transactionDate: '2025-07-29', status: 'Ativa'},
    {id: '47', customerId: '1004859', planName: 'CABELO GOLD', price: 153.00, periodicity: 'Mensal', transactionDate: '2025-07-30', status: 'Ativa'},
    {id: '48', customerId: '1025105', planName: 'PREMIUM GOLD', price: 233.00, periodicity: 'Mensal', transactionDate: '2025-07-25', status: 'Ativa'},
    {id: '49', customerId: '1165228', planName: 'CABELO GOLD', price: 153.00, periodicity: 'Mensal', transactionDate: '2025-07-23', status: 'Ativa'},
    {id: '50', customerId: '1254734', planName: 'CABELO GOLD', price: 153.00, periodicity: 'Mensal', transactionDate: '2025-06-13', status: 'Ativa'},
    {id: '51', customerId: '1342809', planName: 'CABELO GOLD', price: 153.00, periodicity: 'Mensal', transactionDate: '2025-07-29', status: 'Ativa'},
    {id: '52', customerId: '1343386', planName: 'PREMIUM GOLD', price: 233.00, periodicity: 'Mensal', transactionDate: '2025-07-25', status: 'Ativa'},
    {id: '53', customerId: '1369450', planName: 'MEDIO GOLD', price: 195.00, periodicity: 'Mensal', transactionDate: '2025-07-24', status: 'Ativa'},
    {id: '54', customerId: '1459859', planName: 'CABELO GOLD', price: 153.00, periodicity: 'Mensal', transactionDate: '2025-07-10', status: 'Ativa'},
    {id: '55', customerId: '1470052', planName: 'MEDIO GOLD', price: 195.00, periodicity: 'Mensal', transactionDate: '2025-07-30', status: 'Ativa'},
    {id: '56', customerId: '1552018', planName: 'CABELO GOLD', price: 153.00, periodicity: 'Mensal', transactionDate: '2025-07-25', status: 'Ativa'},
    {id: '57', customerId: '1596982', planName: 'MEDIO GOLD', price: 195.00, periodicity: 'Mensal', transactionDate: '2025-07-25', status: 'Ativa'},
    {id: '58', customerId: '1602308', planName: 'CABELO GOLD', price: 153.00, periodicity: 'Mensal', transactionDate: '2025-07-23', status: 'Ativa'},
    {id: '59', customerId: '1840868', planName: 'MEDIO GOLD', price: 195.00, periodicity: 'Mensal', transactionDate: '2025-07-25', status: 'Ativa'},
    {id: '60', customerId: '1843837', planName: 'CABELO GOLD', price: 153.00, periodicity: 'Mensal', transactionDate: '2025-07-16', status: 'Ativa'},
    {id: '61', customerId: '1905346', planName: 'PREMIUM GOLD', price: 233.00, periodicity: 'Mensal', transactionDate: '2025-07-19', status: 'Ativa'},
    {id: '62', customerId: '1928174', planName: 'MEDIO GOLD', price: 195.00, periodicity: 'Mensal', transactionDate: '2025-07-23', status: 'Ativa'},
    {id: '63', customerId: '1945075', planName: 'CABELO GOLD', price: 153.00, periodicity: 'Mensal', transactionDate: '2025-07-24', status: 'Ativa'},
    {id: '64', customerId: '1960690', planName: 'CABELO GOLD', price: 153.00, periodicity: 'Mensal', transactionDate: '2025-06-28', status: 'Ativa'},
    {id: '65', customerId: '1974245', planName: 'PREMIUM GOLD', price: 233.00, periodicity: 'Mensal', transactionDate: '2025-07-02', status: 'Ativa'},
    {id: '66', customerId: '1979736', planName: 'CABELO GOLD', price: 153.00, periodicity: 'Mensal', transactionDate: '2025-07-08', status: 'Ativa'},
    {id: '67', customerId: '1980701', planName: 'CABELO GOLD', price: 153.00, periodicity: 'Mensal', transactionDate: '2025-07-04', status: 'Ativa'},
    {id: '68', customerId: '2016664', planName: 'PREMIUM GOLD', price: 233.00, periodicity: 'Mensal', transactionDate: '2025-07-17', status: 'Ativa'},
    {id: '69', customerId: '2022882', planName: 'CABELO GOLD', price: 153.00, periodicity: 'Mensal', transactionDate: '2025-07-12', status: 'Ativa'},
    {id: '70', customerId: '2052874', planName: 'MEDIO GOLD', price: 195.00, periodicity: 'Mensal', transactionDate: '2025-07-18', status: 'Ativa'},
    {id: '71', customerId: '2074740', planName: 'MEDIO GOLD', price: 195.00, periodicity: 'Mensal', transactionDate: '2025-07-24', status: 'Ativa'},
    {id: '72', customerId: '2093848', planName: 'MEDIO GOLD', price: 195.00, periodicity: 'Mensal', transactionDate: '2025-07-29', status: 'Ativa'},
    {id: '73', customerId: '2094286', planName: 'MEDIO GOLD', price: 195.00, periodicity: 'Mensal', transactionDate: '2025-07-29', status: 'Ativa'},
    {id: '74', customerId: '2094287', planName: 'CABELO GOLD', price: 153.00, periodicity: 'Mensal', transactionDate: '2025-07-30', status: 'Ativa'},
    {id: '75', customerId: '2094288', planName: 'PREMIUM GOLD', price: 233.00, periodicity: 'Mensal', transactionDate: '2025-05-29', status: 'Ativa'},
    {id: '76', customerId: '2094289', planName: 'CABELO GOLD', price: 153.00, periodicity: 'Mensal', transactionDate: '2025-06-22', status: 'Ativa'},
];
