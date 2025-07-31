export type Customer = {
    id: string;
    name: string;
    email: string;
    phone: string;
    plan: 'Nenhum' | 'Básico' | 'Premium';
    nextPayment: string | null;
    preferences: string[];
    cpf?: string;
    address?: {
        street: string;
        neighborhood: string;
        number: string;
        state: string;
        city: string;
    };
    birthDate?: string;
    registrationDate?: string;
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
    duration: number; // in minutes
    status: 'agendado' | 'concluido' | 'cancelado' | 'nao_compareceu';
    amountPaid?: number;
    paymentMethod?: 'dinheiro' | 'cartao_credito' | 'cartao_debito' | 'pix';
};

export const customers: Customer[] = [
    { id: '515418', name: 'Acácio Ribeiro', email: 'ribeiro.acacio@icloud.com', phone: '(19) 99823-8828', plan: 'Premium', nextPayment: '16/10/2024', preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515419', name: 'Ana Vendimiatti', email: 'apdfreitas2@gmail.com', phone: '(19) 98725-4570', plan: 'Básico', nextPayment: null, preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515420', name: 'Andre Vaz', email: 'andrefvaz@gmail.com', phone: '(19) 97155-0909', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515421', name: 'Arthur Anselmi', email: 'anselmifabs@gmail.com', phone: '(19) 98923-3543', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515422', name: 'Arthur Dias', email: 'arthur.vdias.vini@gmail.com', phone: '(19) 99928-6571', plan: 'Premium', nextPayment: '16/11/2024', preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515423', name: 'Brunno Perrella', email: 'perrella.brunno08@gmail.com', phone: '(19) 99244-7567', plan: 'Premium', nextPayment: '28/11/2024', preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515424', name: 'Bruno Bonato', email: 'jshtbhpvy2@privaterelay.appleid.com', phone: '(11) 99520-6551', plan: 'Premium', nextPayment: '15/10/2024', preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515425', name: 'Bruno Ariovaldo Mascia', email: 'masciabruno@gmail.com', phone: '(19) 99470-2917', plan: 'Premium', nextPayment: '07/05/2025', preferences: [], cpf: '339.113.118-77', address: { street: 'Rua Vinte e Quatro de Outubro', neighborhood: 'Centro', number: '174', state: 'SP', city: 'Vinhedo' }, birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515426', name: 'Bruno Turoka', email: 'brunoturolamaccariello@gmail.com', phone: '(19) 99606-8320', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515427', name: 'Caio Graciolli', email: 'caio.graciolli@gmail.com', phone: '(11) 98402-2885', plan: 'Premium', nextPayment: '04/06/2025', preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515428', name: 'Caua Gurgel', email: 'cauaeag@yahoo.com', phone: '(19) 99728-8686', plan: 'Premium', nextPayment: '18/03/2025', preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515429', name: 'Cláudio Botelho', email: 'claudiobotelho19@hotmail.com', phone: '(19) 99417-2910', plan: 'Premium', nextPayment: '22/07/2025', preferences: [], cpf: '444.695.798-82', address: { street: 'Rua Granada', neighborhood: 'Capela', number: '71', state: 'SP', city: 'Vinhedo' }, birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515430', name: 'Daniel Terra', email: 'dmterra@hotmail.com', phone: '(11) 98114-4537', plan: 'Premium', nextPayment: '12/07/2025', preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515431', name: 'Davi Panicati', email: 'davipanicatict@gmail.com', phone: '(19) 98810-4493', plan: 'Premium', nextPayment: '12/04/2025', preferences: [], cpf: '465.106.288-13', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515432', name: 'Eduardo Diniz', email: 'cediniz.adv@gmail.com', phone: '(19) 99457-6442', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515434', name: 'Eduardo Ramos', email: 'edumavileo@gmail.com', phone: '(11) 99328-8275', plan: 'Premium', nextPayment: '26/02/2025', preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515435', name: 'Eliane Barth', email: 'elianescalonbarth@gmail.com', phone: '(19) 98158-7080', plan: 'Premium', nextPayment: '15/07/2025', preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515436', name: 'Enzo Zampieri', email: 'enzo.zampieri12@gmail.com', phone: '(11) 97237-2006', plan: 'Premium', nextPayment: '23/07/2025', preferences: [], cpf: '451.961.368-00', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515438', name: 'Felipe Oliveira', email: 'felipe.brossa@gmail.com', phone: '(19) 97828-3617', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515439', name: 'Fernando Sanino', email: 'fernandosanino@gmail.com', phone: '(19) 99441-8880', plan: 'Premium', nextPayment: '23/07/2025', preferences: [], cpf: '151.580.898-09', birthDate: '02/06/1972', registrationDate: '20/03/2024' },
    { id: '515440', name: 'Frederico Antônio', email: 'tdnfred22@gmail.com', phone: '(51) 99908-2006', plan: 'Premium', nextPayment: '10/04/2025', preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515441', name: 'Gabriel Galvão', email: 'galvaovinhedo@gmail.com', phone: '(19) 99797-3120', plan: 'Premium', nextPayment: '08/07/2025', preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515442', name: 'Gabriel Leal', email: 'leal.gabriel@hotmail.com', phone: '(19) 97130-4205', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515443', name: 'Gabriel Viel', email: 'viel.gabriel10@gmail.com', phone: '(19) 99892-8324', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515444', name: 'Guilherme Fontanesi', email: '1guilhermefontanesi@gmail.com', phone: '(19) 97170-9494', plan: 'Premium', nextPayment: '19/03/2025', preferences: [], cpf: '545.727.568-05', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515445', name: 'Guilherme Regis', email: 'guilhermejregis@gmail.com', phone: '(11) 97663-6401', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515446', name: 'Henrique Galvão', email: 'henrique.galvao@hotmail.com', phone: '(19) 99663-2278', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515447', name: 'João Victor Neves Castro', email: 'joaovictorncastro@gmail.com', phone: '(19) 99799-0185', plan: 'Premium', nextPayment: '24/07/2025', preferences: [], cpf: '468.897.028-59', address: { street: 'Rua Sylvio Belmiro Edueta', neighborhood: 'Capela', number: '269', state: 'SP', city: 'Vinhedo' }, birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515448', name: 'João Diniz', email: 'joao.v.o.diniz@gmail.com', phone: '(19) 99961-2009', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515449', name: 'João Mattos', email: 'joaomattos199623@gmail.com', phone: '(19) 99761-6155', plan: 'Premium', nextPayment: '16/06/2025', preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515450', name: 'Jorge Planet', email: 'jorge.mira@gmail.com', phone: '(11) 99774-7775', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515451', name: 'Kazuo Yokobatake', email: 'kazuo.yokobatake@gmail.com', phone: '(11) 95245-8626', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515452', name: 'Leonardo Duarte', email: 'leogaspd@gmail.com', phone: '(19) 99846-9296', plan: 'Premium', nextPayment: '12/06/2025', preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515453', name: 'Leonardo Nesso', email: 'leonardo.nesso@gmail.com', phone: '(19) 98818-3553', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515454', name: 'Lucas Frugeri Umbelino', email: 'umbelinolucas.lfu@gmail.com', phone: '(11) 99999-4208', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515455', name: 'Lucas Mazzotini', email: 'lucasmazzotini@gmail.com', phone: '(19) 99254-0633', plan: 'Premium', nextPayment: '30/07/2025', preferences: [], cpf: '467.510.028-74', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515456', name: 'Marcelo da', email: 'marcelo.cicolo.s@gmail.com', phone: '(11) 97633-0499', plan: 'Premium', nextPayment: '22/11/2024', preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515457', name: 'Marcos Pinhata', email: 'marcos@pinhataimoveis.com.br', phone: '(19) 99929-8701', plan: 'Premium', nextPayment: '07/11/2024', preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515458', name: 'Marco Sudario', email: 'marcojuniorcriolo@gmail.com', phone: '(19) 99590-7202', plan: 'Premium', nextPayment: '08/05/2025', preferences: [], cpf: '487.301.558-86', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515459', name: 'Mariana Marchiori', email: 'mariana_marchiori@hotmail.com', phone: '(19) 98135-8741', plan: 'Premium', nextPayment: '30/07/2025', preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515460', name: 'Nicolas Barth', email: 'bibobas08@gmail.com', phone: '(19) 9664-0708', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515461', name: 'Oscar De Oliveira Nunes Neto', email: 'onunes281@gmail.com', phone: '(19) 99656-2878', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515462', name: 'errado', email: 'rafaelbaarros2020rf@gmail.com', phone: '(19) 98849-5615', plan: 'Premium', nextPayment: '01/03/2025', preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515463', name: 'Rafael de Arruda Camargo', email: 'rafa.camargo865@gmail.com', phone: '(19) 98364-1601', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515464', name: 'Renato Collares', email: 'renatoacollares@gmail.com', phone: '(19) 98603-2797', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515465', name: 'Renato Rossi', email: 'rossi.r@uol.com.br', phone: '(11) 96343-4104', plan: 'Premium', nextPayment: '04/07/2025', preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515466', name: 'Ricardo Andrietta Rossi', email: 'ricardorossirr@gmail.com', phone: '(16) 98232-0210', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515467', name: 'Ricardo Feraiorni', email: 'riorni2020@gmail.com', phone: '(11) 99677-8874', plan: 'Premium', nextPayment: '19/11/2024', preferences: [], cpf: '274.392.078-58', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515468', name: 'Rodrigo Garcia', email: 'rgarcia@mdxtelecom.com.br', phone: '(11) 99962-6763', plan: 'Premium', nextPayment: '29/10/2024', preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515469', name: 'Rodrigo Gastaldi', email: 'rod.gastaldi@gmail.com', phone: '(19) 98120-1333', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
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
    { id: '101', customerId: '515418', barberId: '1', serviceId: '2', date: getDay(0), time: '10:00', duration: 45, status: 'agendado' },
    { id: '102', customerId: '515419', barberId: '2', serviceId: '1', date: getDay(0), time: '11:00', duration: 30, status: 'agendado' },
    { id: '103', customerId: '515420', barberId: '1', serviceId: '2', date: getDay(1), time: '14:00', duration: 45, status: 'agendado' },
    { id: '104', customerId: '515421', barberId: '3', serviceId: '1', date: getDay(2), time: '09:00', duration: 30, status: 'agendado' },
    { id: '105', customerId: '515422', barberId: '2', serviceId: '3', date: getDay(2), time: '15:00', duration: 30, status: 'agendado' },
];
