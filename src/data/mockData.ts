import {
  CreditLine,
  CourseTrail,
  CreditApplication,
  ContractItem,
  NewLineSuggestion,
  QuizSavedRecord
} from '../types';

export const mockCreditLines: CreditLine[] = [
  {
    id: 'proger-urbano-invest',
    name: 'PROGER Urbano - Investimento Empresarial',
    description: 'Linha destinada a reformas, modernizações, compra de máquinas, veículos comerciais, equipamentos e tecnologias para MEs e EPPs urbanas.',
    targetAudience: ['MEI', 'ME', 'EPP', 'Trabalhador Autônomo', 'Jovem Empreendedor'],
    sectors: ['Urbano', 'Turismo'],
    categories: ['Investimento'],
    maxAmount: 1000000,
    interestRateAnnual: 8.5, // 8.5% a.a. FAT
    gracePeriodMonths: 24, // 24 meses de carência
    maxTermMonths: 72, // 6 anos
    marketInterestRateAnnual: 22.4, // Banco tradicional privado
    fundingSource: 'Fundo de Amparo ao Trabalhador (FAT) / MTE',
    participatingBanks: ['Banco do Brasil', 'Caixa Econômica Federal', 'Banco do Nordeste', 'Banco da Amazônia'],
    eligiblePurposes: [
      'Aquisição de máquinas e equipamentos novos',
      'Reformas, ampliações e instalações físicas',
      'Veículos utilitários e de transporte de carga',
      'Sistemas de gestão, software e automação'
    ]
  },
  {
    id: 'proger-urbano-giro',
    name: 'PROGER Urbano - Capital de Giro',
    description: 'Crédito para suprir caixa, pagar fornecedores, folha de pagamento e custear despesas operacionais correntes de pequenos negócios.',
    targetAudience: ['MEI', 'ME', 'EPP', 'Cooperativa', 'Associação'],
    sectors: ['Urbano', 'Turismo', 'Exportação'],
    categories: ['Capital de Giro'],
    maxAmount: 400000,
    interestRateAnnual: 9.8,
    gracePeriodMonths: 12,
    maxTermMonths: 36,
    marketInterestRateAnnual: 28.5,
    fundingSource: 'Fundo de Amparo ao Trabalhador (FAT) / MTE',
    participatingBanks: ['Banco do Brasil', 'Caixa Econômica Federal', 'Sicoob', 'Sicredi'],
    eligiblePurposes: [
      'Estoque de mercadorias e matérias-primas',
      'Pagamento de salários e fornecedores',
      'Giro operacional e fluxo de caixa',
      'Contas de consumo e despesas de manutenção'
    ]
  },
  {
    id: 'proger-rural-custeio',
    name: 'PROGER Rural - Custeio e Investimento Agrossilvipastoril',
    description: 'Financiamento para compra de insumos, sementes, ração, fertilizantes e máquinas para pequenos produtores e cooperativas rurais.',
    targetAudience: ['Pequeno Produtor Rural', 'Cooperativa', 'Associação', 'Trabalhador Autônomo'],
    sectors: ['Rural'],
    categories: ['Custeio', 'Investimento', 'Capital de Giro'],
    maxAmount: 500000,
    interestRateAnnual: 6.5, // Taxa incentivada rural
    gracePeriodMonths: 18,
    maxTermMonths: 60,
    marketInterestRateAnnual: 18.2,
    fundingSource: 'Fundo de Amparo ao Trabalhador (FAT) / MTE',
    participatingBanks: ['Banco do Brasil', 'Banco do Nordeste', 'Banco da Amazônia', 'Sicoob', 'Sicredi'],
    eligiblePurposes: [
      'Insumos agrícolas, sementes e defensivos',
      'Ração animal, vacinas e cuidados veterinários',
      'Irritação, poços artesianos e cercamento',
      'Tratores e implementos agrícolas de pequeno porte'
    ]
  },
  {
    id: 'proger-turismo',
    name: 'PROGER Turismo Sustentável',
    description: 'Crédito direcionado a pousadas, restaurantes, agências de viagens e guias de turismo para modernização de infraestrutura e giro.',
    targetAudience: ['MEI', 'ME', 'EPP', 'Trabalhador Autônomo', 'Jovem Empreendedor'],
    sectors: ['Turismo', 'Urbano'],
    categories: ['Investimento', 'Capital de Giro'],
    maxAmount: 800000,
    interestRateAnnual: 8.0,
    gracePeriodMonths: 24,
    maxTermMonths: 60,
    marketInterestRateAnnual: 24.0,
    fundingSource: 'Fundo de Amparo ao Trabalhador (FAT) / MTE',
    participatingBanks: ['Banco do Brasil', 'Caixa Econômica Federal', 'BNB'],
    eligiblePurposes: [
      'Acessibilidade e energia solar para meios de hospedagem',
      'Veículos de transporte turístico e vans',
      'Capacitação da equipe e marketing digital',
      'Reformas de áreas de atendimento ao público'
    ]
  },
  {
    id: 'proger-jovem',
    name: 'PROGER Jovem Empreendedor',
    description: 'Linha com condições especiais de carência e orientações para empreendedores entre 18 e 29 anos iniciando ou expandindo seus negócios.',
    targetAudience: ['Jovem Empreendedor', 'MEI', 'ME', 'Trabalhador Autônomo'],
    sectors: ['Urbano', 'Rural', 'Turismo', 'Exportação'],
    categories: ['Investimento', 'Capital de Giro'],
    maxAmount: 150000,
    interestRateAnnual: 7.5,
    gracePeriodMonths: 24,
    maxTermMonths: 48,
    marketInterestRateAnnual: 26.8,
    fundingSource: 'Fundo de Amparo ao Trabalhador (FAT) / MTE',
    participatingBanks: ['Caixa Econômica Federal', 'Banco do Brasil'],
    eligiblePurposes: [
      'Primeiro capital de giro e compra de estoque inicial',
      'Equipamentos de informática e ambiente de trabalho',
      'Abertura de loja física ou e-commerce',
      'Consultoria e inovação tecnológica'
    ]
  },
  {
    id: 'proger-exportacao',
    name: 'PROGER Empreendedor Exportador',
    description: 'Financiamento para pequenas empresas e cooperativas adequarem seus produtos para exportação e inserção em mercados internacionais.',
    targetAudience: ['ME', 'EPP', 'Cooperativa', 'Associação'],
    sectors: ['Exportação', 'Urbano', 'Rural'],
    categories: ['Investimento', 'Capital de Giro'],
    maxAmount: 1200000,
    interestRateAnnual: 8.8,
    gracePeriodMonths: 18,
    maxTermMonths: 60,
    marketInterestRateAnnual: 21.5,
    fundingSource: 'Fundo de Amparo ao Trabalhador (FAT) / MTE',
    participatingBanks: ['Banco do Brasil', 'Banco da Amazônia', 'Banco do Nordeste'],
    eligiblePurposes: [
      'Certificações internacionais de qualidade e ISO',
      'Adequação de embalagens para exigências do exterior',
      'Participação em feiras internacionais',
      'Financiamento do ciclo produtivo voltado à exportação'
    ]
  }
];

export const mockCourseTrails: CourseTrail[] = [
  {
    id: 'trilha-01-gestao-financeira',
    title: 'Gestão Financeira e Planejamento de Capital de Giro',
    category: 'Finanças Aplicadas',
    targetProfile: 'MEI, ME e EPP com foco em fluxo de caixa',
    totalHours: 20,
    modulesCount: 4,
    pointsReward: 150,
    discountBenefit: '-0.25% de taxa de juros no PROGER',
    description: 'Aprenda a administrar o fluxo de caixa do seu negócio, controlar inadimplência, precificar produtos e utilizar recursos de crédito sem comprometer a liquidez.',
    relatedCreditLineIds: ['proger-urbano-giro', 'proger-jovem'],
    modules: [
      { title: 'Módulo 1: Fundamentos de Fluxo de Caixa e DRE Simplificado', durationHours: 5, description: 'Como registrar entradas e saídas e identificar gargalos financeiros.' },
      { title: 'Módulo 2: Precificação de Produtos e Serviços', durationHours: 5, description: 'Cálculo de margem de contribuição, custos fixos e variáveis.' },
      { title: 'Módulo 3: Dimensionamento do Capital de Giro Necessário', durationHours: 5, description: 'Descubra quanto de caixa sua empresa precisa manter mensalmente.' },
      { title: 'Módulo 4: Aplicação Consciente do Crédito PROGER', durationHours: 5, description: 'Boas práticas para aplicar o empréstimo recebido e evitar o endividamento.' }
    ],
    materials: [
      { title: 'Apostila em PDF - Guia Prático de Fluxo de Caixa', type: 'PDF' },
      { title: 'Planilha de Controle de Capital de Giro (Excel/Calc)', type: 'Interactive' },
      { title: 'Vídeo-aula: Como calcular a taxa de retorno do seu investimento', type: 'Video' }
    ]
  },
  {
    id: 'trilha-02-investimento-produtivo',
    title: 'Gestão de Investimentos Produtivos e Ampliação',
    category: 'Planejamento Estratégico',
    targetProfile: 'Empreendedores adquirindo máquinas, reformas e frota',
    totalHours: 30,
    modulesCount: 5,
    pointsReward: 200,
    discountBenefit: '-0.35% de taxa de juros + 3 meses de carência extra',
    description: 'Orientações práticas para calcular o Retorno sobre o Investimento (ROI), elaborar planos de ampliação física e escolher as máquinas ideais para sua empresa.',
    relatedCreditLineIds: ['proger-urbano-invest', 'proger-turismo'],
    modules: [
      { title: 'Módulo 1: Elaboração de Plano de Aplicação de Recursos', durationHours: 6, description: 'Estruturação da justificativa técnica exigida pelos bancos operadores.' },
      { title: 'Módulo 2: Análise de Viabilidade Econômica e ROI', durationHours: 6, description: 'Métodos simples para saber em quanto tempo o investimento se paga.' },
      { title: 'Módulo 3: Cotação e Aquisição de Equipamentos', durationHours: 6, description: 'Negociação com fornecedores, garantias e assistência técnica.' },
      { title: 'Módulo 4: Gestão de Reformas e Infraestrutura', durationHours: 6, description: 'Cronograma físico-financeiro de obras e licenças ambientais/municipais.' },
      { title: 'Módulo 5: Prestação de Contas ao Banco Financiador', durationHours: 6, description: 'Documentação necessária e emissão de notas fiscais de comprovação.' }
    ],
    materials: [
      { title: 'Modelo Oficial de Plano de Aplicação MTE', type: 'PDF' },
      { title: 'Calculadora de ROI do Negócio', type: 'Interactive' },
      { title: 'Checklist de Documentos para Banco Operador', type: 'PDF' }
    ]
  },
  {
    id: 'trilha-03-formalizacao-mei',
    title: 'Passo a Passo para Formalização e Gestão de MEI',
    category: 'Formalização e Legalização',
    targetProfile: 'Trabalhadores Autônomos e Produtores Não Formalizados',
    totalHours: 15,
    modulesCount: 3,
    pointsReward: 100,
    discountBenefit: 'Elegibilidade Direta a Linhas de Crédito do PROGER',
    description: 'Curso completo para transformar o trabalho autônomo em MEI registrado, com acesso a CNPJ, benefício previdenciário e comprovante de faturamento oficial.',
    relatedCreditLineIds: ['proger-urbano-giro', 'proger-jovem', 'proger-rural-custeio'],
    modules: [
      { title: 'Módulo 1: Vantagens da Formalização com CNPJ', durationHours: 5, description: 'Direitos do MEI, aposentadoria, auxílio-doença e conta bancária PJ.' },
      { title: 'Módulo 2: Cadastro no Portal do Empreendedor Gov.br', durationHours: 5, description: 'Tutorial tela a tela para emissão do CCMEI em menos de 10 minutos.' },
      { title: 'Módulo 3: Emissão de Nota Fiscal e Declaração Anual (DASN)', durationHours: 5, description: 'Como emitir NFs e manter a contabilidade simplificada do MEI em dia.' }
    ],
    materials: [
      { title: 'Manual do Novo MEI 2026', type: 'PDF' },
      { title: 'Vídeo: Como emitir Nota Fiscal de Serviços e Comércio no Portal Nacional', type: 'Video' }
    ]
  },
  {
    id: 'trilha-04-credito-rural',
    title: 'Boas Práticas de Crédito e Sustentabilidade Rural',
    category: 'Agronegócio Familiar',
    targetProfile: 'Pequenos Produtores Rurais e Cooperativas Agro',
    totalHours: 25,
    modulesCount: 4,
    pointsReward: 180,
    discountBenefit: '-0.30% de desconto na taxa de juros rural',
    description: 'Capacitação focada em compra de insumos de época, irrigação eficiente, manejo sustentável do solo e cooperativismo.',
    relatedCreditLineIds: ['proger-rural-custeio'],
    modules: [
      { title: 'Módulo 1: Planejamento Safra e Custeio de Insumos', durationHours: 6, description: 'Compra coletiva de sementes e adubos com economia de escala.' },
      { title: 'Módulo 2: Crédito Consciente para Conservação de Solo e Água', durationHours: 6, description: 'Uso de recursos para sistemas de irrigação e cisternas.' },
      { title: 'Módulo 3: Emissão do CAF (Cadastro da Agricultura Familiar)', durationHours: 6, description: 'Documentação necessária para ter direito às menores taxas.' },
      { title: 'Módulo 4: Gestão Financeira da Propriedade Rural', durationHours: 7, description: 'Separação das despesas da família das despesas do sítio/fazenda.' }
    ],
    materials: [
      { title: 'Cartilha de Crédito Sustentável FAT Rural', type: 'PDF' },
      { title: 'Planilha Custo de Produção por Hectare', type: 'Interactive' }
    ]
  }
];

export const mockSavedQuizRecords: QuizSavedRecord[] = [
  {
    id: 'quiz-rec-01',
    date: '2026-06-12T14:30:00Z',
    answers: {
      enterpriseType: 'MEI',
      isFormalized: true,
      sector: 'Urbano',
      annualRevenue: 'Até R$ 81.000,00',
      businessNeed: 'Capital de Giro',
      specificNeedDetail: 'Compra de estoque para datas comemorativas e giro de caixa',
      requestedAmount: 35000,
      requestedTermMonths: 24
    },
    suggestedLineIds: ['proger-urbano-giro', 'proger-jovem']
  },
  {
    id: 'quiz-rec-02',
    date: '2026-05-02T10:15:00Z',
    answers: {
      enterpriseType: 'ME',
      isFormalized: true,
      sector: 'Urbano',
      annualRevenue: 'Até R$ 360.000,00',
      businessNeed: 'Investimento',
      specificNeedDetail: 'Aquisição de nova máquina de corte laser e reforma do galpão',
      requestedAmount: 120000,
      requestedTermMonths: 48
    },
    suggestedLineIds: ['proger-urbano-invest']
  }
];

export const mockApplications: CreditApplication[] = [
  {
    id: 'PRG-2026-89412',
    createdAt: '2026-07-10T11:20:00Z',
    creditLineId: 'proger-urbano-giro',
    creditLineName: 'PROGER Urbano - Capital de Giro',
    requestedAmount: 45000,
    termMonths: 24,
    bankName: 'Banco do Brasil',
    enterpriseName: 'Silva & Santos Modas MEI',
    cnpjOrCpf: '38.192.834/0001-92',
    status: 'Em Análise Documental',
    currentStepIndex: 1,
    documentsAttached: ['RG_CPF_Socio.pdf', 'CCMEI_Certificado.pdf', 'Comprovante_Residencia.pdf', 'Faturamento_Declaração_2025.pdf'],
    bankAgentNotes: 'Documentos recebidos pelo BB. Aguardando validação do faturamento e emissão de parecer de risco.'
  },
  {
    id: 'PRG-2026-44109',
    createdAt: '2026-04-18T09:00:00Z',
    creditLineId: 'proger-urbano-invest',
    creditLineName: 'PROGER Urbano - Investimento Empresarial',
    requestedAmount: 180000,
    termMonths: 60,
    bankName: 'Caixa Econômica Federal',
    enterpriseName: 'Panificadora Vitória Ltda (ME)',
    cnpjOrCpf: '12.983.411/0001-05',
    status: 'Contratado',
    currentStepIndex: 4,
    documentsAttached: ['Contrato_Social.pdf', 'Orcamento_Fornos_Industriais.pdf', 'CND_Federal.pdf'],
    bankAgentNotes: 'Contrato nº 984210-92 assinado. Recursos liberados na conta corrente empresarial.'
  }
];

export const mockContracts: ContractItem[] = [
  {
    id: 'CTR-2026-984210',
    protocolId: 'PRG-2026-44109',
    creditLineName: 'PROGER Urbano - Investimento Empresarial',
    bankName: 'Caixa Econômica Federal',
    totalAmount: 180000,
    paidAmount: 36000,
    remainingBalance: 144000,
    totalInstallments: 60,
    paidInstallments: 12,
    interestRate: 8.5, // 8.5% a.a. FAT
    gracePeriodMonths: 12,
    startDate: '2025-05-10',
    endDate: '2030-05-10',
    status: 'Ativo',
    nextDueDate: '2026-08-10',
    nextInstallmentValue: 3420.50
  },
  {
    id: 'CTR-2024-112049',
    protocolId: 'PRG-2024-10029',
    creditLineName: 'PROGER Urbano - Capital de Giro',
    bankName: 'Banco do Brasil',
    totalAmount: 30000,
    paidAmount: 30000,
    remainingBalance: 0,
    totalInstallments: 24,
    paidInstallments: 24,
    interestRate: 9.5,
    gracePeriodMonths: 6,
    startDate: '2024-02-01',
    endDate: '2026-02-01',
    status: 'Liquidado'
  }
];

export const mockNewLineSuggestions: NewLineSuggestion[] = [
  {
    id: 'sug-001',
    createdAt: '2026-06-28T16:00:00Z',
    lineTitle: 'PROGER Mulher Empreendedora e Inovação',
    targetAudience: 'Mulheres proprietárias de MEIs, MEs e Autônomas',
    unmetNeed: 'Falta de linha específica com garantia facilitada e juros bonificados para empresas lideradas por mulheres.',
    estimatedAmountRange: 'R$ 20.000 a R$ 250.000',
    economicJustification: 'Incentivar o empreendedorismo feminino, gerando empregos diretos e autonomia financeira familiar em periferias.',
    region: 'Nacional',
    sector: 'Urbano',
    status: 'Em Estudo Técnico',
    upvotesCount: 342
  },
  {
    id: 'sug-002',
    createdAt: '2026-07-04T09:30:00Z',
    lineTitle: 'PROGER Agrotech Família e Agroecologia',
    targetAudience: 'Pequenos produtores agroecológicos e agricultura sintrópica',
    unmetNeed: 'Custeio focado em transição de defensivos químicos para biológicos com selo verde.',
    estimatedAmountRange: 'R$ 15.000 a R$ 100.000',
    economicJustification: 'Estimular alimentos saudáveis sem agrotóxicos e preservar recursos hídricos.',
    region: 'Nordeste',
    sector: 'Rural',
    status: 'Em Análise pela Secretaria de Crédito',
    upvotesCount: 189
  },
  {
    id: 'sug-003',
    createdAt: '2026-05-15T11:10:00Z',
    lineTitle: 'PROGER Energia Limpa e Eficiência Solar',
    targetAudience: 'Comércio local, pousadas e pequenas indústrias',
    unmetNeed: 'Financiamento 100% focado em usinas fotovoltaicas e troca de equipamentos com selo Procel A.',
    estimatedAmountRange: 'R$ 50.000 a R$ 500.000',
    estimatedAmountRangeRange: 'R$ 50.000 a R$ 500.000',
    economicJustification: 'Reduzir custos operacionais de longo prazo dos pequenos negócios e reduzir pegada de carbono.',
    region: 'Sudeste',
    sector: 'Urbano',
    status: 'Aprovado para Pilotagem',
    upvotesCount: 512
  }
] as any[];

// BI Analytics Dataset for MTE Managers
export const mockBIData = {
  summary: {
    totalRequestedAmount: 1845000000, // 1.84 BRL Billion
    activeContractsCount: 14280,
    completedTrailsCount: 38920,
    newLinesProposedCount: 412,
    conversionRate: 64.2 // 64.2% of quiz users initiate proposals
  },
  regionalDistribution: [
    { region: 'Nordeste', contracts: 4520, volumeMillions: 540, trailsCompleted: 12400 },
    { region: 'Sudeste', contracts: 4100, volumeMillions: 620, trailsCompleted: 11200 },
    { region: 'Sul', contracts: 2300, volumeMillions: 310, trailsCompleted: 6800 },
    { region: 'Norte', contracts: 1860, volumeMillions: 220, trailsCompleted: 5100 },
    { region: 'Centro-Oeste', contracts: 1500, volumeMillions: 155, trailsCompleted: 3420 }
  ],
  contractStatusBreakdown: [
    { name: 'Contratados / Ativos', value: 14280, color: '#168821' },
    { name: 'Em Análise nos Bancos', value: 3840, color: '#1351b4' },
    { name: 'Liquidados', value: 5920, color: '#0c326f' },
    { name: 'Aguardando Liberação FAT', value: 1120, color: '#ffd100' }
  ],
  monthlyTrend: [
    { month: 'Jan/26', solicitacoes: 2100, contratados: 1450, trilhas: 3100 },
    { month: 'Fev/26', solicitacoes: 2450, contratados: 1680, trilhas: 3800 },
    { month: 'Mar/26', solicitacoes: 2900, contratados: 1950, trilhas: 4200 },
    { month: 'Abr/26', solicitacoes: 3200, contratados: 2100, trilhas: 4900 },
    { month: 'Mai/26', solicitacoes: 3600, contratados: 2400, trilhas: 5600 },
    { month: 'Jun/26', solicitacoes: 4100, contratados: 2850, trilhas: 6400 },
    { month: 'Jul/26', solicitacoes: 4800, contratados: 3200, trilhas: 7200 }
  ],
  sectorBreakdown: [
    { sector: 'Urbano (Comércio & Serv.)', percentage: 48 },
    { sector: 'Rural (Agro & Custeio)', percentage: 28 },
    { sector: 'Turismo Sustentável', percentage: 14 },
    { sector: 'Exportação & Inovação', percentage: 10 }
  ]
};
