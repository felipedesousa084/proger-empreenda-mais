export type UserRole = 'visitor' | 'entrepreneur' | 'mte_manager';

export type EnterpriseType = 
  | 'Trabalhador Autônomo'
  | 'MEI'
  | 'ME'
  | 'EPP'
  | 'Cooperativa'
  | 'Associação'
  | 'Jovem Empreendedor'
  | 'Pequeno Produtor Rural';

export type EconomicSector = 'Urbano' | 'Rural' | 'Turismo' | 'Exportação';

export type BusinessNeedCategory = 'Investimento' | 'Capital de Giro' | 'Custeio';

export interface CreditLine {
  id: string;
  name: string;
  description: string;
  targetAudience: EnterpriseType[];
  sectors: EconomicSector[];
  categories: BusinessNeedCategory[];
  maxAmount: number; // in BRL
  interestRateAnnual: number; // percentage (subsidized by FAT)
  gracePeriodMonths: number; // carência
  maxTermMonths: number; // prazo de pagamento
  marketInterestRateAnnual: number; // traditional bank rate for comparison
  fundingSource: string; // e.g., 'Recursos do FAT / MTE'
  participatingBanks: string[];
  eligiblePurposes: string[];
}

export interface QuizFilterAnswers {
  enterpriseType: EnterpriseType | '';
  isFormalized: boolean; // if autonomous/rural, is MEI or CAF registered
  sector: EconomicSector | '';
  annualRevenue: string;
  businessNeed: BusinessNeedCategory | '';
  specificNeedDetail: string;
  requestedAmount: number;
  requestedTermMonths: number;
}

export interface QuizSavedRecord {
  id: string;
  date: string;
  answers: QuizFilterAnswers;
  suggestedLineIds: string[];
}

export interface CourseModule {
  title: string;
  durationHours: number;
  description: string;
}

export interface CourseTrail {
  id: string;
  title: string;
  category: string;
  targetProfile: string;
  totalHours: number;
  modulesCount: number;
  pointsReward: number;
  discountBenefit: string; // e.g., '-0.25% de taxa de juros'
  description: string;
  modules: CourseModule[];
  materials: { title: string; type: 'PDF' | 'Video' | 'Interactive' }[];
  relatedCreditLineIds: string[];
  isCompleted?: boolean;
}

export interface CreditApplication {
  id: string; // Protocol number e.g., PRG-2026-89412
  createdAt: string;
  creditLineId: string;
  creditLineName: string;
  requestedAmount: number;
  termMonths: number;
  bankName: string; // e.g., Banco do Brasil
  enterpriseName: string;
  cnpjOrCpf: string;
  status: 'Enviado' | 'Em Análise Documental' | 'Aprovado no Banco' | 'Aguardando Liberação' | 'Contratado' | 'Indeferido';
  currentStepIndex: number; // 0 to 4
  documentsAttached: string[];
  bankAgentNotes?: string;
}

export interface ContractItem {
  id: string; // Contract code
  protocolId: string;
  creditLineName: string;
  bankName: string;
  totalAmount: number;
  paidAmount: number;
  remainingBalance: number;
  totalInstallments: number;
  paidInstallments: number;
  interestRate: number;
  gracePeriodMonths: number;
  startDate: string;
  endDate: string;
  status: 'Ativo' | 'Liquidado' | 'Em Análise';
  nextDueDate?: string;
  nextInstallmentValue?: number;
}

export interface NewLineSuggestion {
  id: string;
  createdAt: string;
  lineTitle: string;
  targetAudience: string;
  unmetNeed: string;
  estimatedAmountRange: string;
  economicJustification: string;
  region: string;
  sector: EconomicSector;
  status: 'Em Análise pela Secretaria de Crédito' | 'Em Estudo Técnico' | 'Aprovado para Pilotagem' | 'Arquivado';
  upvotesCount: number;
}

export interface ManagerBIFilters {
  region: string;
  dateRange: string;
  sector: string;
}

export interface SuccessStory {
  id: string;
  entrepreneurName: string;
  businessName: string;
  enterpriseType: string; // MEI, ME, Pequeno Produtor Rural, Cooperativa, Jovem Empreendedor, Mulher Empreendedora, etc.
  sector: EconomicSector;
  region: string; // Norte, Nordeste, Centro-Oeste, Sudeste, Sul
  state: string; // e.g., BA, SP, CE, PA, RS, GO, AM, MG, PE
  city: string;
  storyTitle: string;
  summary: string;
  fullStory: string;
  formalizationImpact: string;
  courseTaken: string;
  creditLineUsed: string;
  creditAmount: number;
  jobsCreated: number;
  growthPercentage: number;
  quote: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  isAudioInput?: boolean;
  generatedDocument?: {
    title: string;
    content: string;
    type: string;
  };
}
