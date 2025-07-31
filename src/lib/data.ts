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
    { id: '515470', name: 'Rodrigo Petkevicius', email: 'digo.petkevicius@hotmail.com', phone: '(19) 99579-3883', plan: 'Premium', nextPayment: '08/04/2025', preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515471', name: 'Roger Madeiro', email: 'madeiroroger@gmail.com', phone: '(11) 99698-4802', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515472', name: 'Thiago Fontes', email: 'thirosa22@gmail.com', phone: '(19) 98989-3193', plan: 'Premium', nextPayment: '08/07/2025', preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515473', name: 'Thiago Miyamoto', email: 'thiagomiyamoto@hotmail.com', phone: '(19) 99658-2053', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515474', name: 'Vinicius Costa', email: 'viniciusmatoscosta@gmail.com', phone: '(19) 98213-5031', plan: 'Premium', nextPayment: '15/07/2025', preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515476', name: 'Wesley Nascimento', email: 'wesley_westt@yahoo.com.br', phone: '(11) 98719-6654', plan: 'Premium', nextPayment: '23/07/2025', preferences: [], cpf: 'N/A', birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '515477', name: 'Zeca Mortarelli', email: 'zeca@carflax.com.br', phone: '(11) 96848-7958', plan: 'Premium', nextPayment: '26/07/2025', preferences: [], cpf: '385.803.038-42', address: { street: 'Avenida Jardim', neighborhood: 'Vista Alegre', number: '150', state: 'SP', city: 'Vinhedo' }, birthDate: '01/01/2000', registrationDate: '20/03/2024' },
    { id: '555088', name: 'Thiago Caliman', email: 'thiago_caliman@hotmail.com', phone: '(11) 98720-0415', plan: 'Premium', nextPayment: '26/07/2025', preferences: [], cpf: '222.018.948-17', birthDate: '01/01/2000', registrationDate: '08/04/2024' },
    { id: '855093', name: 'Eduardo Cashbarber', email: 'suporte@gmail.com', phone: '(41) 99759-1647', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: '079.270.289-10', birthDate: '13/09/1993', registrationDate: '15/08/2024' },
    { id: '900392', name: 'Adiel Vieira', email: 'adiel@adigus.com.br', phone: '(19) 99228-4235', plan: 'Premium', nextPayment: '22/07/2025', preferences: [], cpf: '383.905.978-02', birthDate: '17/03/1989', registrationDate: '31/08/2024' },
    { id: '900393', name: 'Adriano Oliveira', email: 'adrianodossantosdeoliveira21@gmail.com', phone: '(19) 98836-3241', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: '405.079.598-17', birthDate: '21/09/1990', registrationDate: '31/08/2024' },
    { id: '900394', name: 'Alan Mizobute', email: 'A.Mizobuti@terra.com.br', phone: '(11) 98522-7949', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: '277.603.048-70', birthDate: '13/11/1979', registrationDate: '31/08/2024' },
    { id: '900395', name: 'Alberto Panuci', email: 'Cebrianap@gmail.com', phone: '(21) 99690-8288', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: '056.308.618-16', birthDate: '29/07/1964', registrationDate: '31/08/2024' },
    { id: '900396', name: 'Alexandre Ribeiro', email: 'Alexandreffr99@gmail.com', phone: '(19) 99648-6607', plan: 'Premium', nextPayment: '30/07/2025', preferences: [], cpf: '411.693.348-14', birthDate: '25/02/1999', registrationDate: '31/08/2024' },
    { id: '900397', name: 'Allyson Nóbrega Cebrian', email: 'cebrian.allyson@gmail.com', phone: '(11) 97676-3023', plan: 'Premium', nextPayment: '10/10/2024', preferences: [], cpf: '403.512.168-12', birthDate: '10/07/1991', registrationDate: '31/08/2024' },
    { id: '900398', name: 'Alvaro Film', email: 'alvogordo@hotmail.com', phone: '(19) 99522-0101', plan: 'Premium', nextPayment: '27/02/2025', preferences: [], cpf: '383.356.648-54', birthDate: '05/12/1988', registrationDate: '31/08/2024' },
    { id: '900399', name: 'Anderson Galvao', email: 'Dolagalvao@gmail.com', phone: '(19) 99797-2276', plan: 'Premium', nextPayment: '11/04/2025', preferences: [], cpf: '150.002.748-06', birthDate: '28/02/1973', registrationDate: '31/08/2024' },
    { id: '900400', name: 'Andre Maluf Figueiredo', email: 'andremaluf@uol.com.br', phone: '(19) 99662-6163', plan: 'Premium', nextPayment: '20/11/2024', preferences: [], cpf: '157.290.158-60', birthDate: '04/02/1973', registrationDate: '31/08/2024' },
    { id: '900401', name: 'Andre Ribeiro', email: 'andreriber79@gmail.com', phone: '(19) 99124-6558', plan: 'Premium', nextPayment: '19/07/2025', preferences: [], cpf: '264.549.498-69', birthDate: '23/06/1979', registrationDate: '31/08/2024' },
    { id: '900402', name: 'André Savioli', email: 'andreluiz.savioli@gmail.com', phone: '(11) 99689-4929', plan: 'Premium', nextPayment: '25/07/2025', preferences: [], cpf: '221.878.158-11', birthDate: '28/07/1981', registrationDate: '31/08/2024' },
    { id: '900403', name: 'Andre Storino', email: 'dede870@gmail.com', phone: '(19) 99804-7050', plan: 'Premium', nextPayment: '02/04/2025', preferences: [], cpf: '496.517.728-24', birthDate: '08/09/1998', registrationDate: '31/08/2024' },
    { id: '900404', name: 'Arthur Picao dos Anjos', email: 'Regilaine@me.com', phone: '(19) 99344-9775', plan: 'Premium', nextPayment: '05/06/2025', preferences: [], cpf: '867.898.050-87', birthDate: '10/01/2013', registrationDate: '31/08/2024' },
    { id: '900405', name: 'Arilson Silva', email: 'arilson@grupoaraujoengenharia.com.br', phone: '(19) 99271-2715', plan: 'Premium', nextPayment: '19/07/2025', preferences: [], cpf: '206.289.708-11', birthDate: '06/11/1975', registrationDate: '31/08/2024' },
    { id: '900406', name: 'Arthur Riccioti', email: 'arthurgiardelli@gmail.com', phone: '(19) 99170-6774', plan: 'Premium', nextPayment: '26/07/2025', preferences: [], cpf: '580.799.358-66', birthDate: '27/01/2003', registrationDate: '31/08/2024' },
    { id: '900407', name: 'Arthur Trigueiro', email: 'Professor.trigueiros@gmail.com', phone: '(19) 98340-9888', plan: 'Premium', nextPayment: '15/07/2025', preferences: [], cpf: '219.583.588-51', birthDate: '26/09/1981', registrationDate: '31/08/2024' },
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
