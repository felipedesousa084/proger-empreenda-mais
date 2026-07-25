import React, { useState } from 'react';
import {
  CreditLine,
  QuizFilterAnswers,
  EnterpriseType,
  EconomicSector,
  BusinessNeedCategory,
  UserRole,
  QuizSavedRecord
} from '../types';
import { mockCreditLines, mockCourseTrails, mockSavedQuizRecords } from '../data/mockData';
import {
  Sparkles,
  ArrowRight,
  CheckCircle,
  HelpCircle,
  Building,
  TrendingUp,
  DollarSign,
  Award,
  AlertTriangle,
  FileText,
  Clock,
  ShieldCheck,
  ChevronRight,
  RotateCcw,
  BookOpen,
  Send,
  BarChart2,
  Lock,
  BookmarkPlus
} from 'lucide-react';

interface QuizCreditProps {
  userRole: UserRole;
  onNavigate: (tab: string, extraData?: any) => void;
  savedQuizRecords: QuizSavedRecord[];
  setSavedQuizRecords: React.Dispatch<React.SetStateAction<QuizSavedRecord[]>>;
}

export const QuizCredit: React.FC<QuizCreditProps> = ({
  userRole,
  onNavigate,
  savedQuizRecords,
  setSavedQuizRecords
}) => {
  const [step, setStep] = useState<number>(1);
  const [answers, setAnswers] = useState<QuizFilterAnswers>({
    enterpriseType: 'MEI',
    isFormalized: true,
    sector: 'Urbano',
    annualRevenue: 'Até R$ 81.000,00',
    businessNeed: 'Capital de Giro',
    specificNeedDetail: '',
    requestedAmount: 30000,
    requestedTermMonths: 24
  });

  const [savedSuccessMsg, setSavedSuccessMsg] = useState<string | null>(null);

  // Filter credit lines matching quiz answers
  const filteredLines = mockCreditLines.filter((line) => {
    let matchesType = true;
    if (answers.enterpriseType) {
      matchesType = line.targetAudience.includes(answers.enterpriseType as EnterpriseType);
    }

    let matchesSector = true;
    if (answers.sector) {
      matchesSector = line.sectors.includes(answers.sector as EconomicSector);
    }

    let matchesNeed = true;
    if (answers.businessNeed) {
      matchesNeed = line.categories.includes(answers.businessNeed as BusinessNeedCategory);
    }

    return matchesType && matchesSector && matchesNeed;
  });

  // Fallback lines if no strict match
  const displayLines = filteredLines.length > 0 ? filteredLines : mockCreditLines.slice(0, 2);

  const handleSaveQuiz = () => {
    if (userRole === 'visitor') {
      alert('Para salvar suas respostas, efetue login com sua conta Gov.br!');
      return;
    }

    const newRecord: QuizSavedRecord = {
      id: `quiz-rec-${Date.now()}`,
      date: new Date().toISOString(),
      answers: { ...answers },
      suggestedLineIds: displayLines.map((l) => l.id)
    };

    setSavedQuizRecords([newRecord, ...savedQuizRecords]);
    setSavedSuccessMsg('Respostas salvas com sucesso em seu histórico Gov.br!');
    setTimeout(() => setSavedSuccessMsg(null), 4000);
  };

  const handleLoadSavedQuiz = (record: QuizSavedRecord) => {
    setAnswers(record.answers);
    setStep(4);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 animate-fadeIn">
      {/* Cabeçalho da Seção */}
      <div className="bg-gradient-to-r from-[#071d41] to-[#1351b4] text-white p-6 rounded-xl shadow-lg border-b-4 border-yellow-400">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 bg-yellow-400/20 text-yellow-300 font-bold text-xs px-3 py-1 rounded-full border border-yellow-400/40 mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Diagnóstico Inteligente MTE</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black tracking-tight">
              Quiz de Sugestão de Linhas de Crédito PROGER
            </h1>
            <p className="text-sm text-blue-100 max-w-2xl mt-1">
              Responda a perguntas simples sobre o perfil da sua empresa para obter indicações sob medida de linhas de crédito subsidiadas pelo <strong>FAT (Fundo de Amparo ao Trabalhador)</strong>.
            </p>
          </div>

          {userRole !== 'visitor' && savedQuizRecords.length > 0 && (
            <div className="bg-white/10 backdrop-blur-xs p-3 rounded-lg border border-white/20 text-xs">
              <span className="font-bold text-yellow-300 block mb-1">
                Últimos Quizzes Salvos (3 meses)
              </span>
              <div className="space-y-1">
                {savedQuizRecords.slice(0, 2).map((rec) => (
                  <button
                    key={rec.id}
                    onClick={() => handleLoadSavedQuiz(rec)}
                    className="w-full text-left bg-blue-900/60 hover:bg-yellow-400 hover:text-blue-900 px-2 py-1 rounded text-[11px] transition flex items-center justify-between"
                  >
                    <span>
                      {rec.answers.enterpriseType} ({rec.answers.businessNeed})
                    </span>
                    <span className="text-[10px] opacity-80">
                      {new Date(rec.date).toLocaleDateString('pt-BR')}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Stepper Visual */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center justify-between max-w-2xl mx-auto text-xs font-semibold">
          <div className={`flex items-center space-x-2 ${step >= 1 ? 'text-[#1351b4]' : 'text-gray-400'}`}>
            <span className={`w-7 h-7 rounded-full flex items-center justify-center font-bold ${step >= 1 ? 'bg-[#1351b4] text-white' : 'bg-gray-200'}`}>
              1
            </span>
            <span className="hidden sm:inline">Perfil do Negócio</span>
          </div>
          <div className={`h-0.5 w-12 sm:w-20 ${step >= 2 ? 'bg-[#1351b4]' : 'bg-gray-200'}`} />
          <div className={`flex items-center space-x-2 ${step >= 2 ? 'text-[#1351b4]' : 'text-gray-400'}`}>
            <span className={`w-7 h-7 rounded-full flex items-center justify-center font-bold ${step >= 2 ? 'bg-[#1351b4] text-white' : 'bg-gray-200'}`}>
              2
            </span>
            <span className="hidden sm:inline">Necessidade do Crédito</span>
          </div>
          <div className={`h-0.5 w-12 sm:w-20 ${step >= 3 ? 'bg-[#1351b4]' : 'bg-gray-200'}`} />
          <div className={`flex items-center space-x-2 ${step >= 3 ? 'text-[#1351b4]' : 'text-gray-400'}`}>
            <span className={`w-7 h-7 rounded-full flex items-center justify-center font-bold ${step >= 3 ? 'bg-[#1351b4] text-white' : 'bg-gray-200'}`}>
              3
            </span>
            <span className="hidden sm:inline">Formalização</span>
          </div>
          <div className={`h-0.5 w-12 sm:w-20 ${step >= 4 ? 'bg-[#1351b4]' : 'bg-gray-200'}`} />
          <div className={`flex items-center space-x-2 ${step >= 4 ? 'text-[#1351b4]' : 'text-gray-400'}`}>
            <span className={`w-7 h-7 rounded-full flex items-center justify-center font-bold ${step >= 4 ? 'bg-[#1351b4] text-white' : 'bg-gray-200'}`}>
              4
            </span>
            <span>Sugestões</span>
          </div>
        </div>
      </div>

      {/* Formulário do Quiz - Passo 1 */}
      {step === 1 && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 space-y-6 animate-fadeIn">
          <h2 className="text-xl font-extrabold text-[#071d41] border-b pb-3 flex items-center space-x-2">
            <Building className="w-5 h-5 text-[#1351b4]" />
            <span>Passo 1: Qual o perfil do seu empreendimento?</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Tipo de Empreendimento */}
            <div>
              <label className="block text-sm font-bold text-gray-800 mb-2">
                Tipo de Porte / Categoria Jurídica <span className="text-red-500">*</span>
              </label>
              <select
                value={answers.enterpriseType}
                onChange={(e) => setAnswers({ ...answers, enterpriseType: e.target.value as EnterpriseType })}
                className="w-full bg-gray-50 border border-gray-300 rounded-lg p-3 text-sm text-gray-800 font-medium focus:ring-2 focus:ring-[#1351b4] focus:bg-white focus:outline-none"
              >
                <option value="MEI">MEI - Microempreendedor Individual</option>
                <option value="ME">ME - Microempresa</option>
                <option value="EPP">EPP - Empresa de Pequeno Porte</option>
                <option value="Trabalhador Autônomo">Trabalhador Autônomo / Sem CNPJ</option>
                <option value="Pequeno Produtor Rural">Pequeno Produtor Rural / Sítio / Fazenda</option>
                <option value="Cooperativa">Cooperativa</option>
                <option value="Associação">Associação</option>
                <option value="Jovem Empreendedor">Jovem Empreendedor (18 a 29 anos)</option>
              </select>
            </div>

            {/* Setor Econômico */}
            <div>
              <label className="block text-sm font-bold text-gray-800 mb-2">
                Setor Econômico Principal <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(['Urbano', 'Rural', 'Turismo', 'Exportação'] as EconomicSector[]).map((sec) => (
                  <button
                    type="button"
                    key={sec}
                    onClick={() => setAnswers({ ...answers, sector: sec })}
                    className={`p-3 rounded-lg text-xs font-bold border transition text-left ${
                      answers.sector === sec
                        ? 'bg-[#1351b4] text-white border-blue-900 shadow-sm'
                        : 'bg-gray-50 text-gray-700 border-gray-300 hover:bg-gray-100'
                    }`}
                  >
                    {sec}
                  </button>
                ))}
              </div>
            </div>

            {/* Faturamento Anual Bruto */}
            <div className="md:col-span-2">
              <label className="block text-sm font-bold text-gray-800 mb-2">
                Faixa de Faturamento Anual Bruto Estimado
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  'Até R$ 81.000,00 (Limite MEI)',
                  'Até R$ 360.000,00 (Microempresa)',
                  'Até R$ 4.800.000,00 (EPP)',
                  'Até R$ 10.000.000,00 (Cooperativa/Associação)',
                  'Sem faturamento formal (Em início de atividade)'
                ].map((rev) => (
                  <button
                    type="button"
                    key={rev}
                    onClick={() => setAnswers({ ...answers, annualRevenue: rev })}
                    className={`p-3 rounded-lg text-xs font-semibold border transition text-left ${
                      answers.annualRevenue === rev
                        ? 'bg-blue-50 border-[#1351b4] text-[#1351b4] ring-2 ring-blue-500/20'
                        : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    {rev}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <button
              onClick={() => setStep(2)}
              className="bg-[#1351b4] hover:bg-[#0c326f] text-white px-6 py-2.5 rounded-lg font-bold text-sm flex items-center space-x-2 transition shadow-md"
            >
              <span>Avançar para Necessidades</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Formulário do Quiz - Passo 2 */}
      {step === 2 && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 space-y-6 animate-fadeIn">
          <h2 className="text-xl font-extrabold text-[#071d41] border-b pb-3 flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-[#1351b4]" />
            <span>Passo 2: Qual a sua necessidade atual de crédito?</span>
          </h2>

          <div className="space-y-6">
            {/* Categoria da Necessidade */}
            <div>
              <label className="block text-sm font-bold text-gray-800 mb-2">
                Objetivo Principal do Financiamento <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    type: 'Investimento',
                    title: 'Investimento Produtivo',
                    desc: 'Reformas, modernização, compra de máquinas, frota, softwares, energia solar e ampliação.'
                  },
                  {
                    type: 'Capital de Giro',
                    title: 'Capital de Giro',
                    desc: 'Suprir caixa da empresa, estoque, pagar fornecedores e custear despesas operacionais correntes.'
                  },
                  {
                    type: 'Custeio',
                    title: 'Custeio Agro/Produtivo',
                    desc: 'Compra de insumos agrícolas, sementes, ração, fertilizantes, defensivos e vacinas.'
                  }
                ].map((item) => (
                  <button
                    type="button"
                    key={item.type}
                    onClick={() => setAnswers({ ...answers, businessNeed: item.type as BusinessNeedCategory })}
                    className={`p-4 rounded-xl border text-left transition ${
                      answers.businessNeed === item.type
                        ? 'bg-blue-50 border-[#1351b4] text-[#1351b4] ring-2 ring-blue-500/20'
                        : 'bg-gray-50 border-gray-200 text-gray-800 hover:bg-gray-100'
                    }`}
                  >
                    <div className="font-extrabold text-sm mb-1">{item.title}</div>
                    <p className="text-xs text-gray-600 leading-relaxed">{item.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Valor pretendido e Prazo */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-gray-50 p-4 rounded-xl border border-gray-200">
              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Valor Pretendido: <strong className="text-[#1351b4] text-base">R$ {answers.requestedAmount.toLocaleString('pt-BR')}</strong>
                </label>
                <input
                  type="range"
                  min={5000}
                  max={1000000}
                  step={5000}
                  value={answers.requestedAmount}
                  onChange={(e) => setAnswers({ ...answers, requestedAmount: Number(e.target.value) })}
                  className="w-full accent-[#1351b4]"
                />
                <div className="flex justify-between text-[10px] text-gray-500 font-medium mt-1">
                  <span>R$ 5.000</span>
                  <span>R$ 500.000</span>
                  <span>R$ 1.000.000+</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Prazo Desejado de Pagamento: <strong className="text-[#1351b4] text-base">{answers.requestedTermMonths} meses</strong>
                </label>
                <input
                  type="range"
                  min={12}
                  max={72}
                  step={6}
                  value={answers.requestedTermMonths}
                  onChange={(e) => setAnswers({ ...answers, requestedTermMonths: Number(e.target.value) })}
                  className="w-full accent-[#1351b4]"
                />
                <div className="flex justify-between text-[10px] text-gray-500 font-medium mt-1">
                  <span>12 Meses (1 ano)</span>
                  <span>36 Meses</span>
                  <span>72 Meses (6 anos)</span>
                </div>
              </div>
            </div>

            {/* Detalhe da aplicação */}
            <div>
              <label className="block text-sm font-bold text-gray-800 mb-1">
                Descreva brevemente o destino do recurso (Opcional):
              </label>
              <input
                type="text"
                placeholder="Ex: Compra de 2 fornos industriais e reforma da fachada do estabelecimento"
                value={answers.specificNeedDetail}
                onChange={(e) => setAnswers({ ...answers, specificNeedDetail: e.target.value })}
                className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-[#1351b4] focus:bg-white"
              />
            </div>
          </div>

          <div className="pt-4 flex items-center justify-between">
            <button
              onClick={() => setStep(1)}
              className="text-gray-600 hover:text-gray-900 text-sm font-semibold flex items-center space-x-1"
            >
              <span>Voltar</span>
            </button>
            <button
              onClick={() => setStep(3)}
              className="bg-[#1351b4] hover:bg-[#0c326f] text-white px-6 py-2.5 rounded-lg font-bold text-sm flex items-center space-x-2 transition shadow-md"
            >
              <span>Avançar para Formalização</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Formulário do Quiz - Passo 3 */}
      {step === 3 && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 space-y-6 animate-fadeIn">
          <h2 className="text-xl font-extrabold text-[#071d41] border-b pb-3 flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-[#1351b4]" />
            <span>Passo 3: Situação de Formalização e Registro</span>
          </h2>

          <div className="space-y-4">
            <p className="text-sm text-gray-700">
              Para obtenção dos financiamentos do PROGER com recursos do FAT, é necessária a formalização jurídica (CNPJ ativo como MEI, ME, EPP ou CAF no setor rural).
            </p>

            <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl space-y-3">
              <span className="font-bold text-[#071d41] text-sm block">
                Você já possui registro formal ativo?
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setAnswers({ ...answers, isFormalized: true })}
                  className={`p-3 rounded-lg border text-left font-bold text-xs transition flex items-center space-x-2 ${
                    answers.isFormalized
                      ? 'bg-[#1351b4] text-white border-blue-900'
                      : 'bg-white text-gray-800 border-gray-300 hover:bg-gray-100'
                  }`}
                >
                  <CheckCircle className="w-4 h-4 text-yellow-300 shrink-0" />
                  <span>Sim, possuo CNPJ ativo / MEI / Inscrição Produtor</span>
                </button>

                <button
                  type="button"
                  onClick={() => setAnswers({ ...answers, isFormalized: false })}
                  className={`p-3 rounded-lg border text-left font-bold text-xs transition flex items-center space-x-2 ${
                    !answers.isFormalized
                      ? 'bg-[#1351b4] text-white border-blue-900'
                      : 'bg-white text-gray-800 border-gray-300 hover:bg-gray-100'
                  }`}
                >
                  <AlertTriangle className="w-4 h-4 text-yellow-400 shrink-0" />
                  <span>Ainda não sou formalizado / Trabalho informal</span>
                </button>
              </div>
            </div>

            {!answers.isFormalized && (
              <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg text-xs text-amber-900 space-y-1">
                <span className="font-bold flex items-center space-x-1 text-amber-900">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  <span>Atenção: Formalização Gratuita pelo Governo Federal</span>
                </span>
                <p>
                  Não se preocupe! A plataforma PROGER Empreenda+ disponibiliza tutoriais gratuitos passo a passo para você abrir seu MEI ou emitir o CAF em poucos minutos e garantir acesso imediato aos créditos!
                </p>
              </div>
            )}
          </div>

          <div className="pt-4 flex items-center justify-between border-t">
            <button
              onClick={() => setStep(2)}
              className="text-gray-600 hover:text-gray-900 text-sm font-semibold"
            >
              Voltar
            </button>
            <button
              onClick={() => setStep(4)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-lg font-black text-sm flex items-center space-x-2 transition shadow-lg"
            >
              <Sparkles className="w-4 h-4 text-yellow-300" />
              <span>Gerar Sugestões de Linhas de Crédito</span>
            </button>
          </div>
        </div>
      )}

      {/* RESULTADO DO QUIZ - PASSO 4 */}
      {step === 4 && (
        <div className="space-y-8 animate-fadeIn">
          {savedSuccessMsg && (
            <div className="bg-emerald-100 border border-emerald-400 text-emerald-800 px-4 py-3 rounded-xl text-sm font-bold flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-emerald-600" />
                <span>{savedSuccessMsg}</span>
              </div>
            </div>
          )}

          {/* Banner de Chamada para Salvar / Autenticar (Item 1.F e 2.A) */}
          <div className="bg-gradient-to-r from-[#071d41] to-blue-900 text-white p-5 rounded-xl shadow-md border-l-4 border-yellow-400 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-yellow-300 font-extrabold text-xs uppercase tracking-wider block">
                Garantia e Acompanhamento Oficial MTE
              </span>
              <h3 className="text-lg font-bold">
                {userRole === 'visitor'
                  ? 'Autentique-se com Gov.br para salvar esse diagnóstico!'
                  : 'Salvar este resultado de Quiz no seu histórico de 3 meses'}
              </h3>
              <p className="text-xs text-blue-200">
                {userRole === 'visitor'
                  ? 'Ao entrar com o Gov.br, você poderá protocolar pedidos de crédito diretamente nos bancos operadores e acumular pontos em cursos para descontos de juros.'
                  : 'Respostas salvas ficam disponíveis por 3 meses para envio rápido de propostas de financiamento aos bancos parceiros.'}
              </p>
            </div>

            <div className="flex items-center space-x-2 shrink-0">
              {userRole === 'visitor' ? (
                <button
                  onClick={() => alert('Clique no botão "Entrar com gov.br" no topo para alterar seu perfil!')}
                  className="bg-yellow-400 hover:bg-yellow-300 text-blue-950 px-4 py-2 rounded-lg font-black text-xs transition flex items-center space-x-1.5 shadow-md"
                >
                  <Lock className="w-4 h-4" />
                  <span>Entrar com Gov.br</span>
                </button>
              ) : (
                <button
                  onClick={handleSaveQuiz}
                  className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg font-bold text-xs transition flex items-center space-x-1.5 shadow-md"
                >
                  <BookmarkPlus className="w-4 h-4 text-yellow-300" />
                  <span>Salvar no Meu Perfil</span>
                </button>
              )}

              <button
                onClick={() => setStep(1)}
                className="bg-white/10 hover:bg-white/20 text-white px-3 py-2 rounded-lg font-semibold text-xs flex items-center space-x-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Refazer</span>
              </button>
            </div>
          </div>

          {/* Alerta de Não Formalizado (Item 1.E) */}
          {!answers.isFormalized && (
            <div className="bg-amber-50 border-2 border-amber-300 p-5 rounded-xl text-amber-900 space-y-3 shadow-sm">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-extrabold text-base text-amber-900">
                    Sua empresa ainda não é formalizada? Acesse a Trilha de Formalização Gratuita!
                  </h4>
                  <p className="text-xs text-amber-800 mt-1 leading-relaxed">
                    Você selecionou que trabalha de forma autônoma ou sem CNPJ. Para ter direito às taxas reduzidas do PROGER (a partir de 6,5% a.a.), conclua a formalização como MEI ou obtenha seu CAF Rural.
                  </p>
                </div>
              </div>
              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => onNavigate('formalization')}
                  className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg font-bold text-xs flex items-center space-x-2"
                >
                  <span>Ver Tutoriais de Abertura de MEI / CAF</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* 1. SEÇÃO DE LINHAS DE CRÉDITO SUGERIDAS (Item 1.B) */}
          <div className="space-y-4">
            <h3 className="text-xl font-extrabold text-[#071d41] flex items-center space-x-2">
              <CheckCircle className="w-6 h-6 text-emerald-600" />
              <span>Linhas de Crédito do PROGER Recomendadas para Seu Perfil</span>
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {displayLines.map((line) => (
                <div
                  key={line.id}
                  className="bg-white rounded-xl shadow-md border-2 border-blue-100 hover:border-[#1351b4] transition p-6 space-y-4 relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 bg-[#1351b4] text-yellow-300 font-extrabold text-[10px] px-3 py-1 rounded-bl-lg uppercase tracking-wider">
                    FAT / MTE Subsidiado
                  </div>

                  <div>
                    <span className="text-xs font-bold text-[#1351b4] bg-blue-50 px-2 py-0.5 rounded">
                      {line.fundingSource}
                    </span>
                    <h4 className="text-lg font-black text-gray-900 mt-1">{line.name}</h4>
                    <p className="text-xs text-gray-600 mt-1 leading-relaxed">{line.description}</p>
                  </div>

                  {/* Grid de condições do crédito */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-gray-50 p-3 rounded-lg border text-center text-xs">
                    <div>
                      <span className="text-[10px] text-gray-500 block uppercase font-bold">Limite Máximo</span>
                      <strong className="text-blue-900 font-black">
                        R$ {line.maxAmount.toLocaleString('pt-BR')}
                      </strong>
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-500 block uppercase font-bold">Taxa de Juros</span>
                      <strong className="text-emerald-700 font-black text-sm">
                        {line.interestRateAnnual}% a.a.
                      </strong>
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-500 block uppercase font-bold">Carência</span>
                      <strong className="text-gray-800 font-extrabold">
                        {line.gracePeriodMonths} meses
                      </strong>
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-500 block uppercase font-bold">Prazo Total</span>
                      <strong className="text-gray-800 font-extrabold">
                        {line.maxTermMonths} meses
                      </strong>
                    </div>
                  </div>

                  {/* Bancos Operadores */}
                  <div className="text-xs text-gray-600">
                    <span className="font-bold text-gray-800 block mb-1">Bancos Financiadores Operadores:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {line.participatingBanks.map((bank) => (
                        <span key={bank} className="bg-gray-200 text-gray-800 px-2 py-0.5 rounded font-semibold text-[11px]">
                          {bank}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Botões de Ação Directa */}
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-2 border-t">
                    <button
                      onClick={() => onNavigate('trails', { lineId: line.id })}
                      className="w-full sm:w-auto text-xs text-[#1351b4] font-bold hover:underline flex items-center justify-center space-x-1 py-1"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Ver Trilhas de Capacitação</span>
                    </button>

                    <button
                      onClick={() => onNavigate('applications', { lineId: line.id, amount: answers.requestedAmount })}
                      className="w-full sm:w-auto bg-[#1351b4] hover:bg-[#0c326f] text-white px-4 py-2 rounded-lg font-bold text-xs flex items-center justify-center space-x-1.5 shadow-sm"
                    >
                      <span>Solicitar Crédito Agora</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 2. COMPARAÇÃO FAT VS MERCADO TRADICIONAL (Item 1.C) */}
          <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200 space-y-4">
            <div className="border-b pb-3">
              <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider">
                Vantagem do Fundo de Amparo ao Trabalhador (FAT)
              </span>
              <h3 className="text-xl font-extrabold text-[#071d41] mt-1 flex items-center space-x-2">
                <BarChart2 className="w-5 h-5 text-[#1351b4]" />
                <span>Comparativo de Economia: PROGER vs Bancos Tradicionais</span>
              </h3>
              <p className="text-xs text-gray-600 mt-1">
                Veja o impacto financeiro real da taxa bonificada do PROGER (MTE) em comparação com taxas de mercado privado para R$ {answers.requestedAmount.toLocaleString('pt-BR')} em {answers.requestedTermMonths} meses:
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-gray-100 text-gray-800 font-bold border-b">
                    <th className="p-3">Opção de Crédito</th>
                    <th className="p-3">Taxa Média de Juros</th>
                    <th className="p-3">Carência de Pagamento</th>
                    <th className="p-3">Custo Total Est. Juros</th>
                    <th className="p-3 text-right">Economia no PROGER</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-gray-700">
                  <tr className="bg-emerald-50/60 font-bold border-l-4 border-emerald-500">
                    <td className="p-3 text-[#1351b4] flex items-center space-x-1.5">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      <span>PROGER (Recursos FAT / MTE)</span>
                    </td>
                    <td className="p-3 text-emerald-700 font-black text-sm">~8,5% a.a.</td>
                    <td className="p-3">Até 24 meses</td>
                    <td className="p-3">R$ {Math.round(answers.requestedAmount * 0.18).toLocaleString('pt-BR')}</td>
                    <td className="p-3 text-right text-emerald-700 font-extrabold text-sm">
                      Economia Máxima!
                    </td>
                  </tr>

                  <tr>
                    <td className="p-3 font-semibold text-gray-800">Empréstimo Comercial Privado (Itaú/Bradesco)</td>
                    <td className="p-3 text-red-600 font-bold">~24,5% a.a.</td>
                    <td className="p-3 text-gray-500">Sem carência ou 3 meses</td>
                    <td className="p-3 text-gray-800">R$ {Math.round(answers.requestedAmount * 0.52).toLocaleString('pt-BR')}</td>
                    <td className="p-3 text-right font-bold text-emerald-600">
                      - R$ {Math.round(answers.requestedAmount * 0.34).toLocaleString('pt-BR')} em juros
                    </td>
                  </tr>

                  <tr>
                    <td className="p-3 font-semibold text-gray-800">Financiamento Tradicional de Mercado</td>
                    <td className="p-3 text-red-600 font-bold">~28,0% a.a.</td>
                    <td className="p-3 text-gray-500">1 a 3 meses</td>
                    <td className="p-3 text-gray-800">R$ {Math.round(answers.requestedAmount * 0.60).toLocaleString('pt-BR')}</td>
                    <td className="p-3 text-right font-bold text-emerald-600">
                      - R$ {Math.round(answers.requestedAmount * 0.42).toLocaleString('pt-BR')} em juros
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg text-xs text-blue-900 border border-blue-200 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <DollarSign className="w-5 h-5 text-[#1351b4] shrink-0" />
                <span>
                  <strong>Economia Estimada:</strong> Ao escolher o PROGER MTE com recursos do FAT, sua empresa economiza cerca de <strong>R$ {Math.round(answers.requestedAmount * 0.34).toLocaleString('pt-BR')}</strong> em juros que permanecem no caixa do seu negócio!
                </span>
              </div>
            </div>
          </div>

          {/* 3. TRILHAS RECOMENDADAS (Item 1.D) */}
          <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-extrabold text-[#071d41] flex items-center space-x-2">
                <Award className="w-5 h-5 text-yellow-500" />
                <span>Trilhas de Capacitação Sugeridas para Esta Linha</span>
              </h3>
              <button
                onClick={() => onNavigate('trails')}
                className="text-xs text-[#1351b4] font-bold hover:underline"
              >
                Ver Todas as Trilhas MTE
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mockCourseTrails.slice(0, 2).map((trail) => (
                <div
                  key={trail.id}
                  className="bg-gray-50 rounded-xl p-4 border border-gray-200 hover:shadow-md transition space-y-3"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="bg-purple-100 text-purple-900 font-bold px-2 py-0.5 rounded">
                      {trail.category}
                    </span>
                    <span className="font-bold text-yellow-600 flex items-center space-x-1">
                      <Sparkles className="w-3 h-3" />
                      <span>+{trail.pointsReward} Pontos MTE</span>
                    </span>
                  </div>

                  <h4 className="font-bold text-gray-900 text-sm">{trail.title}</h4>
                  <p className="text-xs text-gray-600">{trail.description}</p>

                  <div className="bg-emerald-50 text-emerald-800 text-[11px] font-bold p-2 rounded border border-emerald-200">
                    Benefício no Crédito: {trail.discountBenefit}
                  </div>

                  <button
                    onClick={() => onNavigate('trails', { trailId: trail.id })}
                    className="w-full bg-white hover:bg-gray-100 text-[#1351b4] font-bold text-xs py-2 rounded border border-[#1351b4] flex items-center justify-center space-x-1"
                  >
                    <span>Acessar Conteúdo & Certificação</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
