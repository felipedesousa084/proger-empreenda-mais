import React, { useState } from 'react';
import { SuccessStory, UserRole, EconomicSector } from '../types';
import { mockSuccessStories } from '../data/mockData';
import {
  HeartHandshake,
  Sparkles,
  Filter,
  Search,
  MapPin,
  Building2,
  Award,
  DollarSign,
  Users,
  TrendingUp,
  PlusCircle,
  X,
  CheckCircle2,
  Lock,
  Quote,
  ChevronRight,
  ShieldCheck,
  Globe2,
  BookOpen
} from 'lucide-react';

interface InspiringCasesProps {
  userRole: UserRole;
  stories?: SuccessStory[];
  setStories?: React.Dispatch<React.SetStateAction<SuccessStory[]>>;
  onOpenAuthModal?: () => void;
}

export const InspiringCases: React.FC<InspiringCasesProps> = ({
  userRole,
  stories: initialStories,
  setStories: parentSetStories,
  onOpenAuthModal
}) => {
  const [localStories, setLocalStories] = useState<SuccessStory[]>(mockSuccessStories);
  const storiesList = initialStories || localStories;
  const updateStories = (newStories: SuccessStory[]) => {
    if (parentSetStories) {
      parentSetStories(newStories);
    } else {
      setLocalStories(newStories);
    }
  };

  // State Filters
  const [selectedProfile, setSelectedProfile] = useState<string>('Todos');
  const [selectedRegion, setSelectedRegion] = useState<string>('Todas');
  const [selectedState, setSelectedState] = useState<string>('Todos');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Modals state
  const [selectedStory, setSelectedStory] = useState<SuccessStory | null>(null);
  const [showSubmitModal, setShowSubmitModal] = useState<boolean>(false);
  const [submitSuccess, setSubmitSuccess] = useState<boolean>(false);

  // Form fields state for new story
  const [formEntrepreneurName, setFormEntrepreneurName] = useState<string>('');
  const [formBusinessName, setFormBusinessName] = useState<string>('');
  const [formEnterpriseType, setFormEnterpriseType] = useState<string>('MEI');
  const [formSector, setFormSector] = useState<EconomicSector>('Urbano');
  const [formRegion, setFormRegion] = useState<string>('Nordeste');
  const [formState, setFormState] = useState<string>('BA');
  const [formCity, setFormCity] = useState<string>('');
  const [formStoryTitle, setFormStoryTitle] = useState<string>('');
  const [formSummary, setFormSummary] = useState<string>('');
  const [formFullStory, setFormFullStory] = useState<string>('');
  const [formFormalizationImpact, setFormFormalizationImpact] = useState<string>('');
  const [formCourseTaken, setFormCourseTaken] = useState<string>('Gestão Financeira e Planejamento de Capital de Giro');
  const [formCreditLineUsed, setFormCreditLineUsed] = useState<string>('PROGER Urbano - Capital de Giro');
  const [formCreditAmount, setFormCreditAmount] = useState<number>(30000);
  const [formJobsCreated, setFormJobsCreated] = useState<number>(2);
  const [formGrowthPercentage, setFormGrowthPercentage] = useState<number>(100);
  const [formQuote, setFormQuote] = useState<string>('');

  // Filter options
  const profileOptions = [
    'Todos',
    'MEI',
    'ME',
    'Mulher Empreendedora',
    'Pequeno Produtor Rural',
    'Jovem Empreendedor',
    'Cooperativa'
  ];

  const regionOptions = ['Todas', 'Norte', 'Nordeste', 'Centro-Oeste', 'Sudeste', 'Sul'];

  const stateOptions = [
    'Todos',
    'AM', 'BA', 'CE', 'GO', 'PA', 'PE', 'RS', 'SP', 'MG', 'RJ', 'PR', 'SC', 'MA', 'PI', 'RN', 'PB', 'AL', 'SE', 'MT', 'MS', 'DF', 'ES', 'TO', 'RO', 'AC', 'RR'
  ];

  // Filtering logic
  const filteredStories = storiesList.filter((story) => {
    // Profile filter
    if (selectedProfile !== 'Todos' && story.enterpriseType !== selectedProfile) {
      return false;
    }
    // Region filter
    if (selectedRegion !== 'Todas' && story.region !== selectedRegion) {
      return false;
    }
    // State filter
    if (selectedState !== 'Todos' && story.state !== selectedState) {
      return false;
    }
    // Query search
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchName = story.entrepreneurName.toLowerCase().includes(q);
      const matchBusiness = story.businessName.toLowerCase().includes(q);
      const matchTitle = story.storyTitle.toLowerCase().includes(q);
      const matchCity = story.city.toLowerCase().includes(q);
      const matchSummary = story.summary.toLowerCase().includes(q);
      return matchName || matchBusiness || matchTitle || matchCity || matchSummary;
    }
    return true;
  });

  const handleSubmitStory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formEntrepreneurName || !formBusinessName || !formStoryTitle || !formSummary) {
      alert('Por favor, preencha todos os campos obrigatórios (*).');
      return;
    }

    const newStory: SuccessStory = {
      id: `case-${Date.now()}`,
      entrepreneurName: formEntrepreneurName,
      businessName: formBusinessName,
      enterpriseType: formEnterpriseType,
      sector: formSector,
      region: formRegion,
      state: formState,
      city: formCity || 'Cidade Brasileira',
      storyTitle: formStoryTitle,
      summary: formSummary,
      fullStory: formFullStory || formSummary,
      formalizationImpact: formFormalizationImpact || 'A formalização abriu portas para novos clientes e crédito.',
      courseTaken: formCourseTaken,
      creditLineUsed: formCreditLineUsed,
      creditAmount: Number(formCreditAmount) || 20000,
      jobsCreated: Number(formJobsCreated) || 1,
      growthPercentage: Number(formGrowthPercentage) || 50,
      quote: formQuote || `Com o PROGER, conseguimos alavancar nossos resultados com sustentabilidade.`,
      createdAt: new Date().toISOString()
    };

    updateStories([newStory, ...storiesList]);
    setSubmitSuccess(true);
    setTimeout(() => {
      setSubmitSuccess(false);
      setShowSubmitModal(false);
      // Reset form
      setFormEntrepreneurName('');
      setFormBusinessName('');
      setFormStoryTitle('');
      setFormSummary('');
      setFormFullStory('');
      setFormQuote('');
    }, 2500);
  };

  const handleOpenSubmitClick = () => {
    if (userRole === 'visitor') {
      if (onOpenAuthModal) {
        onOpenAuthModal();
      } else {
        alert('Para compartilhar sua história, acesse com seu perfil no botão "Entrar com gov.br" no topo da página.');
      }
    } else {
      setShowSubmitModal(true);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 animate-fadeIn">
      {/* 1. Cabeçalho de Impacto GOV.BR */}
      <div className="bg-gradient-to-r from-[#071d41] via-[#1351b4] to-[#071d41] text-white p-6 rounded-xl shadow-xl border-b-4 border-yellow-400">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-1.5 bg-yellow-400 text-blue-950 font-black text-xs px-3 py-1 rounded-full uppercase tracking-wider">
              <HeartHandshake className="w-3.5 h-3.5" />
              <span>Histórias de Sucesso PROGER • MTE</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black">
              Casos que Inspiram Empreendedores no Brasil
            </h1>
            <p className="text-sm text-blue-100 max-w-3xl leading-relaxed">
              Conheça exemplos reais de brasileiros que se formalizaram, realizaram os cursos de capacitação gratuita do MTE e obtiveram linhas de crédito com recursos do FAT para transformar seus negócios e gerar empregos.
            </p>
          </div>

          <button
            onClick={handleOpenSubmitClick}
            className="bg-yellow-400 hover:bg-yellow-300 text-blue-950 font-black px-5 py-3 rounded-xl text-xs flex items-center space-x-2 shadow-lg transition transform hover:-translate-y-0.5 shrink-0"
          >
            <PlusCircle className="w-4 h-4 text-blue-900" />
            <span>Conte sua História de Sucesso</span>
          </button>
        </div>
      </div>

      {/* Banner Informativo sobre Autenticação para envio de história */}
      {userRole === 'visitor' && (
        <div className="bg-amber-50 border border-amber-300 p-4 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-amber-950 shadow-xs">
          <div className="flex items-center space-x-3">
            <Lock className="w-5 h-5 text-amber-700 shrink-0" />
            <div>
              <strong className="block text-sm">
                Também obteve crédito pelo PROGER e deseja inspirar outros empreendedores?
              </strong>
              <span className="text-amber-800">
                Faça login no portal com seu perfil <strong>gov.br</strong> para cadastrar e compartilhar a história do seu negócio no MTE.
              </span>
            </div>
          </div>

          <button
            onClick={() => onOpenAuthModal && onOpenAuthModal()}
            className="bg-[#1351b4] hover:bg-[#0c326f] text-white px-4 py-2 rounded-lg font-bold text-xs flex items-center space-x-1.5 shadow-xs shrink-0 transition"
          >
            <ShieldCheck className="w-4 h-4 text-yellow-300" />
            <span>Autenticar com Gov.br</span>
          </button>
        </div>
      )}

      {/* 2. PAINEL DE FILTROS (Perfil, Região, Estado e Busca) */}
      <div className="bg-white p-5 rounded-xl shadow-md border border-gray-200 space-y-4">
        <div className="flex items-center justify-between border-b pb-3">
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-[#1351b4]" />
            <h2 className="font-extrabold text-gray-900 text-xs uppercase tracking-wider">
              Filtrar Casos de Sucesso
            </h2>
          </div>
          <span className="text-xs text-gray-500 font-bold bg-gray-100 px-2.5 py-1 rounded-full">
            Exibindo {filteredStories.length} de {storiesList.length} histórias
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Filtro 1: Perfil do Empreendimento */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
              <Building2 className="w-3.5 h-3.5 text-blue-700" />
              <span>Perfil do Negócio</span>
            </label>
            <select
              value={selectedProfile}
              onChange={(e) => setSelectedProfile(e.target.value)}
              className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2 text-xs font-semibold text-gray-800 focus:ring-2 focus:ring-[#1351b4]"
            >
              {profileOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt === 'Todos' ? 'Todos os Perfis' : opt}
                </option>
              ))}
            </select>
          </div>

          {/* Filtro 2: Região do Brasil */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
              <Globe2 className="w-3.5 h-3.5 text-blue-700" />
              <span>Região Geográfica</span>
            </label>
            <select
              value={selectedRegion}
              onChange={(e) => {
                setSelectedRegion(e.target.value);
                setSelectedState('Todos'); // reset state when region changes
              }}
              className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2 text-xs font-semibold text-gray-800 focus:ring-2 focus:ring-[#1351b4]"
            >
              {regionOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt === 'Todas' ? 'Todas as Regiões' : `Região ${opt}`}
                </option>
              ))}
            </select>
          </div>

          {/* Filtro 3: Estado (UF) */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
              <MapPin className="w-3.5 h-3.5 text-blue-700" />
              <span>Estado (UF)</span>
            </label>
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2 text-xs font-semibold text-gray-800 focus:ring-2 focus:ring-[#1351b4]"
            >
              {stateOptions.map((uf) => (
                <option key={uf} value={uf}>
                  {uf === 'Todos' ? 'Todos os Estados' : `UF: ${uf}`}
                </option>
              ))}
            </select>
          </div>

          {/* Filtro 4: Busca por palavra-chave */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
              <Search className="w-3.5 h-3.5 text-blue-700" />
              <span>Buscar por Nome ou Cidade</span>
            </label>
            <input
              type="text"
              placeholder="Ex: Maria, Feira de Santana..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2 text-xs font-semibold text-gray-800 focus:ring-2 focus:ring-[#1351b4]"
            />
          </div>
        </div>

        {/* Limpar Filtros se houver algum ativo */}
        {(selectedProfile !== 'Todos' || selectedRegion !== 'Todas' || selectedState !== 'Todos' || searchQuery !== '') && (
          <div className="pt-2 flex items-center justify-between text-xs border-t">
            <span className="text-gray-500 font-medium">Filtros ativos aplicados.</span>
            <button
              onClick={() => {
                setSelectedProfile('Todos');
                setSelectedRegion('Todas');
                setSelectedState('Todos');
                setSearchQuery('');
              }}
              className="text-[#1351b4] font-bold hover:underline"
            >
              Limpar Todos os Filtros
            </button>
          </div>
        )}
      </div>

      {/* 3. CARDS DAS HISTÓRIAS DE SUCESSO */}
      {filteredStories.length === 0 ? (
        <div className="bg-white rounded-xl p-8 text-center space-y-3 border border-gray-200">
          <Search className="w-10 h-10 text-gray-400 mx-auto" />
          <h3 className="text-base font-extrabold text-gray-800">
            Nenhum caso de sucesso encontrado com os filtros selecionados.
          </h3>
          <p className="text-xs text-gray-500 max-w-md mx-auto">
            Tente selecionar outros perfis ou estados para visualizar mais depoimentos de empreendedores do PROGER.
          </p>
          <button
            onClick={() => {
              setSelectedProfile('Todos');
              setSelectedRegion('Todas');
              setSelectedState('Todos');
              setSearchQuery('');
            }}
            className="bg-[#1351b4] text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-[#0c326f] transition"
          >
            Ver Todas as Histórias
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStories.map((story) => (
            <div
              key={story.id}
              className="bg-white rounded-2xl border border-gray-200 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:border-[#1351b4]"
            >
              {/* Header do Card */}
              <div className="p-5 space-y-3 border-b border-gray-100 bg-gradient-to-b from-gray-50/80 to-white">
                <div className="flex items-center justify-between text-xs">
                  <span className="bg-blue-100 text-[#1351b4] font-extrabold px-2.5 py-0.5 rounded-full flex items-center space-x-1">
                    <MapPin className="w-3 h-3" />
                    <span>{story.city} / {story.state} ({story.region})</span>
                  </span>

                  <span className="bg-purple-100 text-purple-900 font-extrabold px-2.5 py-0.5 rounded-full text-[10px]">
                    {story.enterpriseType}
                  </span>
                </div>

                <h3 className="font-extrabold text-base text-gray-900 group-hover:text-[#1351b4] transition leading-snug">
                  {story.storyTitle}
                </h3>

                <div className="text-xs">
                  <strong className="text-gray-900 block font-bold">{story.entrepreneurName}</strong>
                  <span className="text-gray-500 text-[11px]">{story.businessName} • Setor {story.sector}</span>
                </div>
              </div>

              {/* Corpo e Métricas do Card */}
              <div className="p-5 space-y-4 flex-grow flex flex-col justify-between">
                <p className="text-xs text-gray-600 leading-relaxed italic border-l-2 border-yellow-400 pl-3">
                  "{story.summary}"
                </p>

                {/* Métricas Principais */}
                <div className="grid grid-cols-3 gap-2 bg-slate-50 p-3 rounded-xl border text-center text-xs">
                  <div>
                    <span className="text-[9px] text-gray-400 font-bold uppercase block">Crédito Obtido</span>
                    <strong className="text-[#1351b4] font-extrabold text-xs">
                      R$ {story.creditAmount.toLocaleString('pt-BR')}
                    </strong>
                  </div>
                  <div>
                    <span className="text-[9px] text-gray-400 font-bold uppercase block">Empregos</span>
                    <strong className="text-emerald-700 font-extrabold text-xs">
                      +{story.jobsCreated} {story.jobsCreated === 1 ? 'Vaga' : 'Vagas'}
                    </strong>
                  </div>
                  <div>
                    <span className="text-[9px] text-gray-400 font-bold uppercase block">Crescimento</span>
                    <strong className="text-purple-900 font-extrabold text-xs">
                      +{story.growthPercentage}%
                    </strong>
                  </div>
                </div>

                {/* Linha do PROGER e Curso */}
                <div className="space-y-1 text-[11px]">
                  <div className="flex items-center space-x-1.5 text-gray-700">
                    <DollarSign className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="truncate"><strong>Linha:</strong> {story.creditLineUsed}</span>
                  </div>

                  <div className="flex items-center space-x-1.5 text-gray-700">
                    <BookOpen className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span className="truncate"><strong>Curso:</strong> {story.courseTaken}</span>
                  </div>
                </div>
              </div>

              {/* Ação do Card */}
              <div className="px-5 py-3 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
                <span className="text-[10px] text-gray-400 font-medium">História Oficial MTE</span>
                <button
                  onClick={() => setSelectedStory(story)}
                  className="bg-[#1351b4] hover:bg-[#0c326f] text-white font-bold text-xs px-3.5 py-1.5 rounded-lg flex items-center space-x-1 transition shadow-xs"
                >
                  <span>Ler História Completa</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 4. MODAL DE VISUALIZAÇÃO DETALHADA DA HISTÓRIA */}
      {selectedStory && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full my-8 border border-gray-200 overflow-hidden animate-scaleIn space-y-0">
            {/* Cabeçalho do Modal */}
            <div className="bg-gradient-to-r from-[#071d41] to-[#1351b4] text-white p-6 relative">
              <button
                onClick={() => setSelectedStory(null)}
                className="absolute top-4 right-4 text-gray-300 hover:text-white bg-black/20 p-1.5 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-2 pr-6">
                <div className="inline-flex items-center space-x-2 bg-yellow-400 text-blue-950 font-black text-[10px] px-2.5 py-0.5 rounded-full uppercase">
                  <span>{selectedStory.city} / {selectedStory.state} • {selectedStory.region}</span>
                </div>

                <h2 className="text-xl md:text-2xl font-black leading-snug">
                  {selectedStory.storyTitle}
                </h2>

                <p className="text-xs text-blue-100">
                  Empreendedor(a): <strong>{selectedStory.entrepreneurName}</strong> ({selectedStory.businessName})
                </p>
              </div>
            </div>

            {/* Conteúdo do Modal */}
            <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto text-xs sm:text-sm text-gray-700">
              {/* Métricas e Selos */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-gray-50 p-4 rounded-xl border text-center">
                <div>
                  <span className="text-[10px] text-gray-400 uppercase font-bold block">Crédito Acessado</span>
                  <strong className="text-[#1351b4] font-black text-sm sm:text-base">
                    R$ {selectedStory.creditAmount.toLocaleString('pt-BR')}
                  </strong>
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 uppercase font-bold block">Empregos Gerados</span>
                  <strong className="text-emerald-700 font-black text-sm sm:text-base">
                    +{selectedStory.jobsCreated} Vagas
                  </strong>
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 uppercase font-bold block">Crescimento Vendas</span>
                  <strong className="text-purple-900 font-black text-sm sm:text-base">
                    +{selectedStory.growthPercentage}%
                  </strong>
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 uppercase font-bold block">Perfil MTE</span>
                  <strong className="text-amber-800 font-extrabold text-xs">
                    {selectedStory.enterpriseType}
                  </strong>
                </div>
              </div>

              {/* Citação em Destaque */}
              <div className="bg-blue-50 border-l-4 border-[#1351b4] p-4 rounded-r-xl space-y-1">
                <Quote className="w-6 h-6 text-[#1351b4]/40" />
                <p className="font-semibold text-blue-950 italic text-sm">
                  "{selectedStory.quote}"
                </p>
                <span className="text-[11px] text-[#1351b4] font-bold block text-right">
                  — {selectedStory.entrepreneurName}
                </span>
              </div>

              {/* História Completa */}
              <div className="space-y-2">
                <h3 className="font-extrabold text-gray-900 text-sm border-b pb-1">
                  História de Transformação do Negócio
                </h3>
                <p className="text-gray-700 leading-relaxed text-xs sm:text-sm">
                  {selectedStory.fullStory}
                </p>
              </div>

              {/* Impacto da Formalização */}
              <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl space-y-1">
                <h4 className="font-extrabold text-emerald-900 text-xs flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Impacto da Formalização & Legalização no Portal</span>
                </h4>
                <p className="text-xs text-emerald-900 leading-relaxed">
                  {selectedStory.formalizationImpact}
                </p>
              </div>

              {/* Detalhes de Crédito e Curso */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border text-xs">
                <div>
                  <span className="text-[10px] font-bold text-gray-500 uppercase block">Linha de Crédito Utilizada</span>
                  <strong className="text-[#1351b4] font-bold text-xs">{selectedStory.creditLineUsed}</strong>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-gray-500 uppercase block">Curso MTE Concluído</span>
                  <strong className="text-purple-900 font-bold text-xs">{selectedStory.courseTaken}</strong>
                </div>
              </div>
            </div>

            {/* Rodapé do Modal */}
            <div className="p-4 bg-gray-100 border-t flex justify-end">
              <button
                onClick={() => setSelectedStory(null)}
                className="bg-[#071d41] hover:bg-blue-900 text-white font-bold text-xs px-6 py-2.5 rounded-lg transition"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 5. MODAL DE FORMULÁRIO PARA CADASTRAR NOVA HISTÓRIA (Apenas usuários autenticados) */}
      {showSubmitModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full my-8 border border-gray-200 overflow-hidden animate-scaleIn">
            <div className="bg-gradient-to-r from-[#071d41] to-[#1351b4] text-white p-5 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <PlusCircle className="w-5 h-5 text-yellow-400" />
                <h2 className="font-extrabold text-base md:text-lg">
                  Cadastrar Sua História de Sucesso com o PROGER
                </h2>
              </div>

              <button
                onClick={() => setShowSubmitModal(false)}
                className="text-gray-300 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submitSuccess ? (
              <div className="p-8 text-center space-y-4">
                <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto animate-bounce" />
                <h3 className="text-xl font-black text-gray-900">
                  História de Sucesso Cadastrada com Sucesso!
                </h3>
                <p className="text-xs text-gray-600 max-w-md mx-auto">
                  Agradecemos seu depoimento. Sua história foi enviada para a curadoria do Ministério do Trabalho e Emprego para inspirar novos empreendedores em todo o país.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmitStory} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-gray-800 mb-1">
                      Seu Nome Completo <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Carlos Eduardo de Oliveira"
                      value={formEntrepreneurName}
                      onChange={(e) => setFormEntrepreneurName(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2 text-xs focus:ring-2 focus:ring-[#1351b4]"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-gray-800 mb-1">
                      Nome da Sua Empresa / Negócio <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Oficina Mecânica Padrão MEI"
                      value={formBusinessName}
                      onChange={(e) => setFormBusinessName(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2 text-xs focus:ring-2 focus:ring-[#1351b4]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block font-bold text-gray-800 mb-1">Perfil do Negócio</label>
                    <select
                      value={formEnterpriseType}
                      onChange={(e) => setFormEnterpriseType(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2 text-xs font-semibold focus:ring-2 focus:ring-[#1351b4]"
                    >
                      <option value="MEI">MEI</option>
                      <option value="ME">Microempresa (ME)</option>
                      <option value="Mulher Empreendedora">Mulher Empreendedora</option>
                      <option value="Pequeno Produtor Rural">Pequeno Produtor Rural</option>
                      <option value="Jovem Empreendedor">Jovem Empreendedor</option>
                      <option value="Cooperativa">Cooperativa</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-gray-800 mb-1">Setor Econômico</label>
                    <select
                      value={formSector}
                      onChange={(e) => setFormSector(e.target.value as EconomicSector)}
                      className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2 text-xs font-semibold focus:ring-2 focus:ring-[#1351b4]"
                    >
                      <option value="Urbano">Urbano</option>
                      <option value="Rural">Rural</option>
                      <option value="Turismo">Turismo</option>
                      <option value="Exportação">Exportação</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-gray-800 mb-1">Região e Estado (UF)</label>
                    <div className="flex space-x-1">
                      <select
                        value={formRegion}
                        onChange={(e) => setFormRegion(e.target.value)}
                        className="w-1/2 bg-gray-50 border border-gray-300 rounded-lg p-2 text-xs font-semibold focus:ring-2 focus:ring-[#1351b4]"
                      >
                        <option value="Norte">Norte</option>
                        <option value="Nordeste">Nordeste</option>
                        <option value="Centro-Oeste">Centro-Oeste</option>
                        <option value="Sudeste">Sudeste</option>
                        <option value="Sul">Sul</option>
                      </select>
                      <input
                        type="text"
                        placeholder="UF"
                        value={formState}
                        onChange={(e) => setFormState(e.target.value.toUpperCase())}
                        maxLength={2}
                        className="w-1/2 bg-gray-50 border border-gray-300 rounded-lg p-2 text-xs uppercase font-bold text-center focus:ring-2 focus:ring-[#1351b4]"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-gray-800 mb-1">Cidade</label>
                  <input
                    type="text"
                    placeholder="Ex: Salvador, Ribeirão Preto..."
                    value={formCity}
                    onChange={(e) => setFormCity(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2 text-xs focus:ring-2 focus:ring-[#1351b4]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-800 mb-1">
                    Título da sua História <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Como a ampliação do maquinário triplicou minhas vendas"
                    value={formStoryTitle}
                    onChange={(e) => setFormStoryTitle(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2 text-xs focus:ring-2 focus:ring-[#1351b4]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-800 mb-1">
                    Resumo Curto (Aparece no card) <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows={2}
                    required
                    placeholder="Descreva brevemente como o PROGER ajudou seu negócio..."
                    value={formSummary}
                    onChange={(e) => setFormSummary(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2 text-xs focus:ring-2 focus:ring-[#1351b4]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-800 mb-1">Depoimento Detalhado Completo</label>
                  <textarea
                    rows={4}
                    placeholder="Conte o início da sua trajetória, como formalizou seu negócio, a experiência com os cursos do MTE e o impacto do crédito obtido..."
                    value={formFullStory}
                    onChange={(e) => setFormFullStory(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2 text-xs focus:ring-2 focus:ring-[#1351b4]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block font-bold text-gray-800 mb-1">Valor Obtido (R$)</label>
                    <input
                      type="number"
                      value={formCreditAmount}
                      onChange={(e) => setFormCreditAmount(Number(e.target.value))}
                      className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2 text-xs focus:ring-2 focus:ring-[#1351b4]"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-gray-800 mb-1">Empregos Gerados</label>
                    <input
                      type="number"
                      value={formJobsCreated}
                      onChange={(e) => setFormJobsCreated(Number(e.target.value))}
                      className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2 text-xs focus:ring-2 focus:ring-[#1351b4]"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-gray-800 mb-1">Crescimento Est. (%)</label>
                    <input
                      type="number"
                      value={formGrowthPercentage}
                      onChange={(e) => setFormGrowthPercentage(Number(e.target.value))}
                      className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2 text-xs focus:ring-2 focus:ring-[#1351b4]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-gray-800 mb-1">Uma Frase Marcante ou Mensagem (Frase de Efeito)</label>
                  <input
                    type="text"
                    placeholder="Ex: Ter acesso ao crédito orientado do FAT mudou a realidade da minha família."
                    value={formQuote}
                    onChange={(e) => setFormQuote(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2 text-xs focus:ring-2 focus:ring-[#1351b4]"
                  />
                </div>

                <div className="pt-3 border-t flex justify-end space-x-2">
                  <button
                    type="button"
                    onClick={() => setShowSubmitModal(false)}
                    className="px-4 py-2 border border-gray-300 rounded-lg font-bold text-gray-700 hover:bg-gray-100 transition"
                  >
                    Cancelar
                  </button>

                  <button
                    type="submit"
                    className="px-6 py-2 bg-[#1351b4] hover:bg-[#0c326f] text-white font-bold rounded-lg transition shadow-md flex items-center space-x-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-yellow-300" />
                    <span>Enviar História ao MTE</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
