



import { db } from './firebase';
import { collection, getDocs, addDoc, doc, setDoc, deleteDoc, writeBatch, query, where, getCountFromServer, getDoc, updateDoc } from "firebase/firestore";
import { format, parseISO, parse, addMonths } from 'date-fns';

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
    lastVisit?: string | null; // YYYY-MM-DD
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
    origin: 'app' | 'reception' | 'other';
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
    { id: '2', name: 'Corte de Cabelo', duration: 30, price: 75 },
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


export let contracts: Contract[] = [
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
    {id: '14', customerId: '900419', planName: 'MEDIO GOLD', price: 195.00, periodicity: 'Mensal', transactionDate: '2024-07-24', status: 'Ativa'},
    {id: '15', customerId: '900423', planName: 'PREMIUM GOLD', price: 233.00, periodicity: 'Mensal', transactionDate: '2024-07-19', status: 'Ativo'},
    {id: '16', customerId: '900425', planName: 'MEDIO GOLD', price: 195.00, periodicity: 'Mensal', transactionDate: '2024-07-22', status: 'Ativo'},
    {id: '17', customerId: '900429', planName: 'PREMIUM GOLD', price: 233.00, periodicity: 'Mensal', transactionDate: '2024-07-25', status: 'Ativo'},
    {id: '18', customerId: '900430', planName: 'PREMIUM GOLD', price: 233.00, periodicity: 'Mensal', transactionDate: '2024-07-17', status: 'Ativa'},
    {id: '19', customerId: '900431', planName: 'MEDIO GOLD', price: 195.00, periodicity: 'Mensal', transactionDate: '2024-07-24', status: 'Ativa'},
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

// Add a new contract
export const addContract = async (contractData: Omit<Contract, 'id'>) => {
    try {
        const newContract = {
            ...contractData,
            status: 'Ativo' as const,
            periodicity: 'Mensal' as const,
        };

        const docRef = await addDoc(collection(db, "contracts"), newContract);
        const newContractWithId = { id: docRef.id, ...newContract };

        // Update local array (optional, depends on usage)
        contracts.push(newContractWithId);

        // Update the customer's plan status
        const customerRef = doc(db, "customers", contractData.customerId);
        await updateDoc(customerRef, {
            plan: contractData.planName,
            nextPayment: format(addMonths(parseISO(contractData.transactionDate), 1), 'dd/MM/yyyy'),
        });
        
        await fetchCustomers(); // Refresh local cache

        return newContractWithId;

    } catch (error) {
        console.error("Error adding contract: ", error);
        throw error;
    }
};


// Temporary list for one-time import
export const initialCustomersToImport = [
    { id: '900388', name: 'DANIEL HONORATO', cpf: '386.993.478-02', email: 'daniel.hono@hotmail.com', phone: '(19) 98319-3030', birthDate: '24/07/1987', registrationDate: '10/06/2024', lastVisit: '2025-07-24' },
    { id: '515418', name: 'Acácio Ribeiro', email: 'ribeiro.acacio@icloud.com', phone: '(19) 99823-8828', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: '2024-10-16'},
    { id: '515419', name: 'Ana Vendimiatti', email: 'apdfreitas2@gmail.com', phone: '(19) 98725-4570', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: null},
    { id: '515420', name: 'Andre Vaz', email: 'andrefvaz@gmail.com', phone: '(19) 97155-0909', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: null},
    { id: '515421', name: 'Arthur Anselmi', email: 'anselmifabs@gmail.com', phone: '(19) 98923-3543', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: null},
    { id: '515422', name: 'Arthur Dias', email: 'arthur.vdias.vini@gmail.com', phone: '(19) 99928-6571', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: '2024-11-16'},
    { id: '515423', name: 'Brunno Perrella', email: 'perrella.brunno08@gmail.com', phone: '(19) 99244-7567', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: '2024-11-28'},
    { id: '515424', name: 'Bruno Bonato', email: 'jshtbhpvy2@privaterelay.appleid.com', phone: '(11) 99520-6551', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: '2024-10-15'},
    { id: '515425', name: 'Bruno Ariovaldo Mascia', cpf: '339.113.118-77', email: 'masciabruno@gmail.com', phone: '(19) 99470-2917', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: '2025-05-07', address: { street: 'Rua Vinte e Quatro de Outubro', neighborhood: 'Centro', city: 'Vinhedo', state: 'SP', number: '174' }},
    { id: '515426', name: 'Bruno Turoka', email: 'brunoturolamaccariello@gmail.com', phone: '(19) 99606-8320', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: null},
    { id: '515427', name: 'Caio Graciolli', email: 'caio.graciolli@gmail.com', phone: '(11) 98402-2885', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: '2025-06-04'},
    { id: '515428', name: 'Caua Gurgel', email: 'cauaeag@yahoo.com', phone: '(19) 99728-8686', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: '2025-03-18'},
    { id: '515429', name: 'Cláudio Botelho', cpf: '444.695.798-82', email: 'claudiobotelho19@hotmail.com', phone: '(19) 99417-2910', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: '2025-07-22', address: { street: 'Rua Granada', neighborhood: 'Capela', city: 'Vinhedo', state: 'SP', number: '71' }},
    { id: '515430', name: 'Daniel Terra', email: 'dmterra@hotmail.com', phone: '(11) 98114-4537', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: '2025-07-12'},
    { id: '515431', name: 'Davi Panicati', cpf: '465.106.288-13', email: 'davipanicatict@gmail.com', phone: '(19) 98810-4493', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: '2025-04-12'},
    { id: '515432', name: 'Eduardo Diniz', email: 'cediniz.adv@gmail.com', phone: '(19) 99457-6442', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: null},
    { id: '515434', name: 'Eduardo Ramos', email: 'edumavileo@gmail.com', phone: '(11) 99328-8275', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: '2025-02-26'},
    { id: '515435', name: 'Eliane Barth', email: 'elianescalonbarth@gmail.com', phone: '(19) 98158-7080', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: '2025-07-15'},
    { id: '515436', name: 'Enzo Zampieri', cpf: '451.961.368-00', email: 'enzo.zampieri12@gmail.com', phone: '(11) 97237-2006', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: '2025-07-23'},
    { id: '515438', name: 'Felipe Oliveira', email: 'felipe.brossa@gmail.com', phone: '(19) 97828-3617', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: null},
    { id: '515439', name: 'Fernando Sanino', cpf: '151.580.898-09', email: 'fernandosanino@gmail.com', phone: '(19) 99441-8880', birthDate: '02/06/1972', registrationDate: '20/03/2024', lastVisit: '2025-07-23'},
    { id: '515440', name: 'Frederico Antônio', email: 'tdnfred22@gmail.com', phone: '(51) 99908-2006', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: '2025-04-10'},
    { id: '515441', name: 'Gabriel Galvão', email: 'galvaovinhedo@gmail.com', phone: '(19) 99797-3120', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: '2025-07-08'},
    { id: '515442', name: 'Gabriel Leal', email: 'leal.gabriel@hotmail.com', phone: '(19) 97130-4205', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: null},
    { id: '515443', name: 'Gabriel Viel', email: 'viel.gabriel10@gmail.com', phone: '(19) 99892-8324', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: null},
    { id: '515444', name: 'Guilherme Fontanesi', cpf: '545.727.568-05', email: '1guilhermefontanesi@gmail.com', phone: '(19) 97170-9494', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: '2025-03-19'},
    { id: '515445', name: 'Guilherme Regis', email: 'guilhermejregis@gmail.com', phone: '(11) 97663-6401', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: null },
    { id: '515446', name: 'Henrique Galvão', email: 'henrique.galvao@hotmail.com', phone: '(19) 99663-2278', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: null },
    { id: '515447', name: 'João Victor Neves Castro', cpf: '468.897.028-59', email: 'joaovictorncastro@gmail.com', phone: '(19) 99799-0185', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: '2025-07-24', address: { street: 'Rua Sylvio Belmiro Edueta', neighborhood: 'Capela', city: 'Vinhedo', state: 'SP', number: '269' }},
    { id: '515448', name: 'João Diniz', email: 'joao.v.o.diniz@gmail.com', phone: '(19) 99961-2009', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: null },
    { id: '515449', name: 'João Mattos', email: 'joaomattos199623@gmail.com', phone: '(19) 99761-6155', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: '2025-06-16' },
    { id: '515450', name: 'Jorge Planet', email: 'jorge.mira@gmail.com', phone: '(11) 99774-7775', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: null },
    { id: '515451', name: 'Kazuo Yokobatake', email: 'kazuo.yokobatake@gmail.com', phone: '(11) 95245-8626', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: null },
    { id: '515452', name: 'Leonardo Duarte', email: 'leogaspd@gmail.com', phone: '(19) 99846-9296', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: '2025-06-12' },
    { id: '515453', name: 'Leonardo Nesso', email: 'leonardo.nesso@gmail.com', phone: '(19) 98818-3553', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: null },
    { id: '515454', name: 'Lucas Frugeri Umbelino', email: 'umbelinolucas.lfu@gmail.com', phone: '(11) 99999-4208', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: null },
    { id: '515455', name: 'Lucas Mazzotini', cpf: '467.510.028-74', email: 'lucasmazzotini@gmail.com', phone: '(19) 99254-0633', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: '2025-07-30' },
    { id: '515456', name: 'Marcelo da', email: 'marcelo.cicolo.s@gmail.com', phone: '(11) 97633-0499', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: '2024-11-22' },
    { id: '515457', name: 'Marcos Pinhata', email: 'marcos@pinhataimoveis.com.br', phone: '(19) 99929-8701', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: '2024-11-07' },
    { id: '515458', name: 'Marco Sudario', cpf: '487.301.558-86', email: 'marcojuniorcriolo@gmail.com', phone: '(19) 99590-7202', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: '2025-05-08' },
    { id: '515459', name: 'Mariana Marchiori', email: 'mariana_marchiori@hotmail.com', phone: '(19) 98135-8741', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: '2025-07-30' },
    { id: '515460', name: 'Nicolas Barth', email: 'bibobas08@gmail.com', phone: '(19) 9664-0708', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: null },
    { id: '515461', name: 'Oscar De Oliveira Nunes Neto', email: 'onunes281@gmail.com', phone: '(19) 99656-2878', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: null },
    { id: '515462', name: 'errado', email: 'rafaelbaarros2020rf@gmail.com', phone: '(19) 98849-5615', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: '2025-03-01' },
    { id: '515463', name: 'Rafael de Arruda Camargo', email: 'rafa.camargo865@gmail.com', phone: '(19) 98364-1601', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: null },
    { id: '515464', name: 'Renato Collares', email: 'renatoacollares@gmail.com', phone: '(19) 98603-2797', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: null },
    { id: '515465', name: 'Renato Rossi', email: 'rossi.r@uol.com.br', phone: '(11) 96343-4104', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: '2025-07-04' },
    { id: '515466', name: 'Ricardo Andrietta Rossi', email: 'ricardorossirr@gmail.com', phone: '(16) 98232-0210', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: null },
    { id: '515467', name: 'Ricardo Feraiorni', cpf: '274.392.078-58', email: 'riorni2020@gmail.com', phone: '(11) 99677-8874', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: '2024-11-19' },
    { id: '515468', name: 'Rodrigo Garcia', email: 'rgarcia@mdxtelecom.com.br', phone: '(11) 99962-6763', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: '2024-10-29' },
    { id: '515469', name: 'Rodrigo Gastaldi', email: 'rod.gastaldi@gmail.com', phone: '(19) 98120-1333', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: null },
    { id: '515470', name: 'Rodrigo Petkevicius', email: 'digo.petkevicius@hotmail.com', phone: '(19) 99579-3883', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: '2025-04-08' },
    { id: '515471', name: 'Roger Madeiro', email: 'madeiroroger@gmail.com', phone: '(11) 99698-4802', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: null },
    { id: '515472', name: 'Thiago Fontes', email: 'thirosa22@gmail.com', phone: '(19) 98989-3193', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: '2025-07-08' },
    { id: '515473', name: 'Thiago Miyamoto', email: 'thiagomiyamoto@hotmail.com', phone: '(19) 99658-2053', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: null },
    { id: '515474', name: 'Vinicius Costa', email: 'viniciusmatoscosta@gmail.com', phone: '(19) 98213-5031', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: '2025-07-15' },
    { id: '515476', name: 'Wesley Nascimento', email: 'wesley_westt@yahoo.com.br', phone: '(11) 98719-6654', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: '2025-07-23' },
    { id: '515477', name: 'Zeca Mortarelli', cpf: '385.803.038-42', email: 'zeca@carflax.com.br', phone: '(11) 96848-7958', birthDate: '01/01/2000', registrationDate: '20/03/2024', lastVisit: '2025-07-26', address: { street: 'Avenida Jardim', neighborhood: 'Vista Alegre', city: 'Vinhedo', state: 'SP', number: '150' }},
    { id: '555088', name: 'Thiago Caliman', cpf: '222.018.948-17', email: 'thiago_caliman@hotmail.com', phone: '(11) 98720-0415', birthDate: '01/01/2000', registrationDate: '08/04/2024', lastVisit: '2025-07-26' },
    { id: '855093', name: 'Eduardo Cashbarber', cpf: '079.270.289-10', email: 'suporte@gmail.com', phone: '(41) 99759-1647', birthDate: '13/09/1993', registrationDate: '15/08/2024', lastVisit: null },
    { id: '900392', name: 'Adiel Vieira', cpf: '383.905.978-02', email: 'adiel@adigus.com.br', phone: '(19) 99228-4235', birthDate: '17/03/1989', registrationDate: '31/08/2024', lastVisit: '2025-07-22' },
    { id: '900393', name: 'Adriano Oliveira', cpf: '405.079.598-17', email: 'adrianodossantosdeoliveira21@gmail.com', phone: '(19) 98836-3241', birthDate: '21/09/1990', registrationDate: '31/08/2024', lastVisit: null },
    { id: '900394', name: 'Alan Mizobute', cpf: '277.603.048-70', email: 'A.Mizobuti@terra.com.br', phone: '(11) 98522-7949', birthDate: '13/11/1979', registrationDate: '31/08/2024', lastVisit: null },
    { id: '900395', name: 'Alberto Panuci', cpf: '056.308.618-16', email: 'Cebrianap@gmail.com', phone: '(21) 99690-8288', birthDate: '29/07/1964', registrationDate: '31/08/2024', lastVisit: null },
    { id: '900396', name: 'Alexandre Ribeiro', cpf: '411.693.348-14', email: 'Alexandreffr99@gmail.com', phone: '(19) 99648-6607', birthDate: '25/02/1999', registrationDate: '31/08/2024', lastVisit: '2025-07-30' },
    { id: '900397', name: 'Allyson Nóbrega Cebrian', cpf: '403.512.168-12', email: 'cebrian.allyson@gmail.com', phone: '(11) 97676-3023', birthDate: '10/07/1991', registrationDate: '31/08/2024', lastVisit: '2024-10-10' },
    { id: '900398', name: 'Alvaro Film', cpf: '383.356.648-54', email: 'alvogordo@hotmail.com', phone: '(19) 99522-0101', birthDate: '05/12/1988', registrationDate: '31/08/2024', lastVisit: '2025-02-27' },
    { id: '900399', name: 'Anderson Galvao', cpf: '150.002.748-06', email: 'Dolagalvao@gmail.com', phone: '(19) 99797-2276', birthDate: '28/02/1973', registrationDate: '31/08/2024', lastVisit: '2025-04-11' },
    { id: '900400', name: 'Andre Maluf Figueiredo', cpf: '157.290.158-60', email: 'andremaluf@uol.com.br', phone: '(19) 99662-6163', birthDate: '04/02/1973', registrationDate: '31/08/2024', lastVisit: '2024-11-20' },
    { id: '900401', name: 'Andre Ribeiro', cpf: '264.549.498-69', email: 'andreriber79@gmail.com', phone: '(19) 99124-6558', birthDate: '23/06/1979', registrationDate: '31/08/2024', lastVisit: '2025-07-19' },
    { id: '900402', name: 'André Savioli', cpf: '221.878.158-11', email: 'andreluiz.savioli@gmail.com', phone: '(11) 99689-4929', birthDate: '28/07/1981', registrationDate: '31/08/2024', lastVisit: '2025-07-25' },
    { id: '900403', name: 'Andre Storino', cpf: '496.517.728-24', email: 'dede870@gmail.com', phone: '(19) 99804-7050', birthDate: '08/09/1998', registrationDate: '31/08/2024', lastVisit: '2025-04-02' },
    { id: '900404', name: 'Arthur Picao dos Anjos', cpf: '867.898.050-87', email: 'Regilaine@me.com', phone: '(19) 99344-9775', birthDate: '10/01/2013', registrationDate: '31/08/2024', lastVisit: '2025-06-05' },
    { id: '900405', name: 'Arilson Silva', cpf: '206.289.708-11', email: 'arilson@grupoaraujoengenharia.com.br', phone: '(19) 99271-2715', birthDate: '06/11/1975', registrationDate: '31/08/2024', lastVisit: '2025-07-19' },
    { id: '900406', name: 'Arthur Riccioti', cpf: '580.799.358-66', email: 'arthurgiardelli@gmail.com', phone: '(19) 99170-6774', birthDate: '27/01/2003', registrationDate: '31/08/2024', lastVisit: '2025-07-26' },
    { id: '900407', name: 'Arthur Trigueiro', cpf: '219.583.588-51', email: 'Professor.trigueiros@gmail.com', phone: '(19) 98340-9888', birthDate: '26/09/1981', registrationDate: '31/08/2024', lastVisit: '2025-07-15' },
    { id: '900408', name: 'Bruno Musolino', cpf: '327.720.298-40', email: 'bruno@musolino.com.br', phone: '(11) 98264-6688', birthDate: '22/04/1984', registrationDate: '31/08/2024', lastVisit: '2024-11-29' },
    { id: '900409', name: 'Caiê Perez', cpf: '341.558.508-50', email: 'caieperez13@gmail.com', phone: '(19) 98800-2323', birthDate: '12/02/1986', registrationDate: '31/08/2024', lastVisit: '2025-07-30' },
    { id: '900410', name: 'Caio Bracalente', cpf: '358.006.148-81', email: 'caio_bracalenti@hotmail.com', phone: '(19) 98333-4734', birthDate: '04/07/1993', registrationDate: '31/08/2024', lastVisit: '2025-07-16' },
    { id: '900411', name: 'Caique Pecanha', cpf: '440.712.878-02', email: 'caiquecp@outlook.com', phone: '(19) 99691-9333', birthDate: '20/04/1995', registrationDate: '31/08/2024', lastVisit: '2025-07-30' },
    { id: '900412', name: 'Carlos Eduardo', cpf: '486.228.218-03', email: 'cadufavabt@gmail.com', phone: '(11) 99587-2401', birthDate: '24/01/2007', registrationDate: '31/08/2024', lastVisit: '2024-11-20' },
    { id: '900413', name: 'Carlos Silva', cpf: '400.078.448-08', email: 'carlosmusicman@icloud.com', phone: '(19) 99438-3033', birthDate: '20/05/1991', registrationDate: '31/08/2024', lastVisit: null },
    { id: '900414', name: 'Cauã Battaus', cpf: '424.462.378-78', email: 'cauabattaus@hotmail.com', phone: '(19) 99838-7845', birthDate: '16/01/2004', registrationDate: '31/08/2024', lastVisit: '2025-04-02' },
    { id: '900415', name: 'Cesar Steck', cpf: '369.050.658-11', email: 'juniossteck123@gmail.com', phone: '(19) 99947-5006', birthDate: '24/05/1998', registrationDate: '31/08/2024', lastVisit: '2024-10-23' },
    { id: '900416', name: 'Cicero de Almeida', cpf: '102.109.824-89', email: 'cicerojosecicerodealmeidadossa@gmail.com', phone: '(19) 98140-0106', birthDate: '20/09/2007', registrationDate: '31/08/2024', lastVisit: '2025-04-09' },
    { id: '900417', name: 'Cris Guelfi', cpf: 'N/A', email: 'cacalatas@terra.com.br', phone: '(19) 98843-1976', birthDate: '19/03/1976', registrationDate: '31/08/2024', lastVisit: null },
    { id: '900418', name: 'Daniel Campovilla', cpf: '281.222.848-25', email: 'danielcampovilla@hotmai.com', phone: '(19) 99486-5523', birthDate: '05/05/1979', registrationDate: '31/08/2024', lastVisit: '2025-06-18' },
    { id: '900419', name: 'Denis Alves Ferreira', cpf: '015.755.100-81', email: 'aferreira.denis@gmail.com', phone: '(11) 97761-1786', birthDate: '21/02/1992', registrationDate: '31/08/2024', lastVisit: '2025-07-24' },
    { id: '900420', name: 'Douglas Thompson', cpf: '546.396.078-06', email: 'douglasthompsonimperi@hotmail.com', phone: '(19) 99964-9190', birthDate: '05/03/2004', registrationDate: '31/08/2024', lastVisit: '2025-05-23' },
    { id: '900421', name: 'Edlar Santana', cpf: 'N/A', email: 'edlarsantanazf@hotmail.com', phone: '(19) 99632-3096', birthDate: '07/01/1995', registrationDate: '31/08/2024', lastVisit: null },
    { id: '900422', name: 'Edson Brochetto', cpf: '042.305.988-23', email: 'na@narepresentacoes.com.br', phone: '(19) 99603-2631', birthDate: '29/07/1962', registrationDate: '31/08/2024', lastVisit: '2024-11-02' },
    { id: '900423', name: 'Eduardo Luiz', cpf: '382.582.068-85', email: 'luiseduardo.ruiz@adv.oabsp.org.br', phone: '(11) 99720-7626', birthDate: '01/05/1989', registrationDate: '31/08/2024', lastVisit: '2025-07-19' },
    { id: '900425', name: 'Eliel Soares', cpf: '386.986.438-92', email: 'elielsoares.a@gmail.com', phone: '(19) 99999-3781', birthDate: '18/03/1991', registrationDate: '31/08/2024', lastVisit: '2025-07-22' },
    { id: '900426', name: 'Enzo Negrao', cpf: '445.062.638-98', email: 'negraoenzo@gmail.com', phone: '(19) 99688-2054', birthDate: '10/11/2001', registrationDate: '31/08/2024', lastVisit: '2025-02-26' },
    { id: '900427', name: 'Fabio Quintao', cpf: '376.793.108-74', email: 'fabioquintao@live.com', phone: '(19) 98801-8689', birthDate: '16/05/1990', registrationDate: '31/08/2024', lastVisit: '2025-05-21' },
    { id: '900428', name: 'Felipe Chaves', cpf: '442.591.958-08', email: 'fechaves17@icloud.com', phone: '(19) 98921-3677', birthDate: '04/05/1995', registrationDate: '31/08/2024', lastVisit: '2024-11-22' },
    { id: '900429', name: 'Felipe Jacoto', cpf: '378.886.408-77', email: 'fj@grupoix.com.br', phone: '(11) 94779-3980', birthDate: '02/02/1990', registrationDate: '31/08/2024', lastVisit: '2025-07-25' },
    { id: '900430', name: 'Felipe Lima', cpf: '397.103.118-83', email: 'fe_ads_93@hotmail.com', phone: '(11) 99617-4730', birthDate: '03/09/1993', registrationDate: '31/08/2024', lastVisit: '2025-07-17' },
    { id: '900431', name: 'Felipe Marques', cpf: '335.002.088-78', email: 'Fl.marques@yahoo.com', phone: '(19) 99925-6620', birthDate: '05/05/1988', registrationDate: '31/08/2024', lastVisit: '2025-07-24' },
    { id: '900432', name: 'Felipe Wolff', cpf: '481.917.848-23', email: 'felipewbecker@hotmail.com', phone: '(19) 99410-2112', birthDate: '11/01/1996', registrationDate: '31/08/2024', lastVisit: '2025-06-06' },
    { id: '900433', name: 'Fernando Ferraz', cpf: '433.907.568-09', email: 'Fernandofontesferraz@gmail.com', phone: '(19) 99409-2349', birthDate: '07/05/1994', registrationDate: '31/08/2024', lastVisit: null },
    { id: '900434', name: 'Fernando Henrique', cpf: '482.476.538-26', email: 'fh24112007@gmail.com', phone: '(19) 98987-4892', birthDate: '24/11/2007', registrationDate: '31/08/2024', lastVisit: '2024-11-29' },
    { id: '900435', name: 'Fernando Novaes', cpf: '427.536.848-71', email: 'iamfernandonovaes@gmail.com', phone: '(19) 98161-7733', birthDate: '07/02/2000', registrationDate: '31/08/2024', lastVisit: '2025-07-08' },
    { id: '900436', name: 'Gabriel De Menezes', cpf: '527.167.428-20', email: 'bibielbarros@gmail.com', phone: '(19) 99841-8001', birthDate: '10/01/2009', registrationDate: '31/08/2024', lastVisit: '2025-07-03' },
    { id: '900437', name: 'Gabriel Hepp', cpf: '086.963.614-66', email: 'gabrielhepp014@gmail.com', phone: '(11) 97175-7739', birthDate: '11/10/2004', registrationDate: '31/08/2024', lastVisit: '2025-05-03' },
    { id: '900438', name: 'Gabriel Sanino', cpf: '513.777.898-29', email: 'gabrielsanino01@gmail.com', phone: '(19) 98837-3051', birthDate: '14/07/2005', registrationDate: '31/08/2024', lastVisit: '2025-07-24' },
    { id: '900439', name: 'Gabriel Santos', cpf: '470.017.078-64', email: 'vcap98@yahoo.com.br', phone: '(19) 99909-6101', birthDate: '09/04/1998', registrationDate: '31/08/2024', lastVisit: '2025-07-23' },
    { id: '900440', name: 'Gabriel Soldera', cpf: '549.047.458-09', email: 'Solderag071@gmail.com', phone: '(19) 99968-0206', birthDate: '02/06/2010', registrationDate: '31/08/2024', lastVisit: '2025-07-26' },
    { id: '900441', name: 'Gabriel Turola', cpf: '545.767.808-32', email: 'gacasilhas@gmail.com', phone: '(19) 97111-4068', birthDate: '26/05/2006', registrationDate: '31/08/2024', lastVisit: null },
    { id: '900442', name: 'George nussallah', cpf: '454.479.788-82', email: 'Gnussallah@gmail.com', phone: '(19) 99903-0206', birthDate: '02/06/1998', registrationDate: '31/08/2024', lastVisit: '2025-07-25' },
    { id: '900443', name: 'Gian Lucca', cpf: '526.194.988-21', email: 'gianlucca.luciano@gmail.com', phone: '(19) 99502-9292', birthDate: '20/01/2005', registrationDate: '31/08/2024', lastVisit: '2025-07-11' },
    { id: '900444', name: 'Gian Piero', cpf: '456.817.728-61', email: 'gianpieromb@gmail.com', phone: '(11) 91703-4065', birthDate: '01/12/2006', registrationDate: '31/08/2024', lastVisit: '2025-07-30' },
    { id: '900445', name: 'Guilherme Maineti de Andrade', cpf: '418.902.548-86', email: 'guimaineti.andrade@gmail.com', phone: '(19) 99153-8899', birthDate: '18/06/1993', registrationDate: '31/08/2024', lastVisit: '2025-07-25' },
    { id: '900446', name: 'Guilherme Oliveira', cpf: '462.782.948-50', email: 'Guilherme.h.o48@gmail.com', phone: '(19) 97116-5289', birthDate: '15/02/1998', registrationDate: '31/08/2024', lastVisit: '2025-04-30' },
    { id: '900447', name: 'Gustavo Bettini', cpf: '399.984.188-52', email: 'gustavo_bettini@yahoo.com', phone: '(19) 99252-1015', birthDate: '12/07/2007', registrationDate: '31/08/2024', lastVisit: '2025-03-27' },
    { id: '900449', name: 'Gustavo Busani', cpf: '513.206.628-38', email: 'gubusani@gmail.com', phone: '(19) 99126-5905', birthDate: '05/11/2004', registrationDate: '31/08/2024', lastVisit: '2025-07-01' },
    { id: '900450', name: 'Gustavo Correa', cpf: '527.744.438-65', email: 'Gustavo.bordin.correa@gmail.com', phone: '(19) 99249-3080', birthDate: '10/01/2006', registrationDate: '31/08/2024', lastVisit: '2025-07-05' },
    { id: '900451', name: 'Gustavo Cuchi', cpf: '403.519.538-33', email: 'gustavocuchi@gmail.com', phone: '(19) 99271-8006', birthDate: '31/01/1992', registrationDate: '31/08/2024', lastVisit: '2025-07-29' },
    { id: '900452', name: 'Gustavo Pires', cpf: '434.022.698-05', email: 'gustavopires157@gmail.com', phone: '(19) 98246-6911', birthDate: '16/11/1993', registrationDate: '31/08/2024', lastVisit: '2025-03-19' },
    { id: '900453', name: 'Hallisson Tordin', cpf: '271.448.888-97', email: 'halisson.tordin@gmail.com', phone: '(19) 97409-2172', birthDate: '22/06/1977', registrationDate: '31/08/2024', lastVisit: '2025-07-24' },
    { id: '900454', name: 'Haron Passarelli', cpf: '225.340.928-63', email: 'haronpassarelli@hotmail.com', phone: '(19) 97403-1955', birthDate: '29/07/1984', registrationDate: '31/08/2024', lastVisit: null },
    { id: '900455', name: 'Henrique Borguezan Quirino', cpf: '477.614.868-40', email: 'aborguezan@gmail.com', phone: '(11) 98949-1625', birthDate: '15/03/2013', registrationDate: '31/08/2024', lastVisit: '2025-07-29' },
    { id: '900456', name: 'Henrique Sotello de Oliveira', cpf: '433.659.858-40', email: 'heniquesotello4@gmail.com', phone: '(11) 97137-5818', birthDate: '04/04/1994', registrationDate: '31/08/2024', lastVisit: '2025-07-11', address: { street: 'Rua João Ferragut', neighborhood: 'Pinheirinho', city: 'Vinhedo', state: 'SP', number: '216' }},
    { id: '900457', name: 'Irineu Sguillaro', cpf: '052.880.898-32', email: 'irineu.sguillaro@yahoo.com.br', phone: '(19) 99124-7433', birthDate: '10/11/1963', registrationDate: '31/08/2024', lastVisit: '2025-07-22' },
    { id: '900458', name: 'Isaac Cruz', cpf: '488.749.618-99', email: 'Isaac.cruz@outlook.com', phone: '(19) 99245-5658', birthDate: '01/01/2000', registrationDate: '31/08/2024', lastVisit: '2025-05-10' },
    { id: '900459', name: 'Isac Zampieri', cpf: '427.697.898-63', email: 'isaczampieri@gmail.com', phone: '(11) 97237-7771', birthDate: '28/05/1993', registrationDate: '31/08/2024', lastVisit: '2025-07-26' },
    { id: '900460', name: 'Ivan Assis', cpf: '070.784.878-18', email: 'ivanassis@uol.com.br', phone: '(11) 99982-1400', birthDate: '23/07/1963', registrationDate: '31/08/2024', lastVisit: '2025-07-26' },
    { id: '900461', name: 'Ivanildo Junior', cpf: '349.522.688-66', email: 'Ivanildojunior.s@gmail.com', phone: '(19) 99285-1153', birthDate: '06/03/1987', registrationDate: '31/08/2024', lastVisit: '2025-07-19' },
    { id: '900462', name: 'Jair Viana', cpf: '105.772.238-04', email: 'jairvianatennis@hotmail.com', phone: '(19) 99659-1985', birthDate: '16/01/1967', registrationDate: '31/08/2024', lastVisit: '2024-11-26' },
    { id: '900463', name: 'Jean Calasans', cpf: '368.182.028-09', email: 'jeancalasans.jc@gmail.com', phone: '(19) 98725-7030', birthDate: '08/04/1988', registrationDate: '31/08/2024', lastVisit: '2025-07-25' },
    { id: '900464', name: 'Jefferson Quintao', cpf: '344.975.358-15', email: 'Jefquintao@gmail.com', phone: '(19) 99187-2580', birthDate: '04/09/1985', registrationDate: '31/08/2024', lastVisit: '2025-06-25' },
    { id: '900465', name: 'João Cesar', cpf: '433.902.948-42', email: 'Jcesar@bb.com.br', phone: '(19) 99148-5272', birthDate: '05/01/1994', registrationDate: '31/08/2024', lastVisit: '2025-07-25' },
    { id: '900466', name: 'João Mandrini', cpf: '488.756.288-02', email: 'joaofmandrini@gmail.com', phone: '(19) 99120-0013', birthDate: '01/01/2000', registrationDate: '31/08/2024', lastVisit: '2025-07-16' },
    { id: '900467', name: 'João Pedroso', cpf: '528.261.278-00', email: 'Joao.hpedroso@icloud.com', phone: '(19) 99312-3200', birthDate: '10/01/2000', registrationDate: '31/08/2024', lastVisit: '2025-06-13' },
    { id: '900468', name: 'João Perseguetti', cpf: '394.025.268-23', email: 'jperseguetti@gmail.com', phone: '(11) 97321-7890', birthDate: '01/10/1990', registrationDate: '31/08/2024', lastVisit: '2025-05-30' },
    { id: '900469', name: 'João Piccolo', cpf: '503.626.058-00', email: 'joaovpiccolo12@gmail.com', phone: '(19) 99249-1587', birthDate: '12/03/2007', registrationDate: '31/08/2024', lastVisit: '2025-07-17' },
    { id: '900470', name: 'João Zampirollo', cpf: '479.914.508-01', email: 'Joaozampirollo@gmail.com', phone: '(19) 99778-5918', birthDate: '01/01/2000', registrationDate: '31/08/2024', lastVisit: '2025-07-25' },
    { id: '900471', name: 'Jonathan Willian', cpf: '448.361.388-37', email: 'Jo-gatao-15@hotmail.com', phone: '(19) 98701-3820', birthDate: '01/01/2000', registrationDate: '31/08/2024', lastVisit: null },
    { id: '900472', name: 'José Augusto Favrin', cpf: '520.672.238-16', email: 'augusto.jfavrin@gmail.com', phone: '(19) 99878-3606', birthDate: '10/01/2005', registrationDate: '31/08/2024', lastVisit: '2025-06-25' },
    { id: '900473', name: 'José Neto', cpf: '211.558.108-76', email: 'ze_neto9@hotmail.com', phone: '(19) 99341-2555', birthDate: '26/06/1987', registrationDate: '31/08/2024', lastVisit: '2025-07-16' },
    { id: '900474', name: 'Kaue Nogueira', cpf: '517.069.178-02', email: 'kauenogueira2004@gmail.com', phone: '(19) 99285-9988', birthDate: '02/10/2004', registrationDate: '31/08/2024', lastVisit: '2025-06-12' },
    { id: '900475', name: 'Leandro Pinhata', cpf: '307.729.008-01', email: 'leandropinhata@hotmail.com', phone: '(19) 98115-5645', birthDate: '09/01/1983', registrationDate: '31/08/2024', lastVisit: '2025-04-16' },
    { id: '900476', name: 'Leonardo Sampaio', cpf: '513.738.978-01', email: 'leonardozsampaio@gmail.com', phone: '(19) 99401-2321', birthDate: '09/09/2008', registrationDate: '31/08/2024', lastVisit: '2025-05-23' },
    { id: '900477', name: 'Luan Furlan', cpf: '381.936.428-98', email: 'luanfurlan_@hotmail.com', phone: '(19) 99189-6663', birthDate: '26/02/1989', registrationDate: '31/08/2024', lastVisit: '2025-07-10' },
    { id: '900478', name: 'Lucas Amadeu', cpf: '542.484.228-21', email: 'amadeulucas2010@gmail.com', phone: '(19) 99292-0690', birthDate: '10/01/2010', registrationDate: '31/08/2024', lastVisit: '2025-05-30' },
    { id: '900479', name: 'Lucas Bueno', cpf: '477.530.078-29', email: 'lucasbueno2003@gmail.com', phone: '(19) 99182-3254', birthDate: '01/01/2000', registrationDate: '31/08/2024', lastVisit: '2025-06-03' },
    { id: '900480', name: 'Lucas Ferraz', cpf: '494.614.868-24', email: 'lucascferraz@uol.com.br', phone: '(11) 99990-8228', birthDate: '01/01/2000', registrationDate: '31/08/2024', lastVisit: '2025-03-27' },
    { id: '900481', name: 'Luciano Junior', cpf: '311.168.308-27', email: 'luciano.jr@unifrax.com.br', phone: '(19) 98112-2527', birthDate: '16/09/1982', registrationDate: '31/08/2024', lastVisit: '2025-07-25' },
    { id: '900482', name: 'Marcelo Bueno', cpf: '283.355.218-16', email: 'marcelobueno511@gmail.com', phone: '(19) 97157-6166', birthDate: '10/06/1978', registrationDate: '31/08/2024', lastVisit: '2025-07-30' },
    { id: '900483', name: 'Marcelo Da Silva', cpf: '400.778.658-55', email: 'marcelocs.projec@gmail.com', phone: '(11) 97633-0499', birthDate: '21/02/1995', registrationDate: '31/08/2024', lastVisit: '2025-07-18' },
    { id: '900484', name: 'Marcelo de Jesus', cpf: '218.744.078-86', email: 'marcelojg@gmail.com', phone: '(19) 98408-8833', birthDate: '11/03/1980', registrationDate: '31/08/2024', lastVisit: '2025-07-24' },
    { id: '900485', name: 'Mateus Cardoso', cpf: '463.373.108-45', email: 'mateus_crd@gmail.com', phone: '(19) 99551-8410', birthDate: '07/05/1998', registrationDate: '31/08/2024', lastVisit: '2025-04-19' },
    { id: '900486', name: 'Mauricio Avance', cpf: '461.968.568-20', email: 'mauricioavance@icloud.com', phone: '(19) 99399-7168', birthDate: '30/09/1996', registrationDate: '31/08/2024', lastVisit: '2025-07-26' },
    { id: '900487', name: 'Mauricio Zilioli Delgado', cpf: '383.607.838-45', email: 'mauriciozilioli@gmail.com', phone: '(19) 99154-8409', birthDate: '01/01/2000', registrationDate: '31/08/2024', lastVisit: '2025-07-24' },
    { id: '900488', name: 'Miguel Figueiredo de Paula', cpf: '559.311.328-99', email: 'miguelfigueiredodepaula@gmail.com', phone: '(19) 99174-5800', birthDate: '13/03/2013', registrationDate: '31/08/2024', lastVisit: null },
    { id: '900489', name: 'Nilson Junior', cpf: '037.363.807-80', email: 'nferjunior@gmail.com', phone: '(19) 99373-3935', birthDate: '09/06/1974', registrationDate: '31/08/2024', lastVisit: '2025-04-29' },
    { id: '900490', name: 'Octavio Rocha', cpf: '486.068.068-54', email: 'Octaviocrocha08@gmail.com', phone: '(19) 99830-4448', birthDate: '23/05/2008', registrationDate: '31/08/2024', lastVisit: '2025-04-01' },
    { id: '900491', name: 'Otávio Augusto Sechin', cpf: '314.683.168-69', email: 'otavio_sechin@hotmail.com', phone: '(19) 98734-8407', birthDate: '17/03/1983', registrationDate: '31/08/2024', lastVisit: null },
    { id: '900492', name: 'Otavio Ricciotti', cpf: '485.465.618-26', email: 'otavioricciotti@gmail.com', phone: '(19) 98271-3074', birthDate: '23/01/1999', registrationDate: '31/08/2024', lastVisit: '2025-07-19' },
    { id: '900493', name: 'Paulo Victor Gallo', cpf: '121.820.736-12', email: 'paulovictorgallo@gmail.com', phone: '(19) 99949-1120', birthDate: '17/02/1998', registrationDate: '31/08/2024', lastVisit: '2025-06-20' },
    { id: '900494', name: 'Pedro Figueiredo de Paula', cpf: '558.981.158-97', email: 'pedrofigueiredodepaula@gmail.com', phone: '(19) 98973-3170', birthDate: '13/10/2018', registrationDate: '31/08/2024', lastVisit: null },
    { id: '900495', name: 'Pedro Marchiori Rodrigues', cpf: '478.037.218-69', email: 'pedromarchiori06@gmail.com', phone: '(19) 99526-9753', birthDate: '27/12/2006', registrationDate: '31/08/2024', lastVisit: '2025-04-12' },
    { id: '900496', name: 'Pedro Viel Gogolla', cpf: '417.434.118-47', email: 'pedrogogolla@uol.com.br', phone: '(19) 99218-6376', birthDate: '12/12/1996', registrationDate: '31/08/2024', lastVisit: '2025-07-24' },
    { id: '900497', name: 'Percival Lucena', cpf: '270.552.528-90', email: 'plucena@gmail.com', phone: '(19) 99881-0741', birthDate: '02/04/1978', registrationDate: '31/08/2024', lastVisit: null },
    { id: '900498', name: 'Rafael Ohara', cpf: '360.353.638-06', email: 'rafa_ohara66@hotmail.com', phone: '(19) 99921-5216', birthDate: '27/08/1986', registrationDate: '31/08/2024', lastVisit: '2025-04-12' },
    { id: '900499', name: 'Rafael Belisario', cpf: '220.277.228-66', email: 'rafael@kronotec.com.br', phone: '(19) 99190-7050', birthDate: '03/09/1982', registrationDate: '31/08/2024', lastVisit: null },
    { id: '900500', name: 'Rafael Gaudenci', cpf: '338.150.528-90', email: 'Rafael.gaudenci@gmail.com', phone: '(19) 99188-3624', birthDate: '21/01/1986', registrationDate: '31/08/2024', lastVisit: '2025-07-29' },
    { id: '900501', name: 'Rafael Honorato', cpf: '507.594.608-92', email: 'honoratorafael65@gmail.com', phone: '(19) 99200-9428', birthDate: '11/10/2001', registrationDate: '31/08/2024', lastVisit: '2025-03-04' },
    { id: '900502', name: 'Rafael Humberg', cpf: '405.226.178-08', email: 'rafael.humberg@hotmail.com', phone: '(19) 99611-3797', birthDate: '06/12/1997', registrationDate: '31/08/2024', lastVisit: '2025-03-29' },
    { id: '900503', name: 'Rafael Ricoldi', cpf: '375.960.118-96', email: 'rafaelrs.eng@gmail.com', phone: '(19) 98821-6935', birthDate: '30/06/1989', registrationDate: '31/08/2024', lastVisit: '2025-06-07' },
    { id: '900504', name: 'Rafael Barros', cpf: '626.326.273-70', email: 'rafaelbarros2020rf@gmail.com', phone: '(19) 98849-5615', birthDate: '09/03/1995', registrationDate: '31/08/2024', lastVisit: '2025-04-12', address: { street: 'Rua Minas Gerais', neighborhood: 'Santa Rosa', city: 'Vinhedo', state: 'SP', number: '160' } },
    { id: '900505', name: 'Raphael Guerra', cpf: '316.641.368-51', email: 'RLguerra@vorne.com.br', phone: '(11) 97988-2287', birthDate: '13/05/1983', registrationDate: '31/08/2024', lastVisit: '2025-07-25' },
    { id: '900506', name: 'Renato Honorato', cpf: '164.212.538-57', email: 'Honorato.renato@hotmail.com', phone: '(11) 97613-4778', birthDate: '18/11/1972', registrationDate: '31/08/2024', lastVisit: null },
    { id: '900507', name: 'Ricardo Mori', email: 'ricabtc19@gmail.com', phone: '(19) 98139-0499', birthDate: '25/11/1981', registrationDate: '31/08/2024', lastVisit: null },
    { id: '900508', name: 'Rodrigo Lima', cpf: '300.140.638-08', email: 'rodrigolimabtc@gmail.com', phone: '(19) 99419-4932', birthDate: '23/08/1981', registrationDate: '31/08/2024', lastVisit: null },
    { id: '900509', name: 'Rodrigo Rotella', cpf: '277.448.948-20', email: 'cr.rotella@uol.com.br', phone: '(19) 98126-2993', birthDate: '28/07/1978', registrationDate: '31/08/2024', lastVisit: '2025-08-08' },
    { id: '900510', name: 'Tadeu H. De Oliveira', cpf: '407.445.438-60', email: 'tadeu.henrique2010@gmail.com', phone: '(19) 99782-5182', birthDate: '02/06/1990', registrationDate: '31/08/2024', lastVisit: '2025-08-07' },
    { id: '900511', name: 'Pedro Fetter', cpf: '172.862.488-63', email: 'plfetter@gmail.com', phone: '(19) 97409-1868', birthDate: '06/06/1981', registrationDate: '31/08/2024', lastVisit: '2025-09-05' },
    { id: '900512', name: 'Thiago Buchi', cpf: '327.176.598-70', email: 'Tbuchi.nascimento@gmail.com', phone: '(11) 96075-7529', birthDate: '07/08/1985', registrationDate: '31/08/2024', lastVisit: '2024-11-30' },
    { id: '900513', name: 'Thiago Latino', cpf: '369.506.808-64', email: 'thiago.santos@iwsoftware.com.br', phone: '(11) 96446-0048', birthDate: '29/05/1988', registrationDate: '31/08/2024', lastVisit: '2025-08-08', address: { street: 'Rua Arnaldo Roque Brisque', neighborhood: 'Vista Alegre', city: 'Vinhedo', state: 'SP', number: '251' }},
    { id: '900514', name: 'Thiago Serafim', cpf: '286.899.218-85', email: 'trseraphim@gmail.com', phone: '(19) 99772-8066', birthDate: '07/07/1980', registrationDate: '31/08/2024', lastVisit: null },
    { id: '900515', name: 'Victor Bossi', cpf: '432.024.888-05', email: 'Victorbossi1993@gmail.com', phone: '(19) 99680-1871', birthDate: '16/07/1993', registrationDate: '31/08/2024', lastVisit: '2025-08-07' },
    { id: '900516', name: 'Victor Medina', cpf: '440.229.038-48', email: 'victormedina_s@hotmail.com', phone: '(19) 98251-1786', birthDate: '27/12/1993', registrationDate: '31/08/2024', lastVisit: null },
    { id: '900517', name: 'Vinicius Raio', cpf: '547.927.528-33', email: 'viniciusraio88@gmail.com', phone: '(11) 93444-0374', birthDate: '30/06/2006', registrationDate: '31/08/2024', lastVisit: '2024-10-10' },
    { id: '900518', name: 'William Borges', cpf: '403.308.068-66', email: 'contaswb@gmail.com', phone: '(19) 99625-8006', birthDate: '16/05/1992', registrationDate: '31/08/2024', lastVisit: null },
    { id: '900519', name: 'Wladimir Novaes', cpf: '082.372.118-39', email: 'novasfernandes@gmail.com', phone: '(19) 98161-7711', birthDate: '21/07/1965', registrationDate: '31/08/2024', lastVisit: '2024-10-03' },
    { id: '945562', name: 'Lucas Renna', cpf: '420.172.228-79', email: 'lucasfelixdacostarenna@gmail.com', phone: '(19) 99959-0066', birthDate: '10/08/1993', registrationDate: '13/09/2024', lastVisit: '2025-08-08' },
    { id: '992588', name: 'Caio Tizeu', cpf: '345.252.648-88', email: 'caio_tizeu@hotmail.com', phone: '(19) 99355-1463', birthDate: '28/07/1986', registrationDate: '01/10/2024', lastVisit: '2025-04-10' },
    { id: '993226', name: 'Gilmar Malveiro Garcia', cpf: '216.668.918-35', email: 'gilfielgarcia@gmail.com', phone: '(19) 98324-5788', birthDate: '29/01/1979', registrationDate: '01/10/2024', lastVisit: '2025-04-12' },
    { id: '993895', name: 'Rodrigo Pinto', email: 'willianasantosbarbosa@yahoo.com.br', phone: '(11) 98308-0902', birthDate: '09/05/1978', registrationDate: '01/10/2024', lastVisit: '2025-07-22' },
    { id: '993917', name: 'Vinicius Moura', cpf: '518.881.158-82', email: 'vinivasconcelosmoura@gmail.com', phone: '(11) 98868-3574', birthDate: '05/08/2007', registrationDate: '01/10/2024', lastVisit: '2025-03-08' },
    { id: '993973', name: 'Ivo Baer', email: 'caltelesporadico@gmail.com', phone: '(19) 98422-5151', birthDate: '21/08/1960', registrationDate: '01/10/2024', lastVisit: '2025-07-01' },
    { id: '994033', name: 'Renan Lucas', email: 'renanborges.agular@hotmail.com', phone: '(19) 99972-5862', birthDate: '20/06/2002', registrationDate: '01/10/2024', lastVisit: '2024-10-29' },
    { id: '994064', name: 'Marcelo Dan Ayesh', email: 'ligiadan@hotmail.com', phone: '(11) 97355-1785', birthDate: '10/11/2011', registrationDate: '01/10/2024', lastVisit: '2025-08-05' },
    { id: '994088', name: 'Paulo André Jose da Silva', cpf: '567.662.728-05', email: 'pauloandredsn@gmail.com', phone: '(19) 98368-5382', birthDate: '25/11/2006', registrationDate: '01/10/2024', lastVisit: '2024-11-30', address: { street: 'Rua Olívio Tomé', neighborhood: 'Santa Claudina', city: 'Vinhedo', state: 'SP', number: '256' } },
    { id: '994098', name: 'Caio Vasconcelos de Moura', cpf: '518.881.948-12', email: 'szcaio971@gmail.com', phone: '(11) 98850-5918', birthDate: '13/11/2009', registrationDate: '01/10/2024', lastVisit: '2024-11-12' },
    { id: '994501', name: 'Breno Batistuzo Garcia', email: 'brenobgarcia@gmail.com', phone: '(11) 99933-2007', birthDate: '26/06/2007', registrationDate: '01/10/2024', lastVisit: '2025-07-24' },
    { id: '994622', name: 'Rafael Magalhaes', cpf: '448.757.068-98', email: 'magalhaesraffael@hotmail.com', phone: '(19) 98119-2909', birthDate: '09/07/1996', registrationDate: '01/10/2024', lastVisit: '2024-11-22' },
    { id: '994736', name: 'Bruno galle', cpf: '329.155.898-79', email: 'Bgalle@hotmail.com', phone: '(19) 98838-0007', birthDate: '13/12/1985', registrationDate: '01/10/2024', lastVisit: '2025-07-30' },
    { id: '994759', name: 'Gabriel Botelho', cpf: '541.917.038-89', email: 'gabrielbotelho03092007@gmail.com', phone: '(19) 98419-1229', birthDate: '03/09/2007', registrationDate: '01/10/2024', lastVisit: '2024-10-16' },
    { id: '994935', name: 'Lucas Agentilho', email: 'lucaslgb@hotmail.com', phone: '(19) 98225-1047', birthDate: '24/06/1989', registrationDate: '01/10/2024', lastVisit: '2025-06-23' },
    { id: '994953', name: 'Cauã Brandon Ferreira', email: 'Cauaferreira.b@icloud.com', phone: '(19) 99855-5298', birthDate: '20/04/2008', registrationDate: '01/10/2024', lastVisit: '2025-04-17' },
    { id: '996178', name: 'Antonio', email: 'antonio@tascin.com', phone: '(11) 98565-1087', birthDate: '24/01/1988', registrationDate: '02/10/2024', lastVisit: '2024-10-02' },
    { id: '996447', name: 'Rafael Serrano', cpf: '387.012.618-35', email: 'rfaserrano@gmail.com', phone: '(19) 98300-0923', birthDate: '02/08/1989', registrationDate: '02/10/2024', lastVisit: '2025-04-23' },
    { id: '996485', name: 'Giovani Chiachia', email: 'giovanichiachia@gmail.com', phone: '(19) 99947-0480', birthDate: '05/04/1981', registrationDate: '02/10/2024', lastVisit: '2025-08-07' },
    { id: '996532', name: 'André Procópio Sales', cpf: '368.519.888-28', email: 'sales.p.andre@gmail.com', phone: '(19) 99203-1362', birthDate: '08/07/1991', registrationDate: '02/10/2024', lastVisit: null },
    { id: '996543', name: 'Edmundo Manzini de Souza Junior', cpf: '112.528.418-84', email: 'edmundo_manzini.souza_jr@daimlertruck.com', phone: '(19) 99206-9477', birthDate: '04/01/1968', registrationDate: '02/10/2024', lastVisit: '2024-11-28' },
    { id: '996627', name: 'Luis Guilherme', cpf: '394.039.838-17', email: 'luisguilhermeorg@gmail.com', phone: '(19) 99133-6791', birthDate: '29/09/1998', registrationDate: '02/10/2024', lastVisit: '2025-08-07' },
    { id: '996694', name: 'Yasser Neder', cpf: '020.943.516-02', email: 'nederyasser@gmail.com', phone: '(19) 98445-8439', birthDate: '09/04/2006', registrationDate: '02/10/2024', lastVisit: '2024-11-28' },
    { id: '996843', name: 'Luis Gustavo Silva', email: 'lguss.lg@gmail.com', phone: '(19) 99787-1663', birthDate: '15/01/2001', registrationDate: '02/10/2024', lastVisit: '2025-08-02' },
    { id: '996899', name: 'Fabio Tarquini', email: 'fabiotarquini@indubras.com.br', phone: '(11) 98193-2358', birthDate: '21/10/2000', registrationDate: '02/10/2024', lastVisit: '2025-08-07' },
    { id: '996935', name: 'Thiago Ajuz', cpf: '010.076.669-27', email: 'thiagooajuz@gmail.com', phone: '(11) 94729-5023', birthDate: '21/10/1980', registrationDate: '02/10/2024', lastVisit: '2025-08-08' },
    { id: '997128', name: 'Eduardo Monaco', cpf: '116.793.548-92', email: 'dumonaco@gmail.com', phone: '(11) 97996-3131', birthDate: '31/08/1963', registrationDate: '02/10/2024', lastVisit: '2025-07-26' },
    { id: '997143', name: 'Gabriel Darruspe', email: 'gabrieldarruspe@gmail.com', phone: '(11) 96437-2194', birthDate: '04/10/1991', registrationDate: '02/10/2024', lastVisit: '2024-11-28' },
    { id: '997195', name: 'O Cartel - Esporádico', email: 'admcartel42@gmail.com', phone: '(55) 19971-5577', birthDate: '02/10/2000', registrationDate: '02/10/2024', lastVisit: '2025-08-07' },
    { id: '998099', name: 'Guillermo Vollpilloret', email: 'guigolloret1@gmail.com', phone: '(11) 91115-9240', birthDate: '13/02/2012', registrationDate: '02/10/2024', lastVisit: '2025-06-03' },
    { id: '998206', name: 'Renan Jacoto', cpf: '371.842.548-30', email: 'rj@grupoix.com.br', phone: '(19) 97404-6272', birthDate: '19/11/1986', registrationDate: '02/10/2024', lastVisit: '2025-07-29' },
    { id: '999522', name: 'Emerck Oliveira', cpf: '487.820.378-17', email: 'emerck.oliveira18@gmail.com', phone: '(19) 98724-4796', birthDate: '01/03/2000', registrationDate: '03/10/2024', lastVisit: '2024-11-05' },
    { id: '999545', name: 'Rafael Assis', cpf: '331.349.948-10', email: 'rfassis@icloud.com', phone: '(11) 97500-0353', birthDate: '03/10/2000', registrationDate: '03/10/2024', lastVisit: '2025-05-08' },
    { id: '999590', name: 'Romario Regorao Leandro', cpf: '378.001.078-09', email: 'romario_negreti@hotmail.com', phone: '(19) 99149-6875', birthDate: '03/10/2000', registrationDate: '03/10/2024', lastVisit: '2025-08-08' },
    { id: '999598', name: 'João Batista Chaves Barbosa', cpf: '392.824.220-20', email: 'joao.bcbarbosa@gmail.com', phone: '(19) 99720-5565', birthDate: '21/10/2000', registrationDate: '03/10/2024', lastVisit: null },
    { id: '999631', name: 'Danilo Galvão', cpf: '295.141.278-97', email: 'danilogalvao@me.com', phone: '(19) 99800-7422', birthDate: '12/02/2000', registrationDate: '03/10/2024', lastVisit: '2025-08-08' },
    { id: '999725', name: 'Estevao Polozi', cpf: 'N/A', email: 'estevao.polozi@hotmail.com', phone: '(19) 99372-6554', birthDate: '03/06/1987', registrationDate: '03/10/2024', lastVisit: '2024-03-10' },
    { id: '999809', name: 'Othon Pereira', cpf: '421.152.868-80', email: 'Othon.pereira@hotmail.com', phone: '(19) 98450-7000', birthDate: '11/05/1992', registrationDate: '03/10/2024', lastVisit: '2025-04-12' },
    { id: '1000070', name: 'Heitor Torres Neves', cpf: '412.715.478-05', email: 'heitortorrresneves@gmail.com', phone: '(19) 99866-2005', birthDate: '21/12/2000', registrationDate: '03/10/2024', lastVisit: '2025-03-29' },
    { id: '1000076', name: 'Jorge Eduardo Barom Planet', cpf: '220.126.068-06', email: 'jorgebarombplanet@hotmail.com', phone: '(19) 99798-0153', birthDate: '10/10/2000', registrationDate: '03/10/2024', lastVisit: '2025-05-05' },
    { id: '1000125', name: 'Leonidas Honorato', cpf: '252.840.748-31', email: 'leonidash@uol.com.br', phone: '(55) 19996-5723', birthDate: '21/02/2000', registrationDate: '03/10/2024', lastVisit: '2025-08-08' },
    { id: '1000487', name: 'Enrico Martins Carapiá', cpf: '388.109.868-22', email: 'enricomartinsss@gmail.com', phone: '(19) 99908-7956', birthDate: '26/02/2005', registrationDate: '03/10/2024', lastVisit: '2024-11-21' },
    { id: '1000527', name: 'Luigi Rozzatto', cpf: '344.610.798-30', email: 'lrozzatt@gmail.com', phone: '(12) 99179-9293', birthDate: '21/02/2000', registrationDate: '03/10/2024', lastVisit: '2025-08-05' },
    { id: '1000649', name: 'Tawan Goes', cpf: 'N/A', email: 'tgoesrequena@hotmail.com', phone: '(11) 98210-0341', birthDate: '12/12/2000', registrationDate: '03/10/2024', lastVisit: null },
    { id: '1000666', name: 'Victor Fabbi', cpf: '479.572.168-89', email: 'victorfabbi@gmail.com', phone: '(12) 9654-3475', birthDate: '12/12/2000', registrationDate: '03/10/2024', lastVisit: '2025-08-06' },
    { id: '1001263', name: 'Arthur Neri Veltmeyer', cpf: '514.525.688-47', email: 'arthurveltmeyer1@gmail.com', phone: '(19) 99953-5878', birthDate: '24/05/2005', registrationDate: '03/10/2024', lastVisit: '2025-05-06' },
    { id: '1002904', name: 'Rodrigo Longo', cpf: '345.197.018-05', email: 'rodrigollongo@gmail.com', phone: '(11) 99507-3210', birthDate: '05/10/1987', registrationDate: '04/10/2024', lastVisit: null },
    { id: '1003394', name: 'Orlando Delgado', cpf: '064.111.248-33', email: 'tborlandojr@gmail.com', phone: '(19) 99568-2525', birthDate: '07/10/1965', registrationDate: '04/10/2024', lastVisit: '2025-04-22' },
    { id: '1003480', name: 'Pedro Lucas da Silva', cpf: '445.161.468-60', email: 'pedrobdb0813@gmail.com', phone: '(19) 98195-3588', birthDate: '04/03/2000', registrationDate: '04/10/2024', lastVisit: '2025-08-08' },
    { id: '1004822', name: 'Luís Vinícius Silva', cpf: '497.943.498-36', email: 'viniponte2006@gmail.com', phone: '(19) 99667-1665', birthDate: '01/11/2006', registrationDate: '04/10/2024', lastVisit: '2025-08-02', address: { street: 'Alameda Niagara', neighborhood: 'Pinheirinho', city: 'Vinhedo', state: 'SP', number: '247' } },
    { id: '1004859', name: 'Mario Fetter', cpf: '443.821.558-78', email: 'mario.fa2007@gmail.com', phone: '(19) 98353-0541', birthDate: '30/03/2007', registrationDate: '04/10/2024', lastVisit: '2025-08-06', address: { street: 'Rua África do Sul', neighborhood: 'Terras de Santa Teresa', city: 'Itupeva', state: 'SP', number: '' } },
    { id: '1014465', name: 'Mauro Costenaro', cpf: '275.070.668-86', email: 'mauro.costenaro@yahoo.com.br', phone: '(19) 99988-0030', birthDate: '07/10/1975', registrationDate: '08/10/2024', lastVisit: '2025-03-11' },
    { id: '1014856', name: 'Jorge Paulinho', cpf: '213.403.978-70', email: 'Jorgedanpaulino@hotmail.com', phone: '(19) 98138-7065', birthDate: '12/04/1979', registrationDate: '08/10/2024', lastVisit: '2024-10-11' },
    { id: '1015295', name: 'Marcelo Nazaré Ferraz de Mello Júnior', cpf: '419.576.208-11', email: 'mferraz1993@gmail.com', phone: '(19) 99191-9962', birthDate: '19/03/1993', registrationDate: '08/10/2024', lastVisit: '2025-08-06' },
    { id: '1015318', name: 'Daniel Zorba', cpf: '498.655.818-84', email: 'Daniel.scln07@gmail.com', phone: '(19) 99990-0950', birthDate: '09/12/2007', registrationDate: '08/10/2024', lastVisit: '2024-11-06' },
    { id: '1016359', name: 'Luiz Ferreira', cpf: 'N/A', email: 'Ferreiraluiz17@gmail.com', phone: '(11) 93070-1990', birthDate: '17/08/1990', registrationDate: '08/10/2024', lastVisit: '2024-11-27' },
    { id: '1017787', name: 'Gabriel Rodrigo Vendemiatto', cpf: 'N/A', email: 'gabrielrodrigo.ancora@gmail.com', phone: '(19) 99537-1315', birthDate: '20/06/1984', registrationDate: '09/10/2024', lastVisit: '2024-10-09' },
    { id: '1018868', name: 'Daniel Neubauer', cpf: 'N/A', email: 'bauer.adv@terra.com.br', phone: '(11) 994-5282', birthDate: '12/02/1982', registrationDate: '09/10/2024', lastVisit: '2025-08-06' },
    { id: '1021011', name: 'Pe Norberto', cpf: 'N/A', email: 'penorberto@gmail.com', phone: '(19) 98400-8934', birthDate: '12/10/1980', registrationDate: '10/10/2024', lastVisit: '2025-07-16' },
    { id: '1023158', name: 'Thiago Rezende Boen', cpf: 'N/A', email: 'Thiagoboen@gmail.com', phone: '(19) 99737-3594', birthDate: '20/10/2000', registrationDate: '10/10/2024', lastVisit: '2025-04-10' },
    { id: '1025022', name: 'Marcos Vinicius', cpf: 'N/A', email: 'marcossantos6561@gmail.com', phone: '(19) 99797-4067', birthDate: '26/02/2006', registrationDate: '10/10/2024', lastVisit: '2025-02-25' },
    { id: '1025105', name: 'Wellington Sabino', cpf: '357.748.678-38', email: 'wrsabino88@gmail.com', phone: '(19) 99887-7808', birthDate: '21/06/1988', registrationDate: '11/10/2024', lastVisit: '2025-08-08', address: { street: 'Rua José Cain', neighborhood: 'Capela', city: 'Vinhedo', state: 'SP', number: '600' } },
    { id: '1026221', name: 'Danilo Ferraz', cpf: 'N/A', email: 'daniloferraz@gmail.com', phone: '(11) 99941-1891', birthDate: '12/12/2000', registrationDate: '11/10/2024', lastVisit: '2025-07-17' },
    { id: '1026466', name: 'Vinicius Soutter', cpf: 'N/A', email: 'viniciussoutter@gmail.com', phone: '(16) 99738-2188', birthDate: '02/01/2004', registrationDate: '11/10/2024', lastVisit: '2025-04-12' },
    { id: '1034372', name: 'Lucas Isaza', cpf: 'N/A', email: 'lcsisoso2010@gmail.com', phone: '(19) 98209-2568', birthDate: '12/08/2010', registrationDate: '15/10/2024', lastVisit: '2025-08-08' },
    { id: '1034633', name: 'Marcelo Falcao', cpf: 'N/A', email: 'ma.cheq@icloud.com', phone: '(11) 94764-4804', birthDate: '02/12/2004', registrationDate: '15/10/2024', lastVisit: '2024-10-22' },
    { id: '1035443', name: 'Arshan', cpf: 'N/A', email: 'm.arshanuddin@gmail.com', phone: '(11) 93372-7570', birthDate: '24/06/2007', registrationDate: '15/10/2024', lastVisit: '2025-05-21' },
    { id: '1035468', name: 'Gabriel Gasparini', cpf: 'N/A', email: 'Thiaragasparini19@gmail.com', phone: '(19) 99964-7733', birthDate: '19/01/1981', registrationDate: '15/10/2024', lastVisit: '2025-06-13' },
    { id: '1036160', name: 'Sidney Aguilar Filho', cpf: 'N/A', email: 'sidneyaguilarfilho@gmail.com', phone: '(19) 99192-7403', birthDate: '12/04/1969', registrationDate: '15/10/2024', lastVisit: '2025-08-06' },
    { id: '1037714', name: 'Jose Bedani', cpf: 'N/A', email: 'legitzzzx@gmail.com', phone: '(55) 1999766-1697', birthDate: '26/06/2008', registrationDate: '16/10/2024', lastVisit: '2024-10-16' },
    { id: '1040562', name: 'Juan Isaza', cpf: 'N/A', email: 'Jusnisaza80@hotmail.es', phone: '(19) 987-8028', birthDate: '28/10/1980', registrationDate: '16/10/2024', lastVisit: '2025-07-02' },
    { id: '1040668', name: 'Conrado almeida Pinto', cpf: 'N/A', email: 'Conrado@terrazzanealmeida.com', phone: '(11) 97414-3131', birthDate: '31/10/1984', registrationDate: '16/10/2024', lastVisit: null },
    { id: '1044879', name: 'David Henrique Pescarini Gallo', cpf: 'N/A', email: 'davidhpgallo@gmail.com', phone: '(19) 98121-9931', birthDate: '30/01/1978', registrationDate: '18/10/2024', lastVisit: '2025-03-28' },
    { id: '1049134', name: 'John Willian Aliore', cpf: '426.962.858-88', email: 'john.jwa123@gmail.com', phone: '(19) 99579-3431', birthDate: '09/07/1995', registrationDate: '19/10/2024', lastVisit: '2025-07-31' },
    { id: '1049145', name: 'Luiz Guilherme', cpf: 'N/A', email: 'luizribeiroassis14@gmail.com', phone: '(19) 97135-0984', birthDate: '02/02/2003', registrationDate: '19/10/2024', lastVisit: '2025-03-05' },
    { id: '1053909', name: 'Rafael Ricoldi', cpf: 'N/A', email: 'rafaelrs.engeletrica@gmail.com', phone: '(11) 98802-0821', birthDate: '30/06/1989', registrationDate: '22/10/2024', lastVisit: '2025-03-06' },
    { id: '1054492', name: 'Ricardo Barbosa', cpf: 'N/A', email: 'advogado@ricardobarbosa.adv.br', phone: '(19) 99606-6188', birthDate: '31/08/1973', registrationDate: '22/10/2024', lastVisit: '2025-08-07' },
    { id: '1054803', name: 'Gregory de Paula', cpf: 'N/A', email: 'pekcp@hotmail.com', phone: '(19) 99497-6876', birthDate: '02/04/1990', registrationDate: '22/10/2024', lastVisit: '2024-11-13' },
    { id: '1055351', name: 'Andre Pires', cpf: 'N/A', email: 'Andre.pires@averydennison.com', phone: '(19) 98155-8809', birthDate: '13/01/2012', registrationDate: '22/10/2024', lastVisit: '2024-11-28' },
    { id: '1055450', name: 'fernando mazzon', cpf: 'N/A', email: 'fernando.mazon@hotmail.com', phone: '(19) 99605-4790', birthDate: '06/02/1995', registrationDate: '22/10/2024', lastVisit: '2025-05-20' },
    { id: '1058968', name: 'Douglas Martinez', cpf: 'N/A', email: 'Douglastboe@gmail.com', phone: '(19) 98424-0411', birthDate: '04/11/1993', registrationDate: '24/10/2024', lastVisit: '2025-07-04' },
    { id: '1059156', name: 'Felipe Costenaro', email: 'costenarofelipe35@gmail.com', phone: '(19) 99300-8585', birthDate: '30/07/2007', registrationDate: '24/10/2024', lastVisit: '2024-11-15' },
    { id: '1062569', name: 'gabriel botelho', email: 'gbbotelho@colegiodevinhedo.com.br', phone: '(19) 98419-1229', birthDate: '03/09/2007', registrationDate: '25/10/2024', lastVisit: '2025-02-25' },
    { id: '1064073', name: 'Nando', email: 'nandopegaremail@gmail.com', phone: '(11) 94391-3129', birthDate: '18/08/2011', registrationDate: '25/10/2024', lastVisit: '2024-10-25' },
    { id: '1065909', name: 'Marcos Gonçalves', email: 'marcosh.goncalves@outlook.com', phone: '(19) 99929-8701', birthDate: '13/10/1985', registrationDate: '26/10/2024', lastVisit: '2025-03-20' },
    { id: '1066380', name: 'Rogério Padovani Bernardes Ferreira', email: 'rpadovanibf@gmail.com', phone: '(19) 99609-3063', birthDate: '30/11/1973', registrationDate: '26/10/2024', lastVisit: '2024-10-26' },
    { id: '1066393', name: 'Pedro Evanil Zanelatto e Silva', email: 'pedroevanil@gmail.com', phone: '(19) 98131-6327', birthDate: '07/02/1985', registrationDate: '26/10/2024', lastVisit: '2024-11-21' },
    { id: '1066979', name: 'Paulo Barbosa', email: 'paulo_cmb@icloud.com', phone: '(19) 99624-4041', birthDate: '12/10/1965', registrationDate: '26/10/2024', lastVisit: null },
    { id: '1069207', name: 'Matheus Loyla', email: 'matheusgloyola@hotmail.com', phone: '(19) 99345-2552', birthDate: '12/04/1995', registrationDate: '28/10/2024', lastVisit: '2025-02-21' },
    { id: '1069336', name: 'Marcos Vinicius dos Santos', email: 'marcosvsantos6561@gmail.com', phone: '(19) 99797-4067', birthDate: '26/02/2006', registrationDate: '28/10/2024', lastVisit: '2025-03-18' },
    { id: '1071440', name: 'LUCAS FERNANDO SENAS RIBEIRO', email: 'Lucassenasfilho@yahoo.com', phone: '(19) 99750-2705', birthDate: '27/05/2011', registrationDate: '29/10/2024', lastVisit: '2024-10-30' },
    { id: '1071639', name: 'Laércio Luiz da Silva', email: 'telctelecom.laercio@gmail.com', phone: '(19) 99733-3250', birthDate: '02/08/1964', registrationDate: '29/10/2024', lastVisit: '2025-07-17' },
    { id: '1072354', name: 'Felipe Dal Zotto', email: 'lipezotto@gmail.com', phone: '(19) 99899-9595', birthDate: '20/03/2008', registrationDate: '29/10/2024', lastVisit: '2025-03-20' },
    { id: '1072436', name: 'Jorge Eduardo Baron Planet', email: 'jorgebaronplanet@gmail.com', phone: '(19) 99798-0153', birthDate: '27/04/2008', registrationDate: '29/10/2024', lastVisit: '2025-03-20' },
    { id: '1075173', name: 'David Catelan', email: 'davidcatelan@icloud.com', phone: '(19) 99219-8410', birthDate: '04/02/1983', registrationDate: '30/10/2024', lastVisit: '2024-11-06' },
    { id: '1079551', name: 'Gustavo Cristofoli', email: 'Gucristofoli@hotmail.com', phone: '(19) 98195-6592', birthDate: '07/11/1979', registrationDate: '31/10/2024', lastVisit: '2025-03-22' },
    { id: '1082352', name: 'Sandra Esteves', email: 'sandra.f.esteves@gmail.com', phone: '(11) 95310-7611', birthDate: '15/03/1965', registrationDate: '01/11/2024', lastVisit: '2025-06-06' },
    { id: '1082561', name: 'Douglas Fernando Nabinger da Cunha', email: 'douglasnabingerdacunha@gmail.com', phone: '(19) 98316-6238', birthDate: '15/12/1994', registrationDate: '01/11/2024', lastVisit: '2025-04-01' },
    { id: '1082924', name: 'Gianpiero Moretto Bello', email: 'gianpieromb06@gmail.com', phone: '(11) 91703-4065', birthDate: '01/12/2006', registrationDate: '01/11/2024', lastVisit: '2025-08-06' },
    { id: '1085063', name: 'Joao Mattos', email: 'joaoreymattos@gmail.com', phone: '(19) 99761-6155', birthDate: '23/12/1996', registrationDate: '01/11/2024', lastVisit: '2024-11-02' },
    { id: '1091715', name: 'Romário Regorão dos Santos Leandro', email: 'romasnegreti@gmail.com', phone: '(19) 99149-6875', birthDate: '24/11/1989', registrationDate: '03/11/2024', lastVisit: '2025-07-24' },
    { id: '1091878', name: 'Leonardo Carreira', cpf: '055.112.219-61', email: 'leom3brasil@gmail.com', phone: '(19) 98341-0060', birthDate: '23/12/1986', registrationDate: '04/11/2024', lastVisit: '2025-06-10', address: { street: 'Rua Rio Paraíba', neighborhood: 'São Joaquim', city: 'Vinhedo', state: 'SP', number: '200' } },
    { id: '1093857', name: 'Lucas Castro Pereira', email: 'Lucas.cp@outlook.com', phone: '(19) 99992-0107', birthDate: '01/08/1998', registrationDate: '04/11/2024', lastVisit: '2024-11-05' },
    { id: '1096178', name: 'Reinadlo Gonzaga de Oliveira', email: 'Reinaldo_gonzaga@hotmail.com', phone: '(19) 99787-8549', birthDate: '12/02/1976', registrationDate: '05/11/2024', lastVisit: '2025-05-02' },
    { id: '1098369', name: 'Bruno Bonato', email: 'brunobonato@icloud.com', phone: '(11) 99520-6551', birthDate: '29/07/2005', registrationDate: '05/11/2024', lastVisit: '2025-03-21' },
    { id: '1100820', name: 'Felipe Girotto Parise', cpf: 'N/A', email: 'du.parise@gmail.com', phone: '(19) 97117-2918', birthDate: '05/04/2013', registrationDate: '06/11/2024', lastVisit: '2025-07-29'},
    { id: '1101289', name: 'Matheus Martins Cela Reyes', cpf: 'N/A', email: 'm4theusreyes@gmail.com', phone: '(19) 99738-0303', birthDate: '10/01/2003', registrationDate: '06/11/2024', lastVisit: '2025-07-01'},
    { id: '1102899', name: 'Rodrigo Petkevicius', cpf: 'N/A', email: 'Rodrigo.petkevicius@cargolift.com.br', phone: '(19) 99579-3883', birthDate: '30/11/1990', registrationDate: '07/11/2024', lastVisit: '2025-03-19'},
    { id: '1103295', name: 'Manuel Silva', cpf: 'N/A', email: 'm_manuelsilva@yahoo.com.br', phone: '(19) 99275-5332', birthDate: '21/04/1989', registrationDate: '07/11/2024', lastVisit: null},
    { id: '1104455', name: 'Deive thailson', cpf: '623.295.623-06', email: 'deivinunes480@gmail.com', phone: '(19) 98887-2581', birthDate: '16/02/1999', registrationDate: '07/11/2024', lastVisit: '2025-04-26'},
    { id: '1105156', name: 'Rodrigo Panazzo de Araujo', cpf: 'N/A', email: 'Rodrigo.petkevicius@cargolift.com.br', phone: '(19) 99579-3883', birthDate: '30/11/1990', registrationDate: '07/11/2024', lastVisit: '2025-03-19'},
    { id: '1119149', name: 'Acacio Ribeiro', cpf: 'N/A', email: 'acacio.ribeiro@all4labels.com', phone: '(19) 99823-8828', birthDate: '17/04/1983', registrationDate: '12/11/2024', lastVisit: '2025-07-23'},
    { id: '1119604', name: 'Lucas Lopes', cpf: 'N/A', email: 'lucaslopes.santafe@gmail.com', phone: '(19) 99626-9623', birthDate: '19/02/1988', registrationDate: '12/11/2024', lastVisit: '2025-03-19'},
    { id: '1119942', name: 'Pedro Henrique Nascimento', cpf: 'N/A', email: 'phn.pessoal@gmail.om', phone: '(19) 99767-1289', birthDate: '12/01/1989', registrationDate: '12/11/2024', lastVisit: '2024-11-12'},
    { id: '1120613', name: 'Marcelo pereira', cpf: 'N/A', email: 'marcelo@bioagualaboratorio.com.br', phone: '(19) 98225-9559', birthDate: '01/01/1989', registrationDate: '12/11/2024', lastVisit: '2025-07-30'},
    { id: '1134313', name: 'Michael Carnelós', cpf: 'N/A', email: 'michaelfcn13@gmail.com', phone: '(19) 99696-5699', birthDate: '13/01/1990', registrationDate: '16/11/2024', lastVisit: null},
    { id: '1134461', name: 'Thiago Rosa', cpf: '308.783.138-77', email: 'thiagorosa.mkt@gmail.com', phone: '(19) 98989-3193', birthDate: '24/10/1984', registrationDate: '16/11/2024', lastVisit: '2025-08-06', address: { street: 'Rua Augusto César Monteiro', neighborhood: 'Bosque', city: 'Vinhedo', state: 'SP', number: '65' }},
    { id: '1135954', name: 'rodrigo garcia', cpf: 'N/A', email: 'garcia.rodrigobg@gmail.com', phone: '(19) 99366-7220', birthDate: '17/09/1979', registrationDate: '16/11/2024', lastVisit: '2025-08-06'},
    { id: '1138964', name: 'lucas altieri', cpf: 'N/A', email: 'altieri0519@gmail.com', phone: '', birthDate: 'N/A', registrationDate: '18/11/2024', lastVisit: null},
    { id: '1165228', name: 'Caio Azzolin', cpf: '497.062.998-66', email: 'caioazzolin57@gmail.com', phone: '(19) 99630-4099', birthDate: '05/11/2004', registrationDate: '27/11/2024', lastVisit: '2025-07-23'},
    { id: '1168878', name: 'Bruno Turola', cpf: 'N/A', email: 'Bruno.maccariello@edu.colegiobeneditino.com.br', phone: '(19) 99606-8320', birthDate: '10/08/2000', registrationDate: '28/11/2024', lastVisit: null},
    { id: '1171799', name: 'Thiago Stravini', cpf: '392.469.588-10', email: 'thiagomiyamoto11@gmail.com', phone: '(19) 99658-2053', birthDate: '03/06/1991', registrationDate: '29/11/2024', lastVisit: '2024-11-30', address: { street: 'Estrada Pau-a-Pique', neighborhood: 'Santo Antônio', city: 'Louveira', state: 'SP', number: '1244' }},
    { id: '1171908', name: 'Glauco Pinheiro da Silva', cpf: 'N/A', email: 'glaucopinheirodasilva@gmail.com', phone: '(19) 99574-5936', birthDate: '18/06/1997', registrationDate: '29/11/2024', lastVisit: '2025-07-02'},
    { id: '1173686', name: 'Alan Mizobuti', cpf: 'N/A', email: 'a.mizobuti@gmail.com', phone: '(11) 98522-7949', birthDate: '13/11/1979', registrationDate: '29/11/2024', lastVisit: null},
    { id: '1177534', name: 'Heitor Santos', cpf: '411.749.268-30', email: 'heitor_vinhedo@hotmail.com', phone: '(19) 99954-7245', birthDate: '29/06/1999', registrationDate: '30/11/2024', lastVisit: '2025-04-30'},
    { id: '1209985', name: 'Lucas Facchini', cpf: 'N/A', email: 'Lukafacchini@icloud.com', phone: '(19) 99806-3111', birthDate: '15/11/1989', registrationDate: '10/12/2024', lastVisit: null},
    { id: '1223873', name: 'vinicius pietro ribeiro dal zotto', cpf: 'N/A', email: 'vinipietrordz@gmail.com', phone: '(19) 99986-4611', birthDate: '23/04/2004', registrationDate: '13/12/2024', lastVisit: null},
    { id: '1231846', name: 'Felipe Maurus Costenaro', cpf: 'N/A', email: 'felipecostenaro50@gmail.com', phone: '(19) 99300-8585', birthDate: '30/07/2007', registrationDate: '16/12/2024', lastVisit: null},
    { id: '1233994', name: 'Gustavo Polak', cpf: 'N/A', email: 'gustavopolak@gmail.com', phone: '(11) 98338-7659', birthDate: '09/05/2012', registrationDate: '16/12/2024', lastVisit: null},
    { id: '1234002', name: 'Matheus polak', cpf: 'N/A', email: 'matheuspolak@gmail.com', phone: '(11) 98338-7659', birthDate: '08/04/2015', registrationDate: '16/12/2024', lastVisit: null},
    { id: '1234042', name: 'Leonardo Marchiori', email: 'leonardomarchiori@hotmail.com', phone: '(19) 98825-4100', birthDate: '15/04/1992', registrationDate: '16/12/2024', lastVisit: '2025-05-26'},
    { id: '1234265', name: 'Tadeu Ruiz', email: 'tadeuruiz81@gmail.com', phone: '(11) 96440-2701', birthDate: '24/04/1981', registrationDate: '16/12/2024', lastVisit: 'N/A' },
    { id: '1237165', name: 'Caio César', cpf: '424.130.748-56', email: 'Caiocesar@hotmail.com', phone: '(19) 99271-0884', birthDate: '17/04/1996', registrationDate: '17/12/2024', lastVisit: '2025-04-11'},
    { id: '1237257', name: 'Guilherme Volpi', email: 'Guilhermevolpi@gmail.com', phone: '(12) 3-456', birthDate: '17/06/2006', registrationDate: '17/12/2024', lastVisit: '2025-07-17'},
    { id: '1237882', name: 'Andrea Floriano', email: 'Andreafloriano@gmail.com', phone: '(19) 98769-1019', birthDate: '17/04/1985', registrationDate: '17/12/2024', lastVisit: null},
    { id: '1240257', name: 'Juliano Gasparine', email: 'Julianogasparine@gmail.com', phone: '(19) 99991-3377', birthDate: '18/02/1982', registrationDate: '18/12/2024', lastVisit: '2025-05-09'},
    { id: '1243147', name: 'Luis Fernando Poca', email: 'Luisfernandopoca@gmail.com', phone: '(19) 99130-5335', birthDate: '19/08/1983', registrationDate: '19/12/2024', lastVisit: '2025-06-07'},
    { id: '1249112', name: 'Caua Ferreira', email: 'Cauaferreira@gmail.com', phone: '(19) 99855-5298', birthDate: '20/03/1993', registrationDate: '20/12/2024', lastVisit: '2025-06-11'},
    { id: '1254734', name: 'Enzo Augusto De Morais Zampieri', cpf: '451.961.368-01', email: 'enzo.zampieri@alunos.g12.br', phone: '(11) 97237-2006', birthDate: '11/11/2000', registrationDate: '21/12/2024', lastVisit: '2025-06-13', address: { street: 'Rua Rio Juquiá', neighborhood: 'São Joaquim', city: 'Vinhedo', state: 'SP', number: '754' }},
    { id: '1257690', name: 'João Pedro Bruni', email: 'joaopedrobruni520@gmail.com', phone: '(19) 99449-9595', birthDate: '05/10/2004', registrationDate: '22/12/2024', lastVisit: null},
    { id: '1258395', name: 'João Carvalho', email: 'Joaocarvalho@gmail.com', phone: '(19) 98362-3100', birthDate: '23/02/1998', registrationDate: '23/12/2024', lastVisit: null},
    { id: '1259411', name: 'Leandro Augusto', email: 'Leandroaugusto@gmail.com', phone: '(19) 99927-2209', birthDate: '23/02/1986', registrationDate: '23/12/2024', lastVisit: null},
    { id: '1268395', name: 'FELIPE MESSIAS LIMA', cpf: '497.575.998-59', email: 'Felipemessias099@yahoo.com', phone: '(19) 99839-2792', birthDate: '26/12/1999', registrationDate: '26/12/2024', lastVisit: '2025-04-26', address: { street: 'Rua Eva Cypriano Abílio', neighborhood: 'Capela', city: 'Vinhedo', state: 'SP', number: '77' }},
    { id: '1271859', name: 'Michel Martins', email: 'michaelmartins@gmail.com', phone: '(19) 99693-7735', birthDate: '18/11/2007', registrationDate: '27/12/2024', lastVisit: null},
    { id: '1273034', name: 'Wellington Pimenta', email: 'pimenta@gmail.com', phone: '(19) 98810-5402', birthDate: '19/08/1972', registrationDate: '27/12/2024', lastVisit: null},
    { id: '1284585', name: 'Joao Vitor', email: 'jvbeani@gmail.com', phone: '(19) 99158-0886', birthDate: '08/02/2002', registrationDate: '02/01/2025', lastVisit: null},
    { id: '1303886', name: 'Gilberto boen', email: 'Gilberto.boen@gmail.com', phone: '(11) 99973-0839', birthDate: '11/03/1958', registrationDate: '09/01/2025', lastVisit: null},
    { id: '1309236', name: 'Gabriel Henrique', cpf: '505.217.508-65', email: 'Gabrielhenrique@gmail.com', phone: '(19) 98381-1323', birthDate: '16/07/1997', registrationDate: '10/01/2025', lastVisit: '2025-04-10'},
    { id: '1313106', name: 'Jose Gabriel Bedani', cpf: '443.500.428-30', email: 'josegabrielbedani@gmail.com', phone: '(19) 99766-1697', birthDate: '26/06/2008', registrationDate: '11/01/2025', lastVisit: '2025-02-26', address: { street: 'Rua Arnaldo Roque Brisque', neighborhood: 'Vista Alegre', city: 'Vinhedo', state: 'SP', number: '251' }},
    { id: '1314589', name: 'Filipe da Silva Sousa', email: 'Filipesilvasousa@gmail.com', phone: '(11) 93055-5218', birthDate: '08/03/1993', registrationDate: '13/01/2025', lastVisit: '2025-06-14'},
    { id: '1315009', name: 'Renata Breda', email: 'renatabreda@gmail.com', phone: '(11) 98140-8000', birthDate: '07/10/1986', registrationDate: '13/01/2025', lastVisit: '2025-03-05'},
    { id: '1315081', name: 'Alexandre Storani', email: 'alexandrestorani@gmail.com', phone: '(19) 97404-8887', birthDate: '06/09/1982', registrationDate: '13/01/2025', lastVisit: '2025-08-07'},
    { id: '1318609', name: 'Thiago Zamboni', email: 'Thiagozamboni@gmail.com', phone: '(11) 98383-3619', birthDate: '14/04/2014', registrationDate: '14/01/2025', lastVisit: '2025-03-26'},
    { id: '1318614', name: 'Thiago Caetano', email: 'Thiagocaetano@gmail.com', phone: '(14) 98164-3348', birthDate: '14/05/1988', registrationDate: '14/01/2025', lastVisit: '2025-03-08'},
    { id: '1321874', name: 'Guilherme Branco Fontanesi', email: 'guilherme.fontanesi@alunos.g12.br', phone: '', birthDate: '', registrationDate: '14/01/2025', lastVisit: null},
    { id: '1327627', name: 'Fabio Pevide', email: 'Fabiopevide@gmail.com', phone: '(11) 98274-4694', birthDate: '16/07/1979', registrationDate: '16/01/2025', lastVisit: null},
    { id: '1330721', name: 'Edgar Ribeiro', email: 'Edgarribeiro@gmail.com', phone: '(11) 91526-8897', birthDate: '17/04/2010', registrationDate: '17/01/2025', lastVisit: null },
    { id: '1342337', name: 'Rodrigo Casamayor', email: 'rodrigocasa@gmail.com', phone: '(19) 98155-9882', birthDate: '02/09/2011', registrationDate: '20/01/2025', lastVisit: null },
    { id: '1342809', name: 'Matheus granado', cpf: '386.461.878-96', email: 'matheus.granado@uol.com.br', phone: '(11) 94863-3794', birthDate: '04/01/1991', registrationDate: '21/01/2025', lastVisit: '2025-05-08' },
    { id: '1343213', name: 'Ludymila Miranda', email: 'ludymilamiranda@hotmail.com', phone: '(62) 98148-3660', birthDate: '06/09/1989', registrationDate: '21/01/2025', lastVisit: '2025-07-25' },
    { id: '1343386', name: 'Felipe Sartori', cpf: '390.946.028-30', email: 'felipesartori.ti@gmail.com', phone: '(19) 98179-0250', birthDate: '08/09/1992', registrationDate: '21/01/2025', lastVisit: '2025-07-08' },
    { id: '1346300', name: 'Wellington Wanderley Pimenta', cpf: '137.805.508-06', email: 'wander_pim@hotmail.com', phone: '(19) 98810-5402', birthDate: '19/08/1972', registrationDate: '22/01/2025', lastVisit: null },
    { id: '1349619', name: 'Bruno Albuquerque Talieri', email: 'brunooalbuquerque16@hotmail.com', phone: '(11) 95806-2147', birthDate: '08/01/1999', registrationDate: '23/01/2025', lastVisit: null },
    { id: '1353277', name: 'Matheus Oliveira Abreu', email: 'matheusoliveiraabreu3@gmail.com', phone: '', birthDate: '', registrationDate: '24/01/2025', lastVisit: null },
    { id: '1361101', name: 'Felipe Chaves', email: 'luizsilva.lfcds@gmail.com', phone: '(19) 98921-3677', birthDate: '04/05/1995', registrationDate: '27/01/2025', lastVisit: null },
    { id: '1363495', name: 'gabriel moia', email: 'gabrielalvesmoia08@gmail.com', phone: '(11) 93366-9454', birthDate: '09/05/2008', registrationDate: '27/01/2025', lastVisit: null },
    { id: '1367723', name: 'João Gonçalves', email: 'Joaogoncalves@gmail.com', phone: '(19) 99213-0183', birthDate: '29/05/1985', registrationDate: '29/01/2025', lastVisit: null },
    { id: '1368160', name: 'Andre marassato', email: 'Andremarassato@gmail.com', phone: '(19) 99331-7735', birthDate: '29/07/2000', registrationDate: '29/01/2025', lastVisit: '2025-12-04' },
    { id: '1369450', name: 'Marlu Costa', cpf: '349.666.408-81', email: 'Marlucosta@gmail.com', phone: '(19) 99863-8330', birthDate: '28/02/1983', registrationDate: '29/01/2025', lastVisit: '2025-07-08' },
    { id: '1374217', name: 'Mateus Sanino', email: 'mateussannino@gmail.com', phone: '(19) 98204-0465', birthDate: '30/04/2001', registrationDate: '30/01/2025', lastVisit: '2025-03-13' },
    { id: '1391553', name: 'Alaelson de Freitas Oliveira', cpf: '084.844.784-08', email: 'alaelson.freitas@gmail.com', phone: '(19) 98914-6465', birthDate: '15/05/1987', registrationDate: '04/02/2025', lastVisit: '2025-01-04', address: { street: 'Rua Angela Fagnani Guaiume', neighborhood: 'Capela', city: 'Vinhedo', state: 'SP', number: '318' } },
    { id: '1391774', name: 'João Victor Sulino', email: 'Joaovictorsulino@gmail.com', phone: '(15) 99858-5661', birthDate: '04/03/1995', registrationDate: '04/02/2025', lastVisit: '2025-06-27' },
    { id: '1392281', name: 'Henrique Sotello de Oliveira s/', email: 'henrique.sotello4@gmail.com', phone: '(11) 97137-5818', birthDate: '04/04/1994', registrationDate: '04/02/2025', lastVisit: '2025-08-08' },
    { id: '1395821', name: 'Pedro Saes', email: 'Pesalles1959@gmail.com', phone: '(11) 97172-1110', birthDate: '21/12/1959', registrationDate: '05/02/2025', lastVisit: null },
    { id: '1400222', name: 'João Pedro Fonseca de Carvalho', email: 'jp.fonseca543@gmail.com', phone: '(19) 98362-3100', birthDate: '10/01/1998', registrationDate: '05/02/2025', lastVisit: null },
    { id: '1405653', name: 'Erikles Nascimento', email: 'erikles@gmail.com', phone: '(11) 95253-1440', birthDate: '02/09/1981', registrationDate: '07/02/2025', lastVisit: null },
    { id: '1410593', name: 'Alexandre Poletto', email: 'poletto33@gmail.com', phone: '(19) 97403-2448', birthDate: '08/05/1983', registrationDate: '07/02/2025', lastVisit: null },
    { id: '1418257', name: 'Gabriel Sponchiato', email: 'gabrielsponchiato@usp.br', phone: '(19) 99319-6500', birthDate: '03/03/1999', registrationDate: '10/02/2025', lastVisit: null },
    { id: '1430858', name: 'Enzo henrique', email: 'suzanasilvasantos928@gmail.com', phone: '(19) 99643-6864', birthDate: '14/05/2012', registrationDate: '13/02/2025', lastVisit: null, address: { street: 'Rua São Felipe', neighborhood: 'Santa claudina', city: 'Vinhedo', state: 'SP', number: '153' } },
    { id: '1431856', name: 'Leonardo Lula', email: 'Leonardolula@gmail.com', phone: '(19) 98825-4100', birthDate: '13/08/1995', registrationDate: '13/02/2025', lastVisit: null },
    { id: '1435675', name: 'Bruno Dido', email: 'Cartel@gmail.com', phone: '(11) 98338-2442', birthDate: '01/02/2019', registrationDate: '14/02/2025', lastVisit: null},
    { id: '1437724', name: 'Guilherme Henrique Gomes da Cruz', email: 'guilhermecruzhg35@gmail.com', phone: '(19) 98202-0495', birthDate: '15/03/1995', registrationDate: '15/02/2025', lastVisit: null},
    { id: '1444884', name: 'Helder Francisco Suffi Silva', email: 'helder_suffi@hotmail.com', phone: '(19) 99480-6799', birthDate: '15/12/1993', registrationDate: '17/02/2025', lastVisit: null},
    { id: '1445240', name: 'Vitor Dido', email: 'Vitordido@gmail.com', phone: '(11) 98338-2442', birthDate: '18/03/2007', registrationDate: '18/02/2025', lastVisit: '2025-06-16'},
    { id: '1445926', name: 'Libânio Iturrieta de Souza', email: 'ulibaniosouza@gmail.com', phone: '(16) 99224-3956', birthDate: '17/12/1993', registrationDate: '18/02/2025', lastVisit: null},
    { id: '1446875', name: 'Vitor Fernandes', email: 'vitorfer@gmail.com', phone: '(47) 9202-4233', birthDate: '02/02/2000', registrationDate: '18/02/2025', lastVisit: '2025-05-05'},
    { id: '1450556', name: 'gabriel sanino', email: 'gabrieldsanino@gmail.com', phone: '(19) 98837-3051', birthDate: '14/07/2005', registrationDate: '19/02/2025', lastVisit: '2025-05-14'},
    { id: '1455161', name: 'Andreas Tosches', email: 'andreastosches7@gmail.com', phone: '(19) 99984-3114', birthDate: '26/03/1999', registrationDate: '20/02/2025', lastVisit: '2025-03-28'},
    { id: '1456405', name: 'Clerison', cpf: '013.294.826-54', email: 'clerison_garcia@yahoo.com.br', phone: '(19) 98358-2830', birthDate: '06/11/1980', registrationDate: '21/02/2025', lastVisit: '2025-02-21'},
    { id: '1459307', name: 'Fernando Cunha', email: 'fernando.cunha@msn.com', phone: '(11) 99215-7171', birthDate: '12/08/1972', registrationDate: '21/02/2025', lastVisit: '2025-05-17'},
    { id: '1459859', name: 'Pedro Guilherme Santos Almeida', cpf: '473.790.838-05', email: 'p9.santos2021@gmail.com', phone: '(19) 99950-7936', birthDate: '16/04/2007', registrationDate: '21/02/2025', lastVisit: '2025-08-05'},
    { id: '1462972', name: 'Eduardo Augusto Costa', email: 'dado_ribeiro@hotmail.com', phone: '(11) 98751-0318', birthDate: '01/11/1975', registrationDate: '22/02/2025', lastVisit: '2025-06-28'},
    { id: '1464059', name: 'Arthur Pierino dos Santos', cpf: '430.319.768-86', email: 'arthurpierino@hotmail.com', phone: '(19) 98965-0144', birthDate: '04/07/2000', registrationDate: '22/02/2025', lastVisit: '2025-03-20'},
    { id: '1464910', name: 'Raphael Oliveira', email: 'raphael.adidas09@hotmail.com', phone: '(11) 99532-2407', birthDate: '16/05/1992', registrationDate: '22/02/2025', lastVisit: null},
    { id: '1465773', name: 'Guilherme lira', email: 'Guilhermelira7727@gmail.com', phone: '(19) 99767-5271', birthDate: '27/07/1999', registrationDate: '24/02/2025', lastVisit: null},
    { id: '1470052', name: 'Marcelo munhoz', cpf: '322.918.728-85', email: 'Marcelo_munhoz@hotmail.com', phone: '(11) 95500-1132', birthDate: '13/12/1983', registrationDate: '24/02/2025', lastVisit: '2025-08-07', address: { street: 'Alameda das Graúnas', neighborhood: 'Bosque', city: 'Vinhedo', state: 'SP', number: '36' }},
    { id: '1470053', name: 'Rodolfo Gonçalves Pieri', email: 'rodolfopieri@yahoo.com.br', phone: '19991903307', birthDate: '11/09/1986', registrationDate: '24/02/2025', lastVisit: '2025-07-29'},
    { id: '1470166', name: 'Guilherme Rocha Beraldo', email: 'Grberaldo1@gmail.com', phone: '(19) 99127-1709', birthDate: '15/04/1999', registrationDate: '24/02/2025', lastVisit: '2025-05-23'},
    { id: '1474618', name: 'Mônica Camerini', email: 'monicacamerini@yahoo.com', phone: '(19) 99999-1856', birthDate: '04/07/1981', registrationDate: '26/02/2025', lastVisit: '2025-07-05'},
    { id: '1474747', name: 'Frederico Antônio', email: 'bicchierifred@gmail.com', phone: '(51) 99908-2005', birthDate: '21/06/2006', registrationDate: '26/02/2025', lastVisit: null},
    { id: '1475892', name: 'Fabio Faria Lima', email: 'fabiosfarialima@hotmail.com', phone: '(11) 98107-2565', birthDate: '07/03/1979', registrationDate: '26/02/2025', lastVisit: '2025-03-05'},
    { id: '1478697', name: 'Fabio Gastaldi', email: 'eu@ofabao.com.br', phone: '(11) 99909-9610', birthDate: '01/09/1983', registrationDate: '27/02/2025', lastVisit: null},
    { id: '1481077', name: 'Fabrício Assis', email: 'Fabricio150dossantos@gmail.com', phone: '(19) 99415-6437', birthDate: '22/10/1997', registrationDate: '27/02/2025', lastVisit: null},
    { id: '1483098', name: 'Juliano Characomo', email: 'julianocharacomo@gmail.com', phone: '(19) 97407-3104', birthDate: '01/07/1986', registrationDate: '28/02/2025', lastVisit: '2025-08-07'},
    { id: '1484645', name: 'Renato Morishita', email: 'renatomorishita@gmail.com', phone: '(43) 9905-6716', birthDate: '29/10/1993', registrationDate: '28/02/2025', lastVisit: null},
    { id: '1489223', name: 'Thaiane Ota', cpf: 'N/A', email: 'thaianeota@gmail.com', phone: '(11) 96095-6915', birthDate: '07/07/1989', registrationDate: '01/03/2025', lastVisit: null },
    { id: '1496505', name: 'Marcos Andersen Moura', cpf: 'N/A', email: 'andersen.marcos@gmail.com', phone: '(55) 1197689-0243', birthDate: '03/11/1976', registrationDate: '04/03/2025', lastVisit: '2025-08-03' },
    { id: '1496510', name: 'Caio Moura', cpf: 'N/A', email: 'caiovasconcelosmoura@gmail.com', phone: '(11) 98850-5918', birthDate: '13/11/2009', registrationDate: '04/03/2025', lastVisit: '2025-08-03' },
    { id: '1496846', name: 'José Cícero de Almeida', cpf: 'N/A', email: 'Cicerojosecicerodealmeidadossantos@gmail.com', phone: '(19) 98140-0106', birthDate: '20/09/2007', registrationDate: '05/03/2025', lastVisit: null },
    { id: '1497361', name: 'Beatriz Santos', cpf: 'N/A', email: 'beanails09@gmail.com', phone: '(19) 98315-3278', birthDate: '09/02/1997', registrationDate: '05/03/2025', lastVisit: null },
    { id: '1498264', name: 'Carlos Alberto Matiazo', cpf: '079.584.528-61', email: 'cmatiazo@gmail.com', phone: '(19) 99630-2503', birthDate: '25/03/1962', registrationDate: '05/03/2025', lastVisit: '2025-02-05' },
    { id: '1498379', name: 'Dirceu Sposito', cpf: 'N/A', email: 'dirceu@hoyt.com.br', phone: '(19) 99830-8043', birthDate: '11/06/1957', registrationDate: '05/03/2025', lastVisit: '2025-06-16' },
    { id: '1500023', name: 'Carlos Antonio', cpf: 'N/A', email: 'elisabilio@hotmail.com', phone: '(11) 99733-6404', birthDate: '09/09/2010', registrationDate: '05/03/2025', lastVisit: null },
    { id: '1508606', name: 'Reginaldo Manzato', cpf: 'N/A', email: 'reginaldoapmanzato@gmail.com', phone: '', birthDate: 'N/A', registrationDate: '07/03/2025', lastVisit: null },
    { id: '1510270', name: 'Ricardo Ramos Pais Junior', cpf: '369.073.278-64', email: 'ricardopaisadm@gmail.com', phone: '(19) 98440-9275', birthDate: '15/08/1988', registrationDate: '07/03/2025', lastVisit: '2025-06-12' },
    { id: '1523216', name: 'Felippe Vianna', cpf: 'N/A', email: 'felippeviana@gmail.com', phone: '(19) 98131-4022', birthDate: '21/04/1993', registrationDate: '11/03/2025', lastVisit: '2025-04-04' },
    { id: '1523692', name: 'ANTÔNIO Alves Pires', cpf: 'N/A', email: 'Antonio.aptony@hotmail.com', phone: '(19) 98330-5899', birthDate: '05/05/1974', registrationDate: '11/03/2025', lastVisit: null },
    { id: '1524245', name: 'Joel Hessel', cpf: 'N/A', email: 'joelhessel87@gmail.com', phone: '(11) 94035-9840', birthDate: '10/04/1987', registrationDate: '12/03/2025', lastVisit: null },
    { id: '1528251', name: 'Ivaneti de Oliveira', cpf: 'N/A', email: 'Ivoneteo722@gmail.com', phone: '(19) 99199-0540', birthDate: '10/07/1980', registrationDate: '13/03/2025', lastVisit: '2025-07-15' },
    { id: '1529257', name: 'Eduardo Yamasita', cpf: 'N/A', email: 'du.yamasita@gmail.com', phone: '(19) 99642-6588', birthDate: '11/10/1999', registrationDate: '13/03/2025', lastVisit: '2025-05-28' },
    { id: '1534074', name: 'Edpo Jorge', cpf: '346.684.868-76', email: 'edpo.b.jorge@gmail.com', phone: '(11) 95656-5659', birthDate: '27/12/1989', registrationDate: '14/03/2025', lastVisit: '2025-07-19', address: { street: 'Rua Flávio Antonio Vedovello', neighborhood: 'São Luiz', city: 'Paulínia', state: 'SP', number: '205' } },
    { id: '1544729', name: 'Diogo Longo', cpf: 'N/A', email: 'diogollongo@gmail.com', phone: '(11) 97570-4476', birthDate: '29/01/1984', registrationDate: '17/03/2025', lastVisit: null },
    { id: '1549507', name: 'Claudio Leite Pinto', cpf: 'N/A', email: 'ercon311@uol.com.br', phone: '(19) 99103-1739', birthDate: '31/10/1949', registrationDate: '19/03/2025', lastVisit: '2025-07-11' },
    { id: '1550306', name: 'Wilson Cecere', cpf: 'N/A', email: 'cecerewilson@gmail.com', phone: '(11) 98212-0907', birthDate: '16/10/1956', registrationDate: '19/03/2025', lastVisit: '2025-07-15' },
    { id: '1552018', name: 'Sergio Jose viegas da Rocha', cpf: '149.098.628-62', email: 'sergioviegas10@gmail.com', phone: '(11) 94700-2016', birthDate: '01/09/1974', registrationDate: '19/03/2025', lastVisit: '2025-08-08' },
    { id: '1553778', name: 'Biju Juliato', cpf: 'N/A', email: 'bijujuliato@gmail.com', phone: '(19) 99586-2724', birthDate: '01/01/1962', registrationDate: '20/03/2025', lastVisit: '2025-08-06' },
    { id: '1554362', name: 'João Ricardo', cpf: 'N/A', email: 'JoaoRicardo@gmail.com', phone: '(11) 94025-6208', birthDate: '01/01/1976', registrationDate: '20/03/2025', lastVisit: '2025-07-30' },
    { id: '1567941', name: 'Roger Braga de Oliveira Alves', cpf: 'N/A', email: 'roger.ccap15@gmail.com', phone: '(21) 98191-8454', birthDate: '15/12/1996', registrationDate: '24/03/2025', lastVisit: null },
    { id: '1568321', name: 'Daniel', cpf: 'N/A', email: 'daniel9999@gmail.com', phone: '(19) 99990-0950', birthDate: '01/01/2008', registrationDate: '25/03/2025', lastVisit: '2025-04-02' },
    { id: '1571497', name: 'Thomas Haydee', cpf: 'N/A', email: 'thomashaydee@gmail.com', phone: '(19) 99991-6959', birthDate: '01/01/2001', registrationDate: '26/03/2025', lastVisit: '2025-05-17' },
    { id: '1573450', name: 'Luiz Henrique Bezerra', cpf: 'N/A', email: 'usbyte.br@hotmail.com', phone: '(11) 98712-0521', birthDate: '19/12/1982', registrationDate: '26/03/2025', lastVisit: 'N/A' },
    { id: '1576116', name: 'Isaias', email: 'isaiasgneves@gmail.com', phone: '(19) 98737-3836', birthDate: '16/09/1959', registrationDate: '27/03/2025', lastVisit: '2025-03-27' },
    { id: '1578109', name: 'leonardo Fugihara', email: 'leonardofugihara@gmail.com', phone: '(11) 98678-8240', birthDate: '08/11/2002', registrationDate: '27/03/2025', lastVisit: null },
    { id: '1582660', name: 'Weslley Almeida', email: 'almeidaweslley065@gmail.com', phone: '(19) 99575-8641', birthDate: '10/04/1999', registrationDate: '28/03/2025', lastVisit: null },
    { id: '1584210', name: 'Eriqui Yuta Koga', email: 'yutakoga376@gmail.com', phone: '(11) 95605-1551', birthDate: '28/02/2010', registrationDate: '29/03/2025', lastVisit: '2025-07-29' },
    { id: '1588115', name: 'FERNANDO DE LORENTE', email: 'fdelorente@gmail.com', phone: '(11) 98200-2849', birthDate: '01/08/1978', registrationDate: '31/03/2025', lastVisit: '2025-06-04' },
    { id: '1592973', name: 'Rafael Henrique Salvador Gonçalves', email: 'personaltrafael@gmail.com', phone: '(19) 99858-7730', birthDate: '10/04/1984', registrationDate: '01/04/2025', lastVisit: '2025-05-30' },
    { id: '1596982', name: 'Adrian Borsati', cpf: '430.721.988-02', email: 'ad.borsati@gmail.com', phone: '(11) 99722-4144', birthDate: '19/01/1993', registrationDate: '02/04/2025', lastVisit: '2025-08-08' },
    { id: '1597390', name: 'Davi da Silva Olimpio', email: 'dozlimpioz@gmail.com', phone: '(19) 99208-7857', birthDate: '01/05/2010', registrationDate: '02/04/2025', lastVisit: null },
    { id: '1602308', name: 'Joao Villela', cpf: '450.669.858-40', email: 'joao.villela2008@gmail.com', phone: '(19) 99346-3792', birthDate: '05/06/2008', registrationDate: '03/04/2025', lastVisit: '2025-08-07' },
    { id: '1605478', name: 'Daniel Victor', email: 'danielsantosaraujo99@gmail.com', phone: '(11) 96064-2605', birthDate: '11/04/1999', registrationDate: '03/04/2025', lastVisit: null },
    { id: '1608097', name: 'Murilo Silva', email: 'Murilo.ramon03@gmail.com', phone: '(19) 99408-6354', birthDate: '23/03/1994', registrationDate: '04/04/2025', lastVisit: '2025-05-04' },
    { id: '1608238', name: 'Fernando Fiorante', email: 'Fiorantefilho.trader@gmail.com', phone: '(19) 99760-7756', birthDate: '03/05/1999', registrationDate: '04/04/2025', lastVisit: '2025-07-10' },
    { id: '1611918', name: 'Clayton Faria', email: 'clayton.faria@gmail.com', phone: '(19) 97403-6947', birthDate: '01/01/1980', registrationDate: '05/04/2025', lastVisit: '2025-05-02' },
    { id: '1611996', name: 'Jose Jailson', email: 'bispoeusouja.79@gmail.com.br', phone: '(19) 99205-1471', birthDate: '15/09/1979', registrationDate: '05/04/2025', lastVisit: null },
    { id: '1625404', name: 'Pedro Queiroz Silveira', email: 'pedroqsilveira@uol.com.br', phone: '(11) 98400-9921', birthDate: '26/12/1974', registrationDate: '08/04/2025', lastVisit: null },
    { id: '1627184', name: 'Felippe Vianna', email: 'felippeviana@gmail.com', phone: '(19) 98131-4022', birthDate: '01/01/1989', registrationDate: '09/04/2025', lastVisit: '2025-07-31' },
    { id: '1631181', name: 'Alessandro Ribeiro', email: 'alessandro.ribeiro201217@gmail.com', phone: '(11) 99527-0753', birthDate: '20/02/1974', registrationDate: '10/04/2025', lastVisit: '2025-04-10' },
    { id: '1636388', name: 'Guilherme Gomes Cruz', email: 'guilherme.gomez.cruz@gmail.com', phone: '(55) 1198877-0559', birthDate: '27/03/2009', registrationDate: '11/04/2025', lastVisit: null },
    { id: '1652468', name: 'Marcio Matias', email: 'marciomatiasjr@gmail.com', phone: '(19) 99936-5193', birthDate: '22/07/1991', registrationDate: '15/04/2025', lastVisit: null },
    { id: '1657426', name: 'Gustavo Hamam', email: 'gupasin@uol.com.br', phone: '(11) 97118-3038', birthDate: '05/03/1978', registrationDate: '17/04/2025', lastVisit: '2025-05-06' },
    { id: '1666429', name: 'Rodrigo Sandim', email: 'rodrigosandim_@hotmail.com', phone: '(11) 96592-8810', birthDate: '05/12/1985', registrationDate: '19/04/2025', lastVisit: null },
    { id: '1674452', name: 'Joaquim Benitez', email: 'jocabenitez@gmail.com', phone: '(11) 94594-4114', birthDate: '01/01/1999', registrationDate: '22/04/2025', lastVisit: '2025-06-18' },
    { id: '1674550', name: 'Giovane Pinheiro', email: 'giovanepinheiro@gmail.com', phone: '(19) 99184-3622', birthDate: '01/01/1980', registrationDate: '22/04/2025', lastVisit: '2025-06-24' },
    { id: '1675997', name: 'Marcio Bianco', email: 'marciobianco@gmail.com', phone: '(19) 98232-0486', birthDate: '01/01/1999', registrationDate: '22/04/2025', lastVisit: '2025-07-16' },
    { id: '1676118', name: 'Moisés Bragil', email: 'moisesbragil67@gmail.com', phone: '(97) 150-7218', birthDate: '26/09/2002', registrationDate: '22/04/2025', lastVisit: null },
    { id: '1679452', name: 'Diogo Mascia', email: 'diogomascia@gmail.com', phone: '(19) 98444-1982', birthDate: '01/01/1980', registrationDate: '23/04/2025', lastVisit: '2025-04-29' },
    { id: '1681922', name: 'Rodrigo Carvalho', email: 'rodrigocarvalho46@gmail.com', phone: '(11) 99858-9565', birthDate: '29/09/1992', registrationDate: '24/04/2025', lastVisit: null },
    { id: '1686325', name: 'Victor Villela', email: 'victorvillela@gmail.com', phone: '(19) 99563-4703', birthDate: '01/01/1999', registrationDate: '25/04/2025', lastVisit: '2025-07-08' },
    { id: '1690633', name: 'Vanessa Neubauer', email: 'vanessaneubauer@terra.com.br', phone: '(19) 99342-5416', birthDate: '14/09/1987', registrationDate: '26/04/2025', lastVisit: '2025-04-30' },
    { id: '1709230', name: 'Eduardo H Almeida', email: 'du.henrikk@gmail.com', phone: '(19) 99233-8388', birthDate: '11/09/1998', registrationDate: '01/05/2025', lastVisit: null },
    { id: '1712133', name: 'Paulo Antonino', email: 'paulonovatecnica@gmail.com', phone: '(11) 99700-5679', birthDate: '26/10/1955', registrationDate: '02/05/2025', lastVisit: '2025-07-11' },
    { id: '1717402', name: 'Lucas Frugeri Umbelino', email: 'Umbelinoprojetoseconstrucoes@gmail.com', phone: '(11) 99999-4208', birthDate: '18/10/1992', registrationDate: '02/05/2025', lastVisit: '2025-05-13' },
    { id: '1719653', name: 'Bruno Henrique de Moraes', email: 'brunohm39@gmail.com', phone: '(19) 99864-3236', birthDate: '18/01/1999', registrationDate: '03/05/2025', lastVisit: null },
    { id: '1722551', name: 'Michael Carlos Augusto', email: 'michaelcarlos30@gmail.com', phone: '(19) 99725-4854', birthDate: '17/01/1999', registrationDate: '03/05/2025', lastVisit: null },
    { id: '1727470', name: 'Gabriel Bueno Smania', email: 'gael.smania@hotmail.com', phone: '(17) 98195-4810', birthDate: '04/09/1998', registrationDate: '05/05/2025', lastVisit: '2025-06-05' },
    { id: '1730135', name: 'Armando O. Neto', email: 'netocaliani@gmail.com', phone: '', birthDate: 'N/A', registrationDate: '06/05/2025', lastVisit: null },
    { id: '1730349', name: 'Luiz Fabiano', cpf: '155.834.828-00', email: 'comercial@afatransportes.com.br', phone: '(19) 98352-1333', birthDate: '01/01/1970', registrationDate: '06/05/2025', lastVisit: '2025-06-26' },
    { id: '1736019', name: 'Davi Sierra', email: 'davisierra@gmail.com', phone: '(19) 92001-6855', birthDate: '01/01/1999', registrationDate: '07/05/2025', lastVisit: '2025-07-05' },
    { id: '1740397', name: 'André Leão', email: 'andre087@yahoo.com.br', phone: '(19) 99107-9664', birthDate: '12/08/1987', registrationDate: '08/05/2025', lastVisit: '2025-05-13' },
    { id: '1743714', name: 'Guilherme F', email: 'guifcv@hotmail.com', phone: '(19) 99269-4632', birthDate: '19/04/1993', registrationDate: '08/05/2025', lastVisit: null },
    { id: '1745491', name: 'Ériqui Yuta Koga', cpf: '440.873.728-39', email: 'yutakoga190@gmail.com', phone: '(11) 95605-1551', birthDate: '28/12/2010', registrationDate: '08/05/2025', lastVisit: '2025-06-26' },
    { id: '1745769', name: 'Pablo Diniz Silva', email: 'pablodiniztbr@gmail.com', phone: '(38) 99999-6466', birthDate: '11/04/1997', registrationDate: '08/05/2025', lastVisit: null },
    { id: '1748216', name: 'Lucas Sartori', email: 'lucassartori@gmail.com', phone: '(19) 97138-3758', birthDate: '01/01/1999', registrationDate: '09/05/2025', lastVisit: '2025-05-12' },
    { id: '1758178', name: 'Carlos Wolf', email: 'Carlos.hswolf@gmail.com', phone: '(19) 99282-0697', birthDate: '01/03/1995', registrationDate: '12/05/2025', lastVisit: '2025-06-24' },
    { id: '1761764', name: 'Daniel Luciano', email: 'danielluciano@gmail.com', phone: '(19) 99207-4603', birthDate: '01/01/1976', registrationDate: '13/05/2025', lastVisit: '2025-05-14' },
    { id: '1761779', name: 'Juliana', email: 'juliana@gmail.com', phone: '(19) 98225-1277', birthDate: '01/01/1999', registrationDate: '13/05/2025', lastVisit: '2025-07-12' },
    { id: '1765977', name: 'Lucas Pires', email: 'lucaspirescontato@hotmail.com', phone: '(19) 99339-3017', birthDate: '03/11/1998', registrationDate: '14/05/2025', lastVisit: null },
    { id: '1782330', name: 'David Henrique Pescarini Gallo', email: 'davidgallosax@gmail.com', phone: '(19) 98121-9931', birthDate: '30/01/1978', registrationDate: '17/05/2025', lastVisit: null },
    { id: '1786364', name: 'Alex Cangussu', email: 'alextaveira.22@gmail.com', phone: '(81) 99977-7174', birthDate: '22/10/1974', registrationDate: '19/05/2025', lastVisit: '2025-08-05' },
    { id: '1789756', name: 'Gustavo', email: 'gustavocasamento@gmail.com', phone: '(11) 94484-6559', birthDate: '01/01/1999', registrationDate: '20/05/2025', lastVisit: '2025-07-23' },
    { id: '1800156', name: 'Luis Felipe Silva', email: 'luisfelipe.silva2@yahoo.com', phone: '(19) 98814-8051', birthDate: '12/05/1979', registrationDate: '21/05/2025', lastVisit: null },
    { id: '1807810', name: 'Andrezza Concon', email: 'andrezzaconcon@gmail.com', phone: '(19) 98404-4155', birthDate: '01/01/1999', registrationDate: '23/05/2025', lastVisit: '2025-05-24' },
    { id: '1818400', name: 'Bernardo Silvestrini', email: 'nadjacns@gmail.com', phone: '(19) 98118-2701', birthDate: '02/04/2013', registrationDate: '25/05/2025', lastVisit: null },
    { id: '1823545', name: 'Gianluca Cecchetto', cpf: '404.628.108-10', email: 'gianlucacecchetto2014@gmail.com', phone: '(19) 97161-6339', birthDate: '06/03/2007', registrationDate: '27/05/2025', lastVisit: '2025-07-03', address: { street: 'Rua Pintado', neighborhood: 'Nova Vinhedo', city: 'Vinhedo', state: 'SP', number: '35' } },
    { id: '1825175', name: 'Silelde Mello', email: 'sileidemello@gmail.com', phone: '(19) 99308-0808', birthDate: '01/01/1966', registrationDate: '27/05/2025', lastVisit: '2025-07-29' },
    { id: '1827508', name: 'Cristiano Onório', email: 'cristianoonorio@gmail.com', phone: '(19) 98191-8022', birthDate: '01/01/1969', registrationDate: '28/05/2025', lastVisit: '2025-05-29' },
    { id: '1828248', name: 'Marina Sanchez', email: 'marinasanchez@gmail.com', phone: '(11) 98250-0000', birthDate: '01/01/1980', registrationDate: '28/05/2025', lastVisit: '2025-05-28' },
    { id: '1829359', name: 'Osmar Pereira', email: 'osmar@fortag-ind.com.br', phone: '(11) 97545-8118', birthDate: '30/01/1980', registrationDate: '28/05/2025', lastVisit: '2025-08-08' },
    { id: '1830218', name: 'Fernando Monteiro', email: 'healthcareconsultoria@gmail.com', phone: '(11) 99402-5288', birthDate: '01/12/1973', registrationDate: '28/05/2025', lastVisit: null },
    { id: '1830282', name: 'Mateus meggiato', email: 'Mateusmeggiatog6@gmail.com', phone: '(19) 97407-0527', birthDate: '17/03/2004', registrationDate: '28/05/2025', lastVisit: null },
    { id: '1830582', name: 'Gisele Bianchi', email: 'GiseleBianchi@gmail.com', phone: '(19) 99943-5629', birthDate: '01/01/1980', registrationDate: '29/05/2025', lastVisit: '2025-07-19' },
    { id: '1831086', name: 'Luls Pacífico', email: 'luispacifico@gmail.com', phone: '(19) 99629-2043', birthDate: '01/01/1999', registrationDate: '29/05/2025', lastVisit: null },
    { id: '1834146', name: 'William Soares', email: 'www.soares83@gmail.com', phone: '(55) 98408-2930', birthDate: '14/06/1993', registrationDate: '30/05/2025', lastVisit: '2025-05-30' },
    { id: '1834247', name: 'Carolina Pimentel Frau', email: 'Carol.pimentelfrau@gmail.com', phone: '(19) 99474-1872', birthDate: '14/03/1982', registrationDate: '30/05/2025', lastVisit: '2025-05-30' },
    { id: '1840140', name: 'Alicia Martins Duarte Lordano', email: 'martins.alicia@gmail.com', phone: '(19) 98884-7746', birthDate: '05/03/1986', registrationDate: '31/05/2025', lastVisit: null },
    { id: '1840868', name: 'Neilton Oliveira', cpf: '015.341.405-73', email: 'neilton85@gmail.com', phone: '(19) 99250-7063', birthDate: '01/01/1985', registrationDate: '31/05/2025', lastVisit: '2025-08-08', address: { street: 'Estrada Francisco Pagotto', neighborhood: 'Ipiranga', city: 'Louveira', state: 'SP', number: '345' } },
    { id: '1840983', name: 'Fabio Martinez', email: 'fb.martinez74@gmail.com', phone: '(19) 99220-3942', birthDate: '18/04/1974', registrationDate: '31/05/2025', lastVisit: '2025-07-26' },
    { id: '1843837', name: 'Wesley Strabello', cpf: '400.574.548-25', email: 'wesleystrabello@gmail.com', phone: '(19) 97119-8615', birthDate: '10/09/1999', registrationDate: '31/05/2025', lastVisit: '2025-07-31' },
    { id: '1849913', name: 'Jeremias', email: 'jeremiasluij10@gmail.com', phone: '(19) 99291-7333', birthDate: '20/11/1997', registrationDate: '03/06/2025', lastVisit: null },
    { id: '1850455', name: 'Marcelo Marques', email: 'marcelohmarques@hotmail.com', phone: '(19) 98452-2288', birthDate: '12/08/1971', registrationDate: '03/06/2025', lastVisit: '2025-06-04' },
    { id: '1854771', name: 'Enzo jordano gavim', email: 'Jullanagavim@gmail.com', phone: '(19) 98225-1277', birthDate: '31/07/2013', registrationDate: '04/06/2025', lastVisit: null },
    { id: '1856104', name: 'ALEXANDRE GOMES DE ALMEIDA', cpf: '784.381.951-72', email: 'agalmeida74@gmail.com', phone: '(19) 98184-7388', birthDate: '25/12/1974', registrationDate: '04/06/2025', lastVisit: '2025-08-01', address: { street: 'Rua Heitor Ernesto Sartori', neighborhood: 'Loteamento Center Santa Genebra', city: 'Campinas', state: 'SP', number: '730' } },
    { id: '1867666', name: 'Willian Correia de jesus', cpf: 'N/A', email: 'williancorreiadejesus@gmail.com', phone: '(19) 99987-3872', birthDate: '27/02/1999', registrationDate: '06/06/2025', lastVisit: 'N/A' },
    { id: '1872222', name: 'Eduardo Parise', cpf: 'N/A', email: 'Duparise@gmail.com', phone: '(16) 98801-8238', birthDate: '18/08/1990', registrationDate: '07/06/2025', lastVisit: '2025-06-18' },
    { id: '1873890', name: 'Ney Sgobbi', cpf: 'N/A', email: 'NeySgobbi@hotmail.com', phone: '(11) 99689-3672', birthDate: '19/02/1966', registrationDate: '07/06/2025', lastVisit: '2025-07-26' },
    { id: '1880823', name: 'MARCELO TAVARES', cpf: 'N/A', email: 'marcelo@m7net.com.br', phone: '(11) 97591-2180', birthDate: '13/11/1976', registrationDate: '09/06/2025', lastVisit: '2025-06-10' },
    { id: '1882970', name: 'Mariluce', cpf: 'N/A', email: 'marilucejesuino@hotmail.com', phone: '(19) 99506-1515', birthDate: '11/01/1990', registrationDate: '10/06/2025', lastVisit: '2025-06-10' },
    { id: '1883979', name: 'Robson Revuelta Fernandes', cpf: 'N/A', email: 'robson.fernandes@focovideo.com', phone: '(11) 98158-8646', birthDate: '05/08/1976', registrationDate: '10/06/2025', lastVisit: '2025-06-10' },
    { id: '1884227', name: 'Lucas Sartori', cpf: 'N/A', email: 'sartori_lucas@hotmail.com', phone: '(19) 97138-3758', birthDate: '29/07/1978', registrationDate: '10/06/2025', lastVisit: 'N/A' },
    { id: '1888955', name: 'Diogo Silva', cpf: 'N/A', email: 'diogoloud028@gmail.com', phone: '(19) 97415-1565', birthDate: '01/06/2002', registrationDate: '10/06/2025', lastVisit: 'N/A' },
    { id: '1889529', name: 'Esdras Lucas', cpf: 'N/A', email: 'contato240esdras@gmail.com', phone: '(19) 97164-5997', birthDate: '09/12/2003', registrationDate: '10/06/2025', lastVisit: 'N/A' },
    { id: '1890915', name: 'Guilherme Jacoto', cpf: 'N/A', email: 'turmajacoto@gmail.com', phone: '(11) 94021-4232', birthDate: '14/01/2002', registrationDate: '11/06/2025', lastVisit: '2025-06-12' },
    { id: '1891159', name: 'Mariele de Fátima Thomaz', cpf: 'N/A', email: 'mariele_thomaz@hotmail.com', phone: '(19) 99258-3441', birthDate: '03/03/1994', registrationDate: '11/06/2025', lastVisit: '2025-07-10' },
    { id: '1891645', name: 'Leandro Munhoz', cpf: 'N/A', email: 'Lgmunhoz03@gmail.com', phone: '(19) 99815-5331', birthDate: '09/03/1975', registrationDate: '11/06/2025', lastVisit: '2025-06-13' },
    { id: '1892233', name: 'André Hansen', cpf: 'N/A', email: 'andrebhansen13@gmail.com', phone: '(19) 99259-9746', birthDate: '13/12/1983', registrationDate: '11/06/2025', lastVisit: '2025-06-13' },
    { id: '1892273', name: 'Wellington Vilela', cpf: 'N/A', email: 'wellingtonvilela@gmail.com', phone: '(11) 98419-0064', birthDate: '24/04/1970', registrationDate: '11/06/2025', lastVisit: '2025-06-11' },
    { id: '1892600', name: 'Vitor Galesi', cpf: 'N/A', email: 'Andreiagalesi@gmail.com', phone: '(19) 98129-0016', birthDate: '26/01/2013', registrationDate: '11/06/2025', lastVisit: '2025-06-14' },
    { id: '1892979', name: 'Tadeu Ruiz', cpf: 'N/A', email: 'tadeuruiz81@gmail.com', phone: '(11) 96440-2701', birthDate: '24/04/1981', registrationDate: '11/06/2025', lastVisit: 'N/A' },
    { id: '1894069', name: 'Bruno Araujo', cpf: 'N/A', email: 'bruno.1302@hotmail.com', phone: '(19) 99635-5751', birthDate: '13/02/1981', registrationDate: '11/06/2025', lastVisit: 'N/A' },
    { id: '1896374', name: 'Igor Almeida', cpf: 'N/A', email: 'icoalmeida86@gmail.com', phone: '(31) 99887-2029', birthDate: '25/02/1986', registrationDate: '12/06/2025', lastVisit: '2025-07-22' },
    { id: '1900873', name: 'Mariana Medeiros Marson', cpf: 'N/A', email: 'mamedeirosmarson@gmail.com', phone: '(14) 99696-7186', birthDate: '18/09/1981', registrationDate: '13/06/2025', lastVisit: '2025-06-20' },
    { id: '1905346', name: 'Casiano Rogerio de Almeida', cpf: '295.577.188-03', email: 'sera.casiano@hotmail.com', phone: '(19) 99573-8376', birthDate: '01/01/1980', registrationDate: '14/06/2025', lastVisit: '2025-08-02', address: { street: 'Estrada Tereza Bizetto Cestarolli', neighborhood: 'Cestarolli', city: 'Louveira', state: 'SP', number: '1081' }},
    { id: '1905859', name: 'Alan Rosa', cpf: 'N/A', email: 'alanmichelcr@gmail.com', phone: '(11) 99570-3673', birthDate: '27/03/1989', registrationDate: '14/06/2025', lastVisit: '2025-06-14' },
    { id: '1908590', name: 'Lucas Carlton', cpf: 'N/A', email: 'carltonlucas54@gmail.com', phone: '(55) 1194482-9165', birthDate: '06/10/2008', registrationDate: '15/06/2025', lastVisit: 'N/A' },
    { id: '1914392', name: 'Edna Marli Oliveira Diniz', cpf: 'N/A', email: 'ednagrena@uol.com.br', phone: '(19) 99805-2350', birthDate: '28/02/1966', registrationDate: '17/06/2025', lastVisit: '2025-06-17' },
    { id: '1917824', name: 'Alejandro Tonin', cpf: 'N/A', email: 'Alejtonin@hotmail.com', phone: '(19) 99826-8818', birthDate: '29/05/1970', registrationDate: '18/06/2025', lastVisit: '2025-06-18' },
    { id: '1926990', name: 'Renato de Souza', cpf: 'N/A', email: 'r.souzaa@oul.com.br', phone: '(42) 99963-1901', birthDate: '15/11/1958', registrationDate: '20/06/2025', lastVisit: '2025-06-20' },
    { id: '1928174', name: 'Artur Siriani Mala', cpf: '340.188.808-04', email: 'artursiriani@gmail.com', phone: '(11) 98809-6045', birthDate: '17/06/1986', registrationDate: '20/06/2025', lastVisit: '2025-08-02' },
    { id: '1937640', name: 'Fábio Seixas', cpf: 'N/A', email: 'fabio@leiteseixas.com', phone: '(11) 98182-6565', birthDate: '15/10/1974', registrationDate: '21/06/2025', lastVisit: '2025-07-25' },
    { id: '1945075', name: 'Daniel Honorato', cpf: '384.956.488-65', email: 'danihono@icloud.com', phone: '(19) 98448-7271', birthDate: '15/04/2006', registrationDate: '24/06/2025', lastVisit: '2025-07-31', address: { street: 'Rua Carlos Penteado Stevenson', neighborhood: 'Jardim Recanto', city: 'Valinhos', state: 'SP', number: '1059' } },
    { id: '1945161', name: 'Marcio Del Bianco', cpf: 'N/A', email: 'marcio.bianco@gmail.com', phone: '(19) 98232-0486', birthDate: '05/09/1985', registrationDate: '24/06/2025', lastVisit: 'N/A' },
    { id: '1946194', name: 'breno batistuzo garcia', cpf: 'N/A', email: 'xhype.company@gmail.com', phone: '(11) 99933-2007', birthDate: '26/04/2007', registrationDate: '24/06/2025', lastVisit: 'N/A' },
    { id: '1953035', name: 'Luis galvão', cpf: 'N/A', email: 'luiscaletti@hotmail.com', phone: '(19) 98168-6282', birthDate: '15/12/1986', registrationDate: '26/06/2025', lastVisit: '2025-06-26' },
    { id: '1960690', name: 'Emerson Carvalho de Almeida', cpf: '447.079.138-57', email: 'emersoncarvalho19@outlook.com.br', phone: '(19) 99216-7558', birthDate: '17/01/1996', registrationDate: '28/06/2025', lastVisit: '2025-08-08' },
    { id: '1961419', name: 'Satiro Marcio', cpf: 'N/A', email: 'Satiro.ss@osasco.sp.gov.br', phone: '(11) 95934-0935', birthDate: '29/12/1986', registrationDate: '28/06/2025', lastVisit: 'N/A' },
    { id: '1974245', name: 'Mateus Davi Mondin', cpf: '372.356.498-44', email: 'mateus.mondin@gmail.com', phone: '(19) 99666-0511', birthDate: '20/10/1993', registrationDate: '02/07/2025', lastVisit: '2025-08-06', address: { street: 'Estrada Municipal Fazenda Santana', neighborhood: 'João XXIII', city: 'Vinhedo', state: 'SP', number: '850' } },
    { id: '1979736', name: 'Alex Diego Da Silva', cpf: '475.789.948-32', email: 'alexdiego_1999@hotmail.com.br', phone: '(19) 98114-6108', birthDate: '01/04/1999', registrationDate: '03/07/2025', lastVisit: '2025-08-05' },
    { id: '1980701', name: 'Kaue Tavares', cpf: '532.485.168-01', email: 'kaue.taavaress@gmail.com', phone: '(11) 94007-0374', birthDate: '23/01/2003', registrationDate: '03/07/2025', lastVisit: '2025-07-23', address: { street: 'Rua dos Expedicionários', neighborhood: 'Santa Rosa', city: 'Vinhedo', state: 'SP', number: '0' } },
    { id: '1984026', name: 'Luiz Romanicini', cpf: '042.391.359-07', email: 'luiz@luizromancini.com', phone: '(41) 99630-0410', birthDate: '17/03/1987', registrationDate: '04/07/2025', lastVisit: '2025-07-04', address: { street: 'Rodovia João Cereser', neighborhood: 'Cidade Santos Dumont', city: 'Jundiaí', state: 'SP', number: '0' } },
    { id: '1985003', name: 'Thatiane Cabral Casali', cpf: '282.503.128-30', email: 'thatianecabralc@gmail.com', phone: '(11) 98881-0748', birthDate: '26/07/1979', registrationDate: '04/07/2025', lastVisit: '2025-07-04', address: { street: 'Rua Itajaí', neighborhood: 'Marambaia', city: 'Vinhedo', state: 'SP', number: '75' } },
    { id: '1987521', name: 'zeh', cpf: 'N/A', email: 'dadadadadadazazazaza@gmail.com', phone: '', birthDate: 'N/A', registrationDate: '04/07/2025', lastVisit: 'N/A' },
    { id: '2002397', name: 'Marcos kafka', cpf: 'N/A', email: 'kafkamadeiras@hotmail.com', phone: '(19) 99672-0469', birthDate: '15/06/1970', registrationDate: '08/07/2025', lastVisit: '2025-07-08' },
    { id: '2002912', name: 'Glaucio Gavim', cpf: 'N/A', email: 'Molina.glaucio@gmail.com', phone: '(19) 98225-1277', birthDate: '10/06/1986', registrationDate: '08/07/2025', lastVisit: 'N/A' },
    { id: '2016664', name: 'Michel Amador', cpf: '224.104.142-49', email: 'm-amador@uol.com.br', phone: '(11) 98270-1566', birthDate: '22/04/1964', registrationDate: '10/07/2025', lastVisit: '2025-08-08', address: { street: 'Rua Puro Sangue Inglês', neighborhood: 'Santa Cândida', city: 'Vinhedo', state: 'SP', number: '105' } },
    { id: '2017753', name: 'Leonardo Moda', cpf: 'N/A', email: 'leonardomoda@outlook.com', phone: '(19) 99892-1084', birthDate: '20/02/2000', registrationDate: '10/07/2025', lastVisit: 'N/A' },
    { id: '2020924', name: 'Eduardo Paraske', cpf: 'N/A', email: 'eduparaske@gmail.com', phone: '(11) 94351-8561', birthDate: '01/01/1993', registrationDate: '11/07/2025', lastVisit: '2025-08-02' },
    { id: '2022882', name: 'Éder Luiz Lima de Sousa', cpf: '347.197.598-58', email: 'eder.sousa87@hotmail.com', phone: '(19) 99900-1987', birthDate: '09/01/1987', registrationDate: '11/07/2025', lastVisit: '2025-08-08', address: { street: 'Avenida Dermival Bernardes Siqueira', neighborhood: 'Swiss Park', city: 'Campinas', state: 'SP', number: '0' } },
    { id: '2028501', name: 'Igor Fragoso', cpf: '433.862.998-30', email: 'igorbarbosafragoso@icloud.com', phone: '(12) 99626-1606', birthDate: '16/06/2008', registrationDate: '12/07/2025', lastVisit: 'N/A', address: { street: '', neighborhood: '', city: 'AC', state: '', number: '' } },
    { id: '2029899', name: 'Diogenes Ferreira dos Santos Filho', cpf: 'N/A', email: 'diogenesfilho131100@gmail.com', phone: '(19) 97152-7276', birthDate: '13/11/2010', registrationDate: '13/07/2025', lastVisit: 'N/A' },
    { id: '2035083', name: 'Matheus Pacheco', cpf: 'N/A', email: 'Pachecofifa24@gmail.com', phone: '(19) 99264-2683', birthDate: '09/01/1995', registrationDate: '15/07/2025', lastVisit: '2025-07-19' },
    { id: '2035216', name: 'Guiederson Cauduro', cpf: 'N/A', email: 'gui.cauduro@yahoo.com.br', phone: '(21) 99560-0845', birthDate: '01/01/1989', registrationDate: '15/07/2025', lastVisit: '2025-07-15' },
    { id: '2041175', name: 'Flavio Bretas Soares', cpf: '258.573.118-96', email: 'flavio.bretas@hotmail.com', phone: '(11) 8381-9542', birthDate: '03/04/1976', registrationDate: '16/07/2025', lastVisit: 'N/A', address: { street: '', neighborhood: '', city: '', state: '', number: '238' } },
    { id: '2044732', name: 'Christian Cannavan', cpf: 'N/A', email: 'christian.cannavan@gmail.com', phone: '(11) 97145-2040', birthDate: '09/06/2006', registrationDate: '17/07/2025', lastVisit: 'N/A' },
    { id: '2050879', name: 'Renan Azi Pitta', email: 'renanazipitta@gmail.com', phone: '(19) 99999-9999', birthDate: '01/01/1950', registrationDate: '18/07/2025', lastVisit: '2025-07-23' },
    { id: '2051201', name: 'Gustavo Henrique Scaraficci', cpf: '315.277.498-27', email: 'Xvgustavo@gmail.com', phone: '(19) 98250-5157', birthDate: '02/03/1986', registrationDate: '18/07/2025', lastVisit: '2025-07-18' },
    { id: '2052874', name: 'Fernando De Sá', cpf: '355.195.718-56', email: 'fernandostrausserdom@hotmail.com', phone: '(19) 99973-1987', birthDate: '21/03/1987', registrationDate: '18/07/2025', lastVisit: '2025-08-08', address: { street: 'Estrada da capela', neighborhood: 'Capela', city: 'Vinhedo', state: 'SP', number: '535' }},
    { id: '2062565', name: 'Pedro Carvalho Fagundes', email: 'pedro010106@gmail.com', phone: '(19) 99233-3917', birthDate: '01/01/2006', registrationDate: '21/07/2025', lastVisit: null },
    { id: '2063834', name: 'GIOVANNI PINHEIRO DA SILVA', email: 'giovannipinheiro1993@outlook.com', phone: '(19) 99184-3622', birthDate: '15/04/1993', registrationDate: '22/07/2025', lastVisit: '2025-07-30' },
    { id: '2074740', name: 'James Bell', cpf: '309.118.638-50', email: 'jmckim_bell@hotmail.com', phone: '(11) 99527-4441', birthDate: '01/01/1990', registrationDate: '24/07/2025', lastVisit: '2025-07-24', address: { street: 'Avenida Rio Amazonas', neighborhood: 'São Joaquim', city: 'Vinhedo', state: 'SP', number: '800' }},
    { id: '2092416', name: 'Levi Junior', cpf: '435.153.468-05', email: 'levijrgsp@gmail.com', phone: '(19) 98408-1849', birthDate: '08/02/1996', registrationDate: '29/07/2025', lastVisit: '2025-08-05', address: { street: 'Rua Renato Bacan', neighborhood: 'Chácara Nova Era', city: 'Valinhos', state: 'SP', number: '17' }},
    { id: '2093848', name: 'Valdir F. Alves', cpf: '064.149.928-01', email: 'valdirfalves@gmail.com', phone: '(19) 99119-2888', birthDate: '06/11/1963', registrationDate: '29/07/2025', lastVisit: '2025-08-07', address: { street: 'Avenida Washington Luís', neighborhood: 'Vila Marieta', city: 'Campinas', state: 'SP', number: '0' }},
    { id: '2094136', name: 'Gian Toschs', cpf: '054.932.467-40', email: 'gian65.t@gmail.com', phone: '(11) 98435-8855', birthDate: '07/10/1965', registrationDate: '29/07/2025', lastVisit: '2025-07-29', address: { street: 'Rua dos Pardais', neighborhood: 'Santa Rosa', city: 'Vinhedo', state: 'SP', number: '220' }},
    { id: '2094286', name: 'Diego José Martins Serrano', cpf: '221.249.378-98', email: 'deliciasdocata@gmail.com', phone: '(19) 99122-8849', birthDate: '23/06/1980', registrationDate: '29/07/2025', lastVisit: '2025-08-08', address: { street: 'Rua dos Servidores Públicos', neighborhood: 'São Joaquim', city: 'Vinhedo', state: 'SP', number: '0' }},
    { id: '2103065', name: 'Matheus Azevedo', email: 'matheus.charadagames@gmail.com', phone: '(19) 99833-8340', birthDate: '03/12/2015', registrationDate: '31/07/2025', lastVisit: null },
    { id: '2112715', name: 'Ivan Noronha', cpf: '069.691.278-34', email: 'ac_noronha@hotmail.com', phone: '(11) 98111-2424', birthDate: '23/03/1936', registrationDate: '01/08/2025', lastVisit: '2025-08-02', address: { street: 'Rua Caiubi', neighborhood: 'Perdizes', city: 'São Paulo', state: 'SP', number: '' }},
    { id: '2129743', name: 'Leonardo Teixeira', cpf: '419.038.778-90', email: 'leo.teixeira@hotmail.com', phone: '(11) 94939-3361', birthDate: '27/01/1994', registrationDate: '05/08/2025', lastVisit: null },
    { id: '2132666', name: 'Blenda Miranda', email: 'blendapcm@gmail.com', phone: '(55) 1998866-2357', birthDate: '17/07/1994', registrationDate: '06/08/2025', lastVisit: null },
    { id: '2140974', name: 'Debora Vicari', email: 'deborah_vicari@hotmail.com', phone: '(19) 99269-7831', birthDate: '02/04/1979', registrationDate: '07/08/2025', lastVisit: '2025-08-07' },
    { id: '2141007', name: 'Fábio Tognazzolo de Oliveira', email: 'au.fabio@gmail.com', phone: '(19) 98175-1432', birthDate: '19/09/1985', registrationDate: '07/08/2025', lastVisit: null },
    { id: '2141213', name: 'André Araújo', email: 'andrearaujo035@gmail.com', phone: '(55) 1998429-3297', birthDate: '12/08/1999', registrationDate: '07/08/2025', lastVisit: null },
    { id: '2143086', name: 'Felipe Roes', email: 'feliperoes25@gmail.com', phone: '(47) 99167-0576', birthDate: '17/07/1994', registrationDate: '08/08/2025', lastVisit: null },
    { id: '2147864', name: 'Guilherme tavian', email: 'Guitavian@hotmail.com', phone: '(19) 99792-4149', birthDate: '16/09/1996', registrationDate: '08/08/2025', lastVisit: null },
    { id: '2147963', name: 'Guilherme tavian', cpf: '456.836.498-11', email: 'guitavian@gmail.com', phone: '(19) 99792-4149', birthDate: '16/09/1996', registrationDate: '08/08/2025', lastVisit: null, address: { street: 'Rua Parque do Araguaia', neighborhood: 'Bosque', city: 'Vinhedo', state: 'SP', number: '0' } }
];

export const importInitialCustomers = async () => {
    const batch = writeBatch(db);
    let count = 0;

    for (const customerData of initialCustomersToImport) {
        // A simple check to avoid duplicates by original ID
        const customerRef = doc(db, "customers", customerData.id);
        const customerSnapshot = await getDoc(customerRef);

        if (customerSnapshot.exists()) {
            console.log(`Cliente com ID ${customerData.id} (${customerData.name}) já existe, pulando.`);
            continue;
        }
        
        const { id, ...dataToSave } = customerData;

        batch.set(customerRef, {
            ...dataToSave,
            email: dataToSave.email || '',
            cpf: dataToSave.cpf || '',
            phone: dataToSave.phone || '',
            birthDate: dataToSave.birthDate || '',
            registrationDate: dataToSave.registrationDate || '',
            lastVisit: dataToSave.lastVisit || null,
            address: dataToSave.address || {},
            plan: 'Nenhum',
            nextPayment: null,
            preferences: [],
        });
        count++;
    }

    if (count > 0) {
        await batch.commit();
        console.log(`${count} clientes importados com sucesso.`);
        await fetchCustomers(); // Refresh local cache
        return count;
    } else {
        console.log("Nenhum cliente novo para importar.");
        return 0;
    }
};

export const syncCustomerPlansFromContracts = async () => {
    console.log("Iniciando a sincronização de planos dos clientes...");
    const batch = writeBatch(db);
    const activeContracts = contracts.filter(c => c.status === 'Ativo' || c.status === 'Ativa');
    let updatedCount = 0;

    for (const contract of activeContracts) {
        const customerRef = doc(db, "customers", contract.customerId);
        const customerSnap = await getDoc(customerRef);

        if (customerSnap.exists()) {
            const customerData = customerSnap.data() as Customer;
            const nextPaymentDate = parseISO(contract.transactionDate);
            const formattedNextPayment = format(nextPaymentDate, 'dd/MM/yyyy');
            
            // Only update if the plan is different or nextPayment is different
            if(customerData.plan !== contract.planName || customerData.nextPayment !== formattedNextPayment) {
                 batch.update(customerRef, {
                    plan: contract.planName,
                    nextPayment: formattedNextPayment,
                });
                updatedCount++;
                console.log(`Atualizando plano para cliente ${contract.customerId} para ${contract.planName}`);
            }
        } else {
            console.warn(`Cliente com ID ${contract.customerId} do contrato ${contract.id} não encontrado.`);
        }
    }

    if (updatedCount > 0) {
        await batch.commit();
        console.log(`${updatedCount} clientes tiveram seus planos sincronizados.`);
        await fetchCustomers(); // Refresh local cache
        return updatedCount;
    } else {
        console.log("Nenhum plano de cliente precisou ser atualizado.");
        return 0;
    }
};
    

    

    






    


    

    




    

    
