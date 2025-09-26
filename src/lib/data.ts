






import { db } from './firebase';
import { collection, getDocs, addDoc, doc, setDoc, deleteDoc, writeBatch, query, where, getCountFromServer, getDoc, updateDoc } from "firebase/firestore";
import { format, parseISO, parse, addMonths, subDays } from 'date-fns';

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

export let customers: Customer[] = [
    { id: 'c4', name: 'Heitor', email: 'heitor@example.com', phone: '19999999994', plan: 'Nenhum', nextPayment: null, preferences: [], registrationDate: '01/01/2024' },
    { id: 'c5', name: 'Jorge', email: 'jorge@example.com', phone: '19999999995', plan: 'Nenhum', nextPayment: null, preferences: [], registrationDate: '01/01/2024' },
    { id: 'c6', name: 'Enrico', email: 'enrico@example.com', phone: '19999999996', plan: 'Nenhum', nextPayment: null, preferences: [], registrationDate: '01/01/2024' },
    { id: 'c7', name: 'Luigi', email: 'luigi@example.com', phone: '19999999997', plan: 'Nenhum', nextPayment: null, preferences: [], registrationDate: '01/01/2024' },
    { id: 'c8', name: 'Everton Carvalho', email: 'everton.carvalho@example.com', phone: '19999999998', plan: 'Nenhum', nextPayment: null, preferences: [], registrationDate: '01/01/2024' },
];

// Fetch customers from Firestore
export const fetchCustomers = async () => {
    try {
        const querySnapshot = await getDocs(collection(db, "customers"));
        // Temporarily merge static data with firestore for testing
        const firestoreCustomers = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Customer));
        const customerIds = new Set(firestoreCustomers.map(c => c.id));
        const merged = [...firestoreCustomers, ...customers.filter(c => !customerIds.has(c.id))];
        customers = merged;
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

export let appointments: Appointment[] = [
    { id: 'app4', customerId: 'c4', barberId: '1', serviceIds: ['2'], date: format(subDays(new Date(), 30), 'yyyy-MM-dd'), time: '10:00', duration: 30, status: 'concluido', origin: 'reception', amountPaid: 75, paymentMethod: 'pix' },
    { id: 'app5', customerId: 'c5', barberId: '2', serviceIds: ['2'], date: format(subDays(new Date(), 35), 'yyyy-MM-dd'), time: '11:00', duration: 30, status: 'concluido', origin: 'reception', amountPaid: 75, paymentMethod: 'pix' },
    { id: 'app6', customerId: 'c6', barberId: '3', serviceIds: ['2'], date: format(subDays(new Date(), 40), 'yyyy-MM-dd'), time: '14:00', duration: 30, status: 'concluido', origin: 'reception', amountPaid: 75, paymentMethod: 'pix' },
    { id: 'app7', customerId: 'c7', barberId: '1', serviceIds: ['2'], date: format(subDays(new Date(), 45), 'yyyy-MM-dd'), time: '16:00', duration: 30, status: 'concluido', origin: 'reception', amountPaid: 75, paymentMethod: 'pix' },
    { id: 'app8', customerId: 'c8', barberId: '1', serviceIds: ['2'], date: format(subDays(new Date(), 35), 'yyyy-MM-dd'), time: '10:00', duration: 30, status: 'concluido', origin: 'reception', amountPaid: 75, paymentMethod: 'pix' },
];

// Fetch appointments from Firestore
export const fetchAppointments = async () => {
    try {
        const querySnapshot = await getDocs(collection(db, "appointments"));
        const firestoreAppointments = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Appointment));
        const appointmentIds = new Set(firestoreAppointments.map(a => a.id));
        const merged = [...firestoreAppointments, ...appointments.filter(a => !appointmentIds.has(a.id))];
        appointments = merged;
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
export const initialCustomersToImport: Omit<Customer, 'plan' | 'nextPayment' | 'preferences'>[] = [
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
    

    

    






    


    

    




    

    


