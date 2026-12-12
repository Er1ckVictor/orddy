// Textos de cada versão da página. Oferta, preços e checkout são iguais em todas,
// para comparar qual nicho converte melhor.
//
// itens da agenda: [hora, serviço, cliente, status, valor em reais (0 = sem valor)]
// O primeiro item "agendado" com valor é o que anda sozinho na demo do topo.

export const nichos = {
  geral: {
    rota: '',
    devedores: [['Ana Paula', 260, 'Troca de disjuntor · há 3 dias', 0], ['Seu Jorge', 150, 'Chuveiro · há 9 dias', 1], ['Juliana', 220, 'Prateleiras · hoje', 0]],
    repete: [0, 6],
    lembrete: 'Próxima visita do Marcos: julho',
    ilustra: 'geral',
    exemploTrabalho: 'Ex.: eletricista, diarista, piscineiro',
    slug: 'geral',
    chip: 'Para quem vai até o cliente, busca ou entrega',
    titulo: 'Orddy — agenda, clientes e quem te deve, num app só',
    descricao: 'App para prestador que vai até o cliente, busca ou entrega: ordens de serviço, agenda, serviços recorrentes, orçamento e recibo pelo WhatsApp e quem te deve. Funciona sem internet. Pré-venda com preço de Fundador.',
    h1: 'Nenhum cliente esquecido. Nenhum fiado perdido.',
    sub: 'Agenda, orçamento, recibo e quem te deve, num app que funciona até sem sinal.',
    itens: [
      ['08:00', 'Limpeza de split 12.000 BTUs', 'Marcos Lima', 'recebido', 180],
      ['10:30', 'Troca de disjuntor e tomadas', 'Ana Paula', 'feito', 260],
      ['14:00', 'Instalação de chuveiro', 'Seu Jorge', 'agendado', 150],
      ['16:30', 'Visita para orçamento', 'Cond. Bela Vista', 'agendado', 0]
    ],
    os: { ultima: '14 de julho · troca de tomadas', checklist: ['Desligar o disjuntor', 'Instalar e testar', 'Deixar o local limpo'],  numero: '0142', cliente: 'Seu Jorge', endereco: 'Rua das Acácias, 210 · Vila Nova', servico: 'Instalação de chuveiro', quando: 'Terça, 14:00', valor: 150, material: [['Chuveiro 7500 W (cliente)', 0], ['Fita isolante e conector', 12]] },
    comp: [
      ['Cliente fixo lembrado só quando ele liga', 'A próxima visita já está na agenda, no dia certo'],
      ['Orçamento no bloco de notas, cada um de um jeito', 'Orçamento em PDF com seu nome, enviado no WhatsApp'],
      ['"Te passo o Pix sexta" e você esquece', 'Lista de quem te deve, com quanto e desde quando'],
      ['Material comprado e esquecido na cobrança', 'Custo de cada serviço anotado e o lucro de verdade']
    ],
    calc: { qtd: 50, ticket: 180 },
    recorrente: 'Limpeza, revisão ou pacote mensal: você define a frequência uma vez e o Orddy coloca as próximas datas na agenda.',
    campos: 'Cada trabalho tem seus campos: BTUs no ar-condicionado, raça e porte no pet, material na obra.',
    faqExtra: null
  },

  climatizacao: {
    rota: 'climatizacao',
    devedores: [['Ana Paula', 300, 'Limpeza de 2 aparelhos · há 2 dias', 0], ['Padaria Trigo Bom', 380, 'PMOC de dezembro · há 12 dias', 1], ['Cond. Bela Vista', 450, 'Instalação · hoje', 0]],
    repete: [0, 6],
    lembrete: 'Próxima limpeza do Marcos: julho',
    ilustra: 'clima',
    exemploTrabalho: 'Ex.: técnico de ar-condicionado',
    slug: 'climatizacao',
    chip: 'Para técnico de ar-condicionado',
    titulo: 'Orddy para técnico de ar-condicionado — pré-venda',
    descricao: 'App para técnico de ar-condicionado: clientes com BTUs e endereço, limpeza periódica automática, orçamento e recibo pelo WhatsApp, quem te deve. Preço de Fundador na pré-venda.',
    h1: 'Nenhuma limpeza esquecida. Nenhum fiado perdido.',
    sub: 'Clientes, aparelhos, BTUs e a próxima limpeza de cada um, com orçamento e recibo no WhatsApp. Funciona até sem sinal.',
    itens: [
      ['08:00', 'Instalação split 12.000 BTUs', 'Marcos Lima', 'recebido', 650],
      ['10:30', 'Limpeza de 2 aparelhos', 'Ana Paula', 'feito', 300],
      ['14:00', 'Manutenção PMOC', 'Padaria Trigo Bom', 'agendado', 380],
      ['16:30', 'Visita para orçamento', 'Cond. Bela Vista', 'agendado', 0]
    ],
    os: { ultima: '14 de julho · limpeza', checklist: ['Limpar filtros e serpentina', 'Medir a pressão do gás', 'Testar o dreno'],  numero: '0142', cliente: 'Padaria Trigo Bom', endereco: 'Av. Brasil, 1.540 · Centro', servico: 'Manutenção PMOC, 3 aparelhos', quando: 'Terça, 14:00', valor: 380, material: [['Limpa-serpentina', 28], ['Filtro de reposição', 35]] },
    comp: [
      ['Cliente que limpou em julho só lembra no calor de janeiro', 'A limpeza de 6 em 6 meses já está na agenda, e você avisa antes'],
      ['Orçamento de instalação no papel, cada um de um jeito', 'Orçamento em PDF com tubulação, suporte e gás, no WhatsApp'],
      ['Capacitor e gás saindo do seu bolso sem anotar', 'Custo de cada visita anotado e o lucro de verdade'],
      ['Contrato de PMOC controlado de cabeça', 'Visitas mensais agendadas e quem não pagou o mês']
    ],
    calc: { qtd: 40, ticket: 250 },
    recorrente: 'Limpeza a cada 6 meses ou contrato mensal de PMOC: você marca uma vez e o Orddy coloca as próximas visitas na agenda.',
    campos: 'Na ficha do cliente ficam os aparelhos, a marca, os BTUs e o histórico de cada visita.',
    faqExtra: ['Dá para controlar contratos de PMOC?', 'Sim. Cadastre o contrato como serviço recorrente mensal: o Orddy agenda as visitas, guarda o histórico de cada uma e mostra quem ainda não pagou o mês.']
  },

  manutencao: {
    rota: 'manutencao',
    devedores: [['Seu Jorge', 180, 'Vazamento na pia · há 4 dias', 0], ['Juliana', 220, 'Prateleiras · há 11 dias', 1], ['Marcos Lima', 150, 'Chuveiro · hoje', 0]],
    repete: [2, 8],
    lembrete: 'Revisão do quadro da Ana: março',
    ilustra: 'manutencao',
    exemploTrabalho: 'Ex.: eletricista, encanador',
    slug: 'manutencao',
    chip: 'Para eletricista, encanador e marido de aluguel',
    titulo: 'Orddy para eletricista, encanador e marido de aluguel — pré-venda',
    descricao: 'App para eletricista, encanador e marido de aluguel: orçamento e recibo pelo WhatsApp, agenda, material de cada serviço e quem te deve. Preço de Fundador na pré-venda.',
    h1: 'Cobre todo o material. Receba todo serviço.',
    sub: 'Orçamento com mão de obra e material no WhatsApp, agenda do dia e a lista de quem te deve. Funciona até sem sinal.',
    itens: [
      ['08:00', 'Troca de disjuntor e 4 tomadas', 'Ana Paula', 'recebido', 260],
      ['10:00', 'Vazamento na pia da cozinha', 'Seu Jorge', 'feito', 180],
      ['13:30', 'Instalação de chuveiro', 'Marcos Lima', 'agendado', 150],
      ['16:00', 'Montar prateleiras e cortina', 'Juliana', 'agendado', 220]
    ],
    os: { ultima: '3 de outubro · troca de resistência', checklist: ['Desligar o disjuntor', 'Instalar e testar', 'Deixar o local limpo'],  numero: '0142', cliente: 'Marcos Lima', endereco: 'Rua dos Ipês, 88 · Jd. Europa', servico: 'Instalação de chuveiro', quando: 'Terça, 13:30', valor: 150, material: [['Disjuntor 40 A', 32], ['Cabo 6 mm, 5 m', 45]] },
    comp: [
      ['Registro e cabo comprados na loja e esquecidos na cobrança', 'Material de cada serviço somado no orçamento e no recibo'],
      ['Cliente pede preço e você responde só à noite', 'Orçamento pronto em PDF, enviado no WhatsApp na hora'],
      ['"Te passo o Pix sexta" vira três semanas', 'Lista de quem te deve, com quanto e desde quando'],
      ['Agenda espalhada entre papel e conversas', 'Os serviços do dia em ordem, com endereço']
    ],
    calc: { qtd: 50, ticket: 180 },
    recorrente: 'Cliente que chama todo mês, condomínio com visita fixa: marque a frequência uma vez e o Orddy coloca as próximas datas na agenda.',
    campos: 'Cada serviço guarda o material usado e quanto custou, para você ver o lucro de verdade.',
    faqExtra: ['Serve para quem faz de tudo um pouco?', 'Serve. Você cadastra seus tipos de serviço com preço sugerido (elétrica, hidráulica, montagem, pintura) e usa os que precisar em cada ordem de serviço.']
  },

  banho: {
    rota: 'petshop',
    devedores: [['Rafael', 55, 'Tosa da Pipoca · ontem', 0], ['Carla', 280, 'Pacote da Mel · há 10 dias', 1], ['Dona Cláudia', 90, 'Banho do Thor · hoje', 0]],
    repete: [0,1,2,3,4,5,6,7,8,9,10,11],
    lembrete: 'Próximo banho do Thor: terça',
    ilustra: 'pet',
    exemploTrabalho: 'Ex.: petshop, banho e tosa, pet sitter',
    slug: 'petshop',
    chip: 'Para petshop',
    titulo: 'Orddy para petshop — pré-venda',
    descricao: 'App para petshop, banho e tosa: agenda, pets com raça e porte, pacotes mensais, leva e traz, quem te deve e recibo pelo WhatsApp. Preço de Fundador na pré-venda.',
    h1: 'Nenhum pacote perdido. Nenhum banho sem pagar.',
    sub: 'Raça, porte e cuidados de cada pet, pacotes do mês, leva e traz e quem te deve. Funciona até sem sinal.',
    itens: [
      ['08:00', 'Buscar Thor, golden', 'Rua das Acácias, 210', 'feito', 0],
      ['09:00', 'Banho e tosa, pacote 3/4', 'Thor · dona Cláudia', 'recebido', 90],
      ['10:30', 'Banho e hidratação', 'Mel, shih-tzu · Carla', 'agendado', 70],
      ['14:00', 'Tosa higiênica', 'Pipoca, poodle · Rafael', 'feito', 55]
    ],
    os: { ultima: '5 de janeiro · banho', checklist: ['Banho e hidratação', 'Secagem e escovação', 'Corte de unhas'],  numero: '0142', cliente: 'Mel, shih-tzu · Carla', endereco: 'Busca: Rua Bahia, 77 · Centro', servico: 'Banho e hidratação', quando: 'Terça, 10:30', valor: 70, material: [['Shampoo e hidratante', 8], ['Laço e perfume', 3]] },
    comp: [
      ['Pacote de 4 banhos anotado no caderno', 'Quantos banhos do pacote já foram usados, na ficha do pet'],
      ['Tutor com três pets, três anotações diferentes', 'Todos os pets do tutor na mesma ficha, cada um com seus cuidados'],
      ['Endereço de busca perdido no WhatsApp', 'Leva e traz na agenda, na ordem certa do dia'],
      ['Cliente fixo some e ninguém percebe', 'Próximos horários marcados e faltas registradas'],
      ['Shampoo e hidratação sem saber quanto custam', 'Custo de cada banho e o lucro de verdade']
    ],
    calc: { qtd: 120, ticket: 70 },
    recorrente: 'Banho toda semana ou pacote de quatro no mês: o Orddy coloca os próximos horários na agenda e conta quantos já foram usados.',
    campos: 'Cada tutor pode ter vários pets, cada um com raça, porte, cuidados e alergias de pele, além do endereço de busca.',
    faqExtra: ['Dá para controlar o leva e traz?', 'Dá. Cada atendimento pode ter o horário e o endereço de busca e de entrega, e aparece na agenda do dia na ordem certa.']
  }
};
