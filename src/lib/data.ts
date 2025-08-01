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
    { id: '900408', name: 'Bruno Musolino', email: 'bruno@musolino.com.br', phone: '(11) 98264-6688', plan: 'Premium', nextPayment: '29/11/2024', preferences: [], cpf: '327.720.298-40', birthDate: '22/04/1984', registrationDate: '31/08/2024' },
    { id: '900409', name: 'Caiê Perez', email: 'caieperez13@gmail.com', phone: '(19) 98800-2323', plan: 'Premium', nextPayment: '30/07/2025', preferences: [], cpf: '341.558.508-50', birthDate: '12/02/1986', registrationDate: '31/08/2024' },
    { id: '900410', name: 'Caio Bracalente', email: 'caio_bracalenti@hotmail.com', phone: '(19) 98333-4734', plan: 'Premium', nextPayment: '16/07/2025', preferences: [], cpf: '358.006.148-81', birthDate: '04/07/1993', registrationDate: '31/08/2024' },
    { id: '900411', name: 'Caique Peçanha', email: 'caiquecp@outlook.com', phone: '(19) 99691-9333', plan: 'Premium', nextPayment: '30/07/2025', preferences: [], cpf: '440.712.878-02', birthDate: '20/04/1995', registrationDate: '31/08/2024' },
    { id: '900412', name: 'Carlos Eduardo', email: 'cadufavabt@gmail.com', phone: '(11) 99587-2401', plan: 'Premium', nextPayment: '20/11/2024', preferences: [], cpf: '486.228.218-03', birthDate: '24/01/2007', registrationDate: '31/08/2024' },
    { id: '900413', name: 'Carlos Silva', email: 'carlosmusicman@icloud.com', phone: '(19) 99438-3033', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: '400.078.448-08', birthDate: '20/05/1991', registrationDate: '31/08/2024' },
    { id: '900414', name: 'Cauã Battaus', email: 'cauabattaus@hotmail.com', phone: '(19) 99838-7845', plan: 'Premium', nextPayment: '02/04/2025', preferences: [], cpf: '424.462.378-78', birthDate: '16/01/2004', registrationDate: '31/08/2024' },
    { id: '900415', name: 'Cesar Steck', email: 'juniosteck123@gmail.com', phone: '(19) 99947-5006', plan: 'Premium', nextPayment: '23/10/2024', preferences: [], cpf: '369.050.658-11', birthDate: '24/05/1998', registrationDate: '31/08/2024' },
    { id: '900416', name: 'Cicero de Almeida', email: 'cicerojosecicerodealmeidaossa@gmail.com', phone: '(19) 98140-0106', plan: 'Premium', nextPayment: '09/04/2025', preferences: [], cpf: '102.109.824-89', birthDate: '20/09/2007', registrationDate: '31/08/2024' },
    { id: '900417', name: 'Cris Guelfi', email: 'cacalatas@terra.com.br', phone: '(19) 98843-1976', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: 'N/A', birthDate: '19/03/1976', registrationDate: '31/08/2024' },
    { id: '900418', name: 'Daniel Campovilla', email: 'danielcampovilla@hotmail.com', phone: '(19) 99486-5523', plan: 'Premium', nextPayment: '18/06/2025', preferences: [], cpf: '281.222.848-25', birthDate: '05/05/1979', registrationDate: '31/08/2024' },
    { id: '900419', name: 'Denis Alves Ferreira', email: 'aferreira.denis@gmail.com', phone: '(11) 97761-1786', plan: 'Premium', nextPayment: '24/07/2025', preferences: [], cpf: '015.755.100-81', birthDate: '21/02/1992', registrationDate: '31/08/2024' },
    { id: '900420', name: 'Douglas Thompson', email: 'douglasthompsonimperi@hotmail.com', phone: '(19) 99964-9190', plan: 'Premium', nextPayment: '23/05/2025', preferences: [], cpf: '546.396.078-06', birthDate: '05/03/2004', registrationDate: '31/08/2024' },
    { id: '900421', name: 'Edlar Santana', email: 'edlarsantanazf@hotmail.com', phone: '(19) 99632-3096', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: 'N/A', birthDate: '07/01/1995', registrationDate: '31/08/2024' },
    { id: '900422', name: 'Edson Brochetto', email: 'na@narepresentacoes.com.br', phone: '(19) 99603-2631', plan: 'Premium', nextPayment: '02/11/2024', preferences: [], cpf: '042.305.988-23', birthDate: '29/07/1962', registrationDate: '31/08/2024' },
    { id: '900423', name: 'Eduardo Luiz', email: 'luiseduardo.ruiz@adv.oabsp.org.br', phone: '(11) 99720-7626', plan: 'Premium', nextPayment: '19/07/2025', preferences: [], cpf: '382.582.068-85', birthDate: '01/05/1989', registrationDate: '31/08/2024' },
    { id: '900425', name: 'Eliel Soares', email: 'elielsoares.a@gmail.com', phone: '(19) 99999-3781', plan: 'Premium', nextPayment: '22/07/2025', preferences: [], cpf: '386.986.438-92', birthDate: '18/03/1991', registrationDate: '31/08/2024' },
    { id: '900426', name: 'Enzo Negrao', email: 'negraoenzo@gmail.com', phone: '(19) 99688-2054', plan: 'Premium', nextPayment: '26/02/2025', preferences: [], cpf: '445.062.638-98', birthDate: '10/11/2001', registrationDate: '31/08/2024' },
    { id: '900427', name: 'Fabio Quintao', email: 'fabioquintao@live.com', phone: '(19) 98801-8689', plan: 'Premium', nextPayment: '21/05/2025', preferences: [], cpf: '376.793.108-74', birthDate: '16/05/1990', registrationDate: '31/08/2024' },
    { id: '900428', name: 'Felipe Chaves', email: 'fechaves17@icloud.com', phone: '(19) 98921-3677', plan: 'Premium', nextPayment: '22/11/2024', preferences: [], cpf: '442.591.958-08', birthDate: '04/05/1995', registrationDate: '31/08/2024' },
    { id: '900429', name: 'Felipe Jacoto', email: 'fj@grupoix.com.br', phone: '(11) 94779-3980', plan: 'Premium', nextPayment: '25/07/2025', preferences: [], cpf: '378.886.408-77', birthDate: '02/02/1990', registrationDate: '31/08/2024' },
    { id: '900430', name: 'Felipe Lima', email: 'fe_ads_93@hotmail.com', phone: '(11) 99617-4730', plan: 'Premium', nextPayment: '17/07/2025', preferences: [], cpf: '397.103.118-83', birthDate: '03/09/1993', registrationDate: '31/08/2024' },
    { id: '900431', name: 'Felipe Marques', email: 'Fl.marques@yahoo.com', phone: '(19) 99925-6620', plan: 'Premium', nextPayment: '24/07/2025', preferences: [], cpf: '335.002.088-78', birthDate: '05/05/1988', registrationDate: '31/08/2024' },
    { id: '900432', name: 'Felipe Wolff', email: 'felipewbecker@hotmail.com', phone: '(19) 99410-2112', plan: 'Premium', nextPayment: '06/06/2025', preferences: [], cpf: '481.917.848-23', birthDate: '11/01/1996', registrationDate: '31/08/2024' },
    { id: '900433', name: 'Fernando Ferraz', email: 'fernandofontesferraz@gmail.com', phone: '(19) 99409-2349', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: '433.907.568-09', birthDate: '07/05/1994', registrationDate: '31/08/2024' },
    { id: '900434', name: 'Fernando Henrique', email: 'fh24112007@gmail.com', phone: '(19) 98987-4892', plan: 'Premium', nextPayment: '29/11/2024', preferences: [], cpf: '482.476.538-26', birthDate: '24/11/2007', registrationDate: '31/08/2024' },
    { id: '900435', name: 'Fernando Novaes', email: 'iamfernandonovaes@gmail.com', phone: '(19) 98161-7733', plan: 'Premium', nextPayment: '08/07/2025', preferences: [], cpf: '427.536.848-71', birthDate: '07/02/2000', registrationDate: '31/08/2024' },
    { id: '900436', name: 'Gabriel De Menezes', email: 'bibielbarros@gmail.com', phone: '(19) 99841-8001', plan: 'Premium', nextPayment: '03/07/2025', preferences: [], cpf: '527.167.428-20', birthDate: '10/01/2009', registrationDate: '31/08/2024' },
    { id: '900437', name: 'Gabriel Hepp', email: 'gabrielhepp014@gmail.com', phone: '(11) 97175-7739', plan: 'Premium', nextPayment: '03/05/2025', preferences: [], cpf: '086.963.614-66', birthDate: '11/10/2004', registrationDate: '31/08/2024' },
    { id: '900438', name: 'Gabriel Sanino', email: 'gabrielsanino01@gmail.com', phone: '(19) 98837-3051', plan: 'Premium', nextPayment: '24/07/2025', preferences: [], cpf: '513.777.898-29', birthDate: '14/07/2005', registrationDate: '31/08/2024' },
    { id: '900439', name: 'Gabriel Santos', email: 'vcap98@yahoo.com.br', phone: '(19) 99909-6101', plan: 'Premium', nextPayment: '23/07/2025', preferences: [], cpf: '470.017.078-64', birthDate: '09/04/1998', registrationDate: '31/08/2024' },
    { id: '900440', name: 'Gabriel Soldera', email: 'Solderag071@gmail.com', phone: '(19) 99968-0206', plan: 'Premium', nextPayment: '26/07/2025', preferences: [], cpf: '549.047.458-09', birthDate: '02/06/2010', registrationDate: '31/08/2024' },
    { id: '900441', name: 'Gabriel Turola', email: 'gacasilhas@gmail.com', phone: '(19) 97111-4068', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: '545.767.808-32', birthDate: '26/05/2006', registrationDate: '31/08/2024' },
    { id: '900442', name: 'George nussallah', email: 'Gnussallah@gmail.com', phone: '(19) 99903-0206', plan: 'Premium', nextPayment: '25/07/2025', preferences: [], cpf: '454.479.788-82', birthDate: '02/06/1998', registrationDate: '31/08/2024' },
    { id: '900443', name: 'Gian Lucca', email: 'gianlucca.luciano@gmail.com', phone: '(19) 99502-9292', plan: 'Premium', nextPayment: '11/07/2025', preferences: [], cpf: '526.194.988-21', birthDate: '20/01/2005', registrationDate: '31/08/2024' },
    { id: '900444', name: 'Gian Piero', email: 'gianpieromb@gmail.com', phone: '(11) 91703-4065', plan: 'Premium', nextPayment: '30/07/2025', preferences: [], cpf: '456.817.728-61', birthDate: '01/12/2006', registrationDate: '31/08/2024' },
    { id: '900445', name: 'Guilherme Maineti de Andrade', email: 'guimaineti.andrade@gmail.com', phone: '(19) 99153-8899', plan: 'Premium', nextPayment: '25/07/2025', preferences: [], cpf: '418.902.548-86', birthDate: '18/06/1993', registrationDate: '31/08/2024' },
    { id: '900446', name: 'Guilherme Oliveira', email: 'Guilherme.h.o48@gmail.com', phone: '(19) 97116-5289', plan: 'Premium', nextPayment: '30/04/2025', preferences: [], cpf: '462.782.948-50', birthDate: '15/02/1998', registrationDate: '31/08/2024' },
    { id: '900447', name: 'Gustavo Bettini', email: 'gustavo_bettini@yahoo.com', phone: '(19) 99252-1015', plan: 'Premium', nextPayment: '27/03/2025', preferences: [], cpf: '399.984.188-52', birthDate: '12/07/2007', registrationDate: '31/08/2024' },
    { id: '900449', name: 'Gustavo Busani', email: 'gubusani@gmail.com', phone: '(19) 99126-5905', plan: 'Premium', nextPayment: '01/07/2025', preferences: [], cpf: '513.206.628-38', birthDate: '05/11/2004', registrationDate: '31/08/2024' },
    { id: '900450', name: 'Gustavo Correa', email: 'Gustavo.bordin.correa@gmail.com', phone: '(19) 99249-3080', plan: 'Premium', nextPayment: '05/07/2025', preferences: [], cpf: '527.744.438-65', birthDate: '10/01/2006', registrationDate: '31/08/2024' },
    { id: '900451', name: 'Gustavo Cuchi', email: 'gustavocuchi@gmail.com', phone: '(19) 99271-8006', plan: 'Premium', nextPayment: '29/07/2025', preferences: [], cpf: '403.519.538-33', birthDate: '31/01/1992', registrationDate: '31/08/2024' },
    { id: '900452', name: 'Gustavo Pires', email: 'gustavopires157@gmail.com', phone: '(19) 98246-6911', plan: 'Premium', nextPayment: '19/03/2025', preferences: [], cpf: '434.022.698-05', birthDate: '16/11/1993', registrationDate: '31/08/2024' },
    { id: '900453', name: 'Hallisson Tordin', email: 'halisson.tordin@gmail.com', phone: '(19) 97409-2172', plan: 'Premium', nextPayment: '24/07/2025', preferences: [], cpf: '271.448.888-97', birthDate: '22/06/1977', registrationDate: '31/08/2024' },
    { id: '900454', name: 'Haron Passarelli', email: 'haronpassarelli@hotmail.com', phone: '(19) 97403-1955', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: '225.340.928-63', birthDate: '29/07/1984', registrationDate: '31/08/2024' },
    { id: '900455', name: 'Henrique Borguezan Quirino', email: 'aborguezan@gmail.com', phone: '(11) 98949-1625', plan: 'Premium', nextPayment: '29/07/2025', preferences: [], cpf: '477.614.868-40', birthDate: '15/03/2013', registrationDate: '31/08/2024' },
    { id: '900456', name: 'Henrique Sotello de Oliveira', email: 'heniquesotello4@gmail.com', phone: '(11) 97137-5818', plan: 'Premium', nextPayment: '11/07/2025', preferences: [], cpf: '433.659.858-40', address: { street: 'Rua João Ferragut', neighborhood: 'Pinheirinho', number: '216', state: 'SP', city: 'Vinhedo' }, birthDate: '04/04/1994', registrationDate: '31/08/2024' },
    { id: '900457', name: 'Isaac Freitas', email: 'isaacfreitasg@gmail.com', phone: '(19) 93300-5143', plan: 'Premium', nextPayment: '04/10/2024', preferences: [], cpf: '134.640.486-08', birthDate: '11/01/2009', registrationDate: '31/08/2024' },
    { id: '900458', name: 'Ivan Franco', email: 'contato@ivanfranco.com.br', phone: '(19) 99483-6186', plan: 'Premium', nextPayment: '23/07/2025', preferences: [], cpf: '345.412.658-42', birthDate: '23/10/1985', registrationDate: '31/08/2024' },
    { id: '900459', name: 'Jair Antunes', email: 'sj@apmp.com.br', phone: '(11) 99139-7929', plan: 'Premium', nextPayment: '19/11/2024', preferences: [], cpf: '023.110.278-08', birthDate: '22/06/1964', registrationDate: '31/08/2024' },
    { id: '900460', name: 'Joabson Ferreira', email: 'joabsono@gmail.com', phone: '(19) 99228-4492', plan: 'Premium', nextPayment: '26/07/2025', preferences: [], cpf: '040.027.555-41', birthDate: '02/06/1990', registrationDate: '31/08/2024' },
    { id: '900461', name: 'Joao Fetter', email: 'joao.fa01@gmail.com', phone: '(19) 98382-0229', plan: 'Premium', nextPayment: '19/07/2025', preferences: [], cpf: '443.821.278-23', birthDate: '06/09/2001', registrationDate: '31/08/2024' },
    { id: '900462', name: 'João Pedro Carvalho', email: 'joaoplopes64@gmail.com', phone: '(11) 96924-4823', plan: 'Premium', nextPayment: '25/04/2025', preferences: [], cpf: '523.686.878-58', address: { street: 'Rua João Ferragut', neighborhood: 'Pinheirinho', number: '85', state: 'SP', city: 'Vinhedo' }, birthDate: '13/05/2004', registrationDate: '31/08/2024' },
    { id: '900463', name: 'João Pedro Emerim Nunes', email: 'Joaopedro@arpi.com.br', phone: '(54) 99946-6150', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: 'N/A', birthDate: '17/02/2000', registrationDate: '31/08/2024' },
    { id: '900464', name: 'Joao Quirino', email: 'Jffquirino@gmail.com', phone: '(11) 99565-3305', plan: 'Premium', nextPayment: '26/07/2025', preferences: [], cpf: '067.513.128-65', birthDate: '22/10/1972', registrationDate: '31/08/2024' },
    { id: '900465', name: 'Jose Alvaro Beltranelli', email: 'signocomunicacao@uol.com.br', phone: '(19) 99762-4216', plan: 'Premium', nextPayment: '03/04/2025', preferences: [], cpf: '155.754.478-63', birthDate: '01/05/1969', registrationDate: '31/08/2024' },
    { id: '900466', name: 'Juliano Rodrigues', email: 'worldmusic.conservatorio@gmail.com', phone: '(19) 97143-9105', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: '253.578.898-56', birthDate: '25/10/1976', registrationDate: '31/08/2024' },
    { id: '900467', name: 'Kadu Delgado', email: 'kadelgado@uol.com.br', phone: '(19) 99908-7511', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: '053.050.798-61', birthDate: '11/05/1963', registrationDate: '31/08/2024' },
    { id: '900468', name: 'Karen Perez Areias', email: 'kasolimeo@gmail.com', phone: '(19) 99116-1131', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: '253.581.378-58', birthDate: '26/04/1976', registrationDate: '31/08/2024' },
    { id: '900469', name: 'Leonardo Botelho', email: 'Leonardobotelho052005@gmail.com', phone: '(19) 99348-6469', plan: 'Premium', nextPayment: '10/04/2025', preferences: [], cpf: '541.916.748-46', birthDate: '04/05/2005', registrationDate: '31/08/2024' },
    { id: '900470', name: 'Leonardo De luca', email: 'leonardolangedeluca@gmai.com', phone: '(11) 97762-7108', plan: 'Premium', nextPayment: '11/04/2025', preferences: [], cpf: '545.671.268-74', birthDate: '28/10/2006', registrationDate: '31/08/2024' },
    { id: '900471', name: 'Leonardo Floriano', email: 'leozera.floriano@gmail.com', phone: '(19) 97420-2568', plan: 'Premium', nextPayment: '02/10/2024', preferences: [], cpf: '484.588.558-10', birthDate: '05/10/2004', registrationDate: '31/08/2024' },
    { id: '900472', name: 'Lorenzo Toscani', email: 'Lorenzogtoscani@gmail.com', phone: '(11) 97083-2255', plan: 'Premium', nextPayment: '30/11/2024', preferences: [], cpf: '458.977.248-57', birthDate: '27/03/2006', registrationDate: '31/08/2024' },
    { id: '900473', name: 'Lucas Lima', email: 'lucaslimabeach@icloud.com', phone: '(11) 95779-4344', plan: 'Premium', nextPayment: '29/05/2025', preferences: [], cpf: '567.137.198-80', birthDate: '08/07/2006', registrationDate: '31/08/2024' },
    { id: '900474', name: 'Lucas Mocco', email: 'lucasjmoco@gmail.com', phone: '(19) 99945-7992', plan: 'Premium', nextPayment: '03/07/2025', preferences: [], cpf: '424.133.608-67', birthDate: '28/08/2001', registrationDate: '31/08/2024' },
    { id: '900475', name: 'Lucas Rodrigues', email: 'lucas.rodrigues260809@gmail.com', phone: '(11) 97017-4506', plan: 'Premium', nextPayment: '09/11/2024', preferences: [], cpf: '550.717.638-85', birthDate: '26/08/2009', registrationDate: '31/08/2024' },
    { id: '900476', name: 'Lucas Soldera', email: 'Lucassenasfilho@gmail.com', phone: '(19) 99750-2705', plan: 'Premium', nextPayment: '06/05/2025', preferences: [], cpf: 'N/A', birthDate: '27/07/2011', registrationDate: '31/08/2024' },
    { id: '900477', name: 'Lucca Pezzato', email: 'pezzatolucca0@gmail.com', phone: '(11) 97474-9009', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: '536.524.908-94', birthDate: '07/11/2005', registrationDate: '31/08/2024' },
    { id: '900478', name: 'Luccas Facchini Poletto', email: 'lukafacchini@hotmail.com', phone: '(19) 99086-3111', plan: 'Premium', nextPayment: '26/05/2025', preferences: [], cpf: '396.081.578-62', birthDate: '15/11/1989', registrationDate: '31/08/2024' },
    { id: '900479', name: 'Luis Adriano', email: 'luisadriano.72@gmail.com', phone: '(19) 99105-1789', plan: 'Premium', nextPayment: '29/07/2025', preferences: [], cpf: '120.617.298-35', address: { street: 'Alameda Niagara', neighborhood: 'Pinheirinho', number: '247', state: 'SP', city: 'Vinhedo' }, birthDate: '10/09/1972', registrationDate: '31/08/2024' },
    { id: '900480', name: 'Luis Carlos Ruiz', email: 'lucaruiz@uol.com.br', phone: '(19) 99975-8527', plan: 'Premium', nextPayment: '26/07/2025', preferences: [], cpf: '329.704.958-80', birthDate: '01/03/1986', registrationDate: '31/08/2024' },
    { id: '900481', name: 'Luis Matias', email: 'matias.luis@live.com', phone: '(11) 98679-7979', plan: 'Premium', nextPayment: '25/07/2025', preferences: [], cpf: '079.784.798-70', birthDate: '11/09/1974', registrationDate: '31/08/2024' },
    { id: '900482', name: 'Marcelo Bueno', email: 'marcelobueno511@gmail.com', phone: '(19) 97157-6166', plan: 'Premium', nextPayment: '30/07/2025', preferences: [], cpf: '283.355.218-16', birthDate: '10/06/1978', registrationDate: '31/08/2024' },
    { id: '900483', name: 'Marcelo Da Silva', email: 'marcelocs.projec@gmail.com', phone: '(11) 97633-0499', plan: 'Premium', nextPayment: '18/07/2025', preferences: [], cpf: '400.778.658-55', birthDate: '21/02/1995', registrationDate: '31/08/2024' },
    { id: '900484', name: 'Marcelo de Jesus', email: 'marcelojg@gmail.com', phone: '(19) 98408-8833', plan: 'Premium', nextPayment: '24/07/2025', preferences: [], cpf: '218.744.078-86', birthDate: '11/03/1980', registrationDate: '31/08/2024' },
    { id: '900485', name: 'Mateus Cardoso', email: 'mateus_crd@gmail.com', phone: '(19) 99551-8410', plan: 'Premium', nextPayment: '19/04/2025', preferences: [], cpf: '463.373.108-45', birthDate: '07/05/1998', registrationDate: '31/08/2024' },
    { id: '900486', name: 'Mauricio Avance', email: 'mauricioavance@icloud.com', phone: '(19) 99399-7168', plan: 'Premium', nextPayment: '26/07/2025', preferences: [], cpf: '461.968.568-20', birthDate: '30/09/1996', registrationDate: '31/08/2024' },
    { id: '900487', name: 'Mauricio Zilioli Delgado', email: 'mauriciozilioli@gmail.com', phone: '(19) 99154-8409', plan: 'Premium', nextPayment: '24/07/2025', preferences: [], cpf: '383.607.838-45', birthDate: '01/01/2000', registrationDate: '31/08/2024' },
    { id: '900488', name: 'Miguel Figueiredo de Paula', email: 'miguelfigueiredodepaula@gmail.com', phone: '(19) 99174-5800', plan: 'Nenhum', nextPayment: 'N/A', preferences: [], cpf: '559.311.328-99', birthDate: '13/03/2013', registrationDate: '31/08/2024' },
    { id: '900489', name: 'Nilson Junior', email: 'nferjunior@gmail.com', phone: '(19) 99373-3935', plan: 'Premium', nextPayment: '29/04/2025', preferences: [], cpf: '037.363.807-80', birthDate: '09/06/1974', registrationDate: '31/08/2024' },
    { id: '900490', name: 'Octavio Rocha', email: 'Octaviocrocha08@gmail.com', phone: '(19) 99830-4448', plan: 'Premium', nextPayment: '01/04/2025', preferences: [], cpf: '486.068.068-54', birthDate: '23/05/2008', registrationDate: '31/08/2024' },
    { id: '900491', name: 'Otávio Augusto Sechin', email: 'otavio_sechin@hotmail.com', phone: '(19) 98734-8407', plan: 'Nenhum', nextPayment: 'N/A', preferences: [], cpf: '314.683.168-69', birthDate: '17/03/1983', registrationDate: '31/08/2024' },
    { id: '900492', name: 'Otavio Ricciotti', email: 'otavioricciotti@gmail.com', phone: '(19) 98271-3074', plan: 'Premium', nextPayment: '19/07/2025', preferences: [], cpf: '485.465.618-26', birthDate: '23/01/1999', registrationDate: '31/08/2024' },
    { id: '900493', name: 'Paulo Victor Gallo', email: 'paulovictorgallo@gmail.com', phone: '(19) 99949-1120', plan: 'Premium', nextPayment: '20/06/2025', preferences: [], cpf: '121.820.736-12', birthDate: '17/02/1998', registrationDate: '31/08/2024' },
    { id: '900494', name: 'Pedro Figueiredo de Paula', email: 'pedrofigueiredodepaula@gmail.com', phone: '(19) 98973-3170', plan: 'Nenhum', nextPayment: 'N/A', preferences: [], cpf: '558.981.158-97', birthDate: '13/10/2018', registrationDate: '31/08/2024' },
    { id: '900495', name: 'Pedro Marchiori Rodrigues', email: 'pedromarchiori06@gmail.com', phone: '(19) 99526-9753', plan: 'Premium', nextPayment: '12/04/2025', preferences: [], cpf: '478.037.218-69', birthDate: '27/12/2006', registrationDate: '31/08/2024' },
    { id: '900496', name: 'Pedro Viel Gogolla', email: 'pedrogogolla@uol.com.br', phone: '(19) 99218-6376', plan: 'Premium', nextPayment: '24/07/2025', preferences: [], cpf: '417.434.118-47', birthDate: '12/12/1996', registrationDate: '31/08/2024' },
    { id: '900497', name: 'Percival Lucena', email: 'plucena@gmail.com', phone: '(19) 99881-0741', plan: 'Nenhum', nextPayment: 'N/A', preferences: [], cpf: '270.552.528-90', birthDate: '02/04/1978', registrationDate: '31/08/2024' },
    { id: '900498', name: 'Rafael Ohara', email: 'rafa_ohara66@hotmail.com', phone: '(19) 99921-5216', plan: 'Premium', nextPayment: '12/04/2025', preferences: [], cpf: '360.353.638-06', birthDate: '27/08/1986', registrationDate: '31/08/2024' },
    { id: '900499', name: 'Rafael Belisario', email: 'rafael@kronotec.com.br', phone: '(19) 99190-7050', plan: 'Nenhum', nextPayment: 'N/A', preferences: [], cpf: '220.277.228-66', birthDate: '03/09/1982', registrationDate: '31/08/2024' },
    { id: '900500', name: 'Rafael Gaudenci', email: 'Rafael.gaudenci@gmail.com', phone: '(19) 99188-3624', plan: 'Premium', nextPayment: '29/07/2025', preferences: [], cpf: '338.150.528-90', birthDate: '21/01/1986', registrationDate: '31/08/2024' },
    { id: '900501', name: 'Rafael Honorato', email: 'honoratorafael65@gmail.com', phone: '(19) 99200-9428', plan: 'Premium', nextPayment: '04/03/2025', preferences: [], cpf: '507.594.608-92', birthDate: '11/10/2001', registrationDate: '31/08/2024' },
    { id: '900502', name: 'Rafael Humberg', email: 'rafael.humberg@hotmail.com', phone: '(19) 99611-3797', plan: 'Premium', nextPayment: '29/03/2025', preferences: [], cpf: '405.226.178-08', birthDate: '06/12/1997', registrationDate: '31/08/2024' },
    { id: '900503', name: 'Rafael Ricoldi', email: 'rafaelrs.eng@gmail.com', phone: '(19) 98821-6935', plan: 'Premium', nextPayment: '07/06/2025', preferences: [], cpf: '375.960.118-96', birthDate: '30/06/1989', registrationDate: '31/08/2024' },
    { id: '900504', name: 'Rafael Barros', email: 'rafaelbarros2020rf@gmail.com', phone: '(19) 98849-5615', plan: 'Premium', nextPayment: '12/04/2025', preferences: [], cpf: '626.326.273-70', address: { street: 'Rua Minas Gerais', neighborhood: 'Santa Rosa', number: '160', state: 'SP', city: 'Vinhedo' }, birthDate: '09/03/1995', registrationDate: '31/08/2024' },
    { id: '900505', name: 'Raphael Guerra', email: 'RLguerra@vorne.com.br', phone: '(11) 97988-2287', plan: 'Premium', nextPayment: '25/07/2025', preferences: [], cpf: '316.641.368-51', birthDate: '13/05/1983', registrationDate: '31/08/2024' },
    { id: '900506', name: 'Renato Honorato', email: 'Honorato.renato@hotmail.com', phone: '(11) 97613-4778', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: '164.212.538-57', birthDate: '18/11/1972', registrationDate: '31/08/2024' },
    { id: '900507', name: 'Ricardo Mori', email: 'ricabtc19@gmail.com', phone: '(19) 98139-0499', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: 'N/A', birthDate: '25/11/1981', registrationDate: '31/08/2024' },
    { id: '900508', name: 'Rodrigo Lima', email: 'rodrigolimabtc@gmail.com', phone: '(19) 99419-4932', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: '300.140.638-08', birthDate: '23/08/1981', registrationDate: '31/08/2024' },
    { id: '900509', name: 'Rodrigo Rotella', email: 'cr.rotella@uol.com.br', phone: '(19) 98126-2993', plan: 'Premium', nextPayment: '25/07/2025', preferences: [], cpf: '277.448.948-20', birthDate: '28/07/1978', registrationDate: '31/08/2024' },
    { id: '900510', name: 'Tadeu H. De Oliveira', email: 'tadeu.henrique2010@gmail.com', phone: '(19) 99782-5182', plan: 'Premium', nextPayment: '24/07/2025', preferences: [], cpf: '407.445.438-60', birthDate: '02/06/1990', registrationDate: '31/08/2024' },
    { id: '900511', name: 'Pedro Fetter', email: 'plfetter@gmail.com', phone: '(19) 97409-1868', plan: 'Premium', nextPayment: '09/05/2025', preferences: [], cpf: '172.862.488-63', birthDate: '06/06/1981', registrationDate: '31/08/2024' },
    { id: '900512', name: 'Thiago Buchi', email: 'Tbuchi.nascimento@gmail.com', phone: '(11) 96075-7529', plan: 'Premium', nextPayment: '30/11/2024', preferences: [], cpf: '327.176.598-70', birthDate: '07/08/1985', registrationDate: '31/08/2024' },
    { id: '900513', name: 'Thiago Latino', email: 'thiago.santos@iwsoftware.com.br', phone: '(11) 96446-0048', plan: 'Premium', nextPayment: '25/07/2025', preferences: [], cpf: '369.506.808-64', address: { street: 'Rua Arnaldo Roque Brisque', neighborhood: 'Vista Alegre', number: '251', state: 'SP', city: 'Vinhedo' }, birthDate: '29/05/1988', registrationDate: '31/08/2024' },
    { id: '900514', name: 'Thiago Serafim', email: 'trseraphim@gmail.com', phone: '(19) 99772-8066', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: '286.899.218-85', birthDate: '07/07/1980', registrationDate: '31/08/2024' },
    { id: '900515', name: 'Victor Bossi', email: 'Victorbossi1993@gmail.com', phone: '(19) 99680-1871', plan: 'Premium', nextPayment: '08/07/2025', preferences: [], cpf: '432.024.888-05', birthDate: '16/07/1993', registrationDate: '31/08/2024' },
    { id: '900516', name: 'Victor Medina', email: 'victormedina_s@hotmail.com', phone: '(19) 98251-1786', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: '440.229.038-48', birthDate: '27/12/1993', registrationDate: '31/08/2024' },
    { id: '900517', name: 'Vinicius Raio', email: 'viniciusraio88@gmail.com', phone: '(11) 93444-0374', plan: 'Premium', nextPayment: '10/10/2024', preferences: [], cpf: '547.927.528-33', birthDate: '30/06/2006', registrationDate: '31/08/2024' },
    { id: '900518', name: 'William Borges', email: 'contaswb@gmail.com', phone: '(19) 99625-8006', plan: 'Nenhum', nextPayment: null, preferences: [], cpf: '403.308.068-66', birthDate: '16/05/1992', registrationDate: '31/08/2024' },
    { id: '900519', name: 'Wladimir Novaes', email: 'novasfernandes@gmail.com', phone: '(19) 98161-7711', plan: 'Premium', nextPayment: '03/10/2024', preferences: [], cpf: '082.372.118-39', birthDate: '21/07/1965', registrationDate: '31/08/2024' },
    { id: '945562', name: 'Lucas Renna', email: 'lucasfelixdacostarenna@gmail.com', phone: '(19) 99959-0066', plan: 'Premium', nextPayment: '25/07/2025', preferences: [], cpf: '420.172.228-79', birthDate: '10/08/1993', registrationDate: '13/09/2024' },
    { id: '992588', name: 'Calo Tizeu', email: 'calo_tizeu@hotmail.com', phone: '(19) 99355-1463', plan: 'Premium', nextPayment: '10/04/2025', preferences: [], cpf: '345.252.648-88', birthDate: '28/07/1986', registrationDate: '01/10/2024' },
    { id: '993226', name: 'Gilmar Malveiro Garcia', email: 'gilfielgarcia@gmail.com', phone: '(19) 98324-5788', plan: 'Premium', nextPayment: '12/04/2025', preferences: [], cpf: '216.668.918-35', birthDate: '29/01/1979', registrationDate: '01/10/2024' },
    { id: '993895', name: 'Rodrigo Pinto', email: 'willianasantosbarbosa@yahoo.com.br', phone: '(11) 98308-0902', plan: 'Premium', nextPayment: '22/07/2025', preferences: [], cpf: 'N/A', birthDate: '09/05/1978', registrationDate: '01/10/2024' },
    { id: '993917', name: 'Vinicius Moura', email: 'vinivasconcelosmoura@gmail.com', phone: '(11) 98868-3574', plan: 'Premium', nextPayment: '08/03/2025', preferences: [], cpf: '518.881.158-82', birthDate: '05/08/2007', registrationDate: '01/10/2024' },
    { id: '993973', name: 'Ivo Baer', email: 'caltelesporadico@gmail.com', phone: '(19) 98422-5151', plan: 'Premium', nextPayment: '01/07/2025', preferences: [], cpf: 'N/A', birthDate: '21/08/1960', registrationDate: '01/10/2024' },
    { id: '994033', name: 'Renan Lucas', email: 'renanborges.aguiar@hotmail.com', phone: '(19) 99972-5862', plan: 'Premium', nextPayment: '29/10/2024', preferences: [], cpf: 'N/A', birthDate: '20/06/2002', registrationDate: '01/10/2024' },
    { id: '994064', name: 'Marcelo Dan Ayesh', email: 'ligiadan@hotmail.com', phone: '(11) 97355-1785', plan: 'Premium', nextPayment: '01/07/2025', preferences: [], cpf: 'N/A', birthDate: '10/11/2011', registrationDate: '01/10/2024' },
    { id: '994088', name: 'Paulo André Jose da Silva', email: 'pauloandredsn@gmail.com', phone: '(19) 98368-5382', plan: 'Premium', nextPayment: '30/11/2024', preferences: [], cpf: '567.662.728-05', address: { street: 'Rua Olívio Tomé', neighborhood: 'Santa Claudina', number: '256', state: 'SP', city: 'Vinhedo' }, birthDate: '25/11/2006', registrationDate: '01/10/2024' },
    { id: '994098', name: 'Caio Vasconcelos de Moura', email: 'szcaio971@gmail.com', phone: '(11) 98850-5918', plan: 'Premium', nextPayment: '12/11/2024', preferences: [], cpf: '518.881.948-12', birthDate: '13/11/2009', registrationDate: '01/10/2024' },
    { id: '994501', name: 'Breno Batistuzo Garcia', email: 'brenobgarcia@gmail.com', phone: '(11) 99933-2007', plan: 'Premium', nextPayment: '24/07/2025', preferences: [], cpf: 'N/A', birthDate: '26/06/2007', registrationDate: '01/10/2024' },
    { id: '994622', name: 'Rafael Magalhaes', email: 'magalhaesraffael@hotmail.com', phone: '(19) 98119-2909', plan: 'Premium', nextPayment: '22/11/2024', preferences: [], cpf: '448.757.068-98', birthDate: '09/07/1996', registrationDate: '01/10/2024' },
    { id: '994736', name: 'Bruno galle', email: 'Bgalle@hotmail.com', phone: '(19) 98838-0007', plan: 'Premium', nextPayment: '19/07/2025', preferences: [], cpf: '329.155.898-79', birthDate: '13/12/1985', registrationDate: '01/10/2024' },
    { id: '994759', name: 'Gabriel Botelho', email: 'gabrielbotelho03092007@gmail.com', phone: '(19) 98419-1229', plan: 'Premium', nextPayment: '16/10/2024', preferences: [], cpf: '541.917.038-89', birthDate: '03/09/2007', registrationDate: '01/10/2024' },
    { id: '994935', name: 'Lucas Agentilho', email: 'lucaslgb@hotmail.com', phone: '(19) 98225-1047', plan: 'Premium', nextPayment: '23/06/2025', preferences: [], cpf: 'N/A', birthDate: '24/06/1989', registrationDate: '01/10/2024' },
    { id: '994953', name: 'Cauã Brandon Ferreira', email: 'Cauaferreira.b@icloud.com', phone: '(19) 99855-5298', plan: 'Premium', nextPayment: '17/04/2025', preferences: [], cpf: 'N/A', birthDate: '20/04/2008', registrationDate: '01/10/2024' },
    { id: '996178', name: 'Antonio', email: 'antonio@tascin.com', phone: '(11) 98565-1087', plan: 'Premium', nextPayment: '02/10/2024', preferences: [], cpf: 'N/A', birthDate: '24/01/1988', registrationDate: '02/10/2024' },
    { id: '996447', name: 'Rafael Serrano', email: 'rfaserrano@gmail.com', phone: '(19) 98300-0923', plan: 'Premium', nextPayment: '23/04/2025', preferences: [], cpf: '387.012.618-35', birthDate: '02/08/1989', registrationDate: '02/10/2024' },
    { id: '996485', name: 'Giovani Chiachia', email: 'giovanichiachia@gmail.com', phone: '(19) 99947-0480', plan: 'Premium', nextPayment: '14/06/2025', preferences: [], cpf: 'N/A', birthDate: '05/04/1981', registrationDate: '02/10/2024' },
    { id: '996532', name: 'André Procópio Sales', email: 'sales.p.andre@gmail.com', phone: '(19) 99203-1362', plan: 'Premium', nextPayment: null, preferences: [], cpf: '368.519.888-28', birthDate: '08/07/1991', registrationDate: '02/10/2024' },
    { id: '996543', name: 'Edmundo Manzini de Souza Junior', email: 'edmundo_manzini.souza_jr@daimlertruck.com', phone: '(19) 99206-9477', plan: 'Premium', nextPayment: '28/11/2024', preferences: [], cpf: '112.528.418-84', birthDate: '04/01/1968', registrationDate: '02/10/2024' },
    { id: '996627', name: 'Luis Guilherme', email: 'luisguilhermeorg@gmail.com', phone: '(19) 99133-6791', plan: 'Premium', nextPayment: '17/07/2025', preferences: [], cpf: '394.039.838-17', birthDate: '29/09/1998', registrationDate: '02/10/2024' },
    { id: '996694', name: 'Yasser Neder', email: 'nederyasser@gmail.com', phone: '(19) 98445-8439', plan: 'Premium', nextPayment: '28/11/2024', preferences: [], cpf: '020.943.516-02', birthDate: '09/04/2006', registrationDate: '02/10/2024' },
    { id: '996843', name: 'Luis Gustavo Silva', email: 'lguss.lg@gmail.com', phone: '(19) 99787-1663', plan: 'Premium', nextPayment: '03/05/2025', preferences: [], cpf: 'N/A', birthDate: '15/01/2001', registrationDate: '02/10/2024' },
    { id: '996899', name: 'Fabio Tarquini', email: 'fabiotarquini@indubras.com.br', phone: '(11) 98193-2358', plan: 'Premium', nextPayment: '17/07/2025', preferences: [], cpf: 'N/A', birthDate: '21/10/2000', registrationDate: '02/10/2024' },
    { id: '996935', name: 'Thiago Ajuz', email: 'thiagooajuz@gmail.com', phone: '(11) 94729-5023', plan: 'Premium', nextPayment: '25/07/2025', preferences: [], cpf: '010.076.669-27', birthDate: '21/10/1980', registrationDate: '02/10/2024' },
    { id: '997128', name: 'Eduardo Monaco', email: 'dumonaco@gmail.com', phone: '(11) 97996-3131', plan: 'Premium', nextPayment: '26/07/2025', preferences: [], cpf: '116.793.548-92', birthDate: '31/08/1963', registrationDate: '02/10/2024' },
    { id: '997143', name: 'Gabriel Darruspe', email: 'gabrieldarruspe@gmail.com', phone: '(11) 96437-2194', plan: 'Premium', nextPayment: '28/11/2024', preferences: [], cpf: 'N/A', birthDate: '04/10/1991', registrationDate: '02/10/2024' },
    { id: '997195', name: 'O Cartel - Esporádico', email: 'admcartel42@gmail.com', phone: '(55) 19971-5577', plan: 'Premium', nextPayment: '29/07/2025', preferences: [], cpf: 'N/A', birthDate: '02/10/2000', registrationDate: '02/10/2024' },
    { id: '998099', name: 'Guillermo Vollpilloret', email: 'guigolloret1@gmail.com', phone: '(11) 91115-9240', plan: 'Premium', nextPayment: '03/06/2025', preferences: [], cpf: 'N/A', birthDate: '13/02/2012', registrationDate: '02/10/2024' },
    { id: '998206', name: 'Renan Jacoto', email: 'rj@grupoix.com.br', phone: '(19) 97404-6272', plan: 'Premium', nextPayment: '29/07/2025', preferences: [], cpf: '371.842.548-30', birthDate: '19/11/1986', registrationDate: '02/10/2024' },
    { id: '999522', name: 'Emerck Oliveira', email: 'emerck.oliveira18@gmail.com', phone: '(19) 98724-4796', plan: 'Premium', nextPayment: '05/11/2024', preferences: [], cpf: '487.820.378-17', birthDate: '01/03/2000', registrationDate: '03/10/2024' },
    { id: '999545', name: 'Rafael Assis', email: 'rfassis@icloud.com', phone: '(11) 97500-0353', plan: 'Premium', nextPayment: '26/07/2025', preferences: [], cpf: '331.349.948-10', birthDate: '03/10/2000', registrationDate: '03/10/2024' },
    { id: '999590', name: 'Romario Regorao Leandro', email: 'romario_negreti@hotmail.com', phone: '(19) 99149-6875', plan: 'Premium', nextPayment: '25/07/2025', preferences: [], cpf: '378.001.078-09', birthDate: '03/10/2000', registrationDate: '03/10/2024' },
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
