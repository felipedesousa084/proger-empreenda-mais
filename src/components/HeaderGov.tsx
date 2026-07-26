import React, { useState } from 'react';
import { UserRole } from '../types';
import {
  Menu,
  X,
  Search,
  User,
  ShieldCheck,
  Eye,
  ZoomIn,
  ZoomOut,
  Building2,
  BarChart3,
  HelpCircle,
  Sparkles,
  CheckCircle2,
  ChevronDown,
  HeartHandshake,
  Bot
} from 'lucide-react';

interface HeaderGovProps {
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  highContrast: boolean;
  setHighContrast: (val: boolean) => void;
  fontSize: number;
  setFontSize: (size: number) => void;
  userName: string;
}

export const HeaderGov: React.FC<HeaderGovProps> = ({
  userRole,
  setUserRole,
  activeTab,
  setActiveTab,
  highContrast,
  setHighContrast,
  fontSize,
  setFontSize,
  userName
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const resetFontSize = () => setFontSize(100);
  const zoomIn = () => setFontSize(Math.min(fontSize + 10, 130));
  const zoomOut = () => setFontSize(Math.max(fontSize - 10, 80));

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="w-full shadow-sm sticky top-0 z-40 bg-white border-b border-gray-200">
      {/* 1. Barra GOV.BR Superior Oficial */}
      <div className="bg-[#071d41] text-white text-xs px-4 py-1.5 font-sans">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          {/* Logo e identificação gov.br */}
          <div className="flex items-center space-x-3">
            <a
              href="https://www.gov.br"
              target="_blank"
              rel="noreferrer"
              className="flex items-center space-x-1.5 font-bold tracking-tight hover:underline focus:outline-none focus:ring-2 focus:ring-yellow-400"
            >
              <span className="bg-yellow-400 text-blue-900 font-extrabold px-1 py-0.5 rounded text-[10px] uppercase">
                BRASIL
              </span>
              <span className="text-sm tracking-wide">gov.br</span>
            </a>
            <span className="hidden md:inline text-gray-400">|</span>
            <span className="hidden md:inline text-gray-300 font-medium">
              Ministério do Trabalho e Emprego (MTE)
            </span>
          </div>

          {/* Ferramentas de Acessibilidade do GOV.BR */}
          <div className="flex items-center space-x-3 text-[11px] text-gray-200">
            {/* Atalhos de navegação */}
            <div className="hidden lg:flex items-center space-x-2 border-r border-blue-900/60 pr-3">
              <a href="#main-content" className="hover:text-yellow-300">
                [1] Conteúdo
              </a>
              <a href="#main-nav" className="hover:text-yellow-300">
                [2] Menu
              </a>
              <a href="#site-search" className="hover:text-yellow-300">
                [3] Busca
              </a>
            </div>

            {/* Controle de Contraste e Fonte */}
            <div className="flex items-center space-x-1.5 bg-blue-950/60 px-2 py-0.5 rounded border border-blue-800/40">
              <button
                onClick={() => setHighContrast(!highContrast)}
                className={`flex items-center space-x-1 px-1.5 py-0.5 rounded hover:bg-blue-800 transition ${
                  highContrast ? 'bg-yellow-400 text-black font-bold' : ''
                }`}
                title="Alternar Alto Contraste para acessibilidade"
                aria-label="Alto contraste"
              >
                <Eye className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">
                  {highContrast ? 'Contraste Normal' : 'Alto Contraste'}
                </span>
              </button>

              <span className="text-blue-700">|</span>

              <button
                onClick={zoomOut}
                className="px-1 py-0.5 hover:text-yellow-300 font-bold"
                title="Diminuir fonte (A-)"
              >
                A-
              </button>
              <button
                onClick={resetFontSize}
                className="px-1 py-0.5 hover:text-yellow-300 font-bold text-[10px]"
                title="Tamanho padrão de fonte"
              >
                A
              </button>
              <button
                onClick={zoomIn}
                className="px-1 py-0.5 hover:text-yellow-300 font-bold"
                title="Aumentar fonte (A+)"
              >
                A+
              </button>
            </div>

            {/* VLibras simulator badge */}
            <div className="hidden sm:flex items-center space-x-1 bg-blue-900/40 px-2 py-0.5 rounded text-[10px] text-blue-200 border border-blue-800/30">
              <span className="font-semibold text-yellow-300">VLibras</span>
              <span className="text-gray-400">Ativo</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Header Institucional do PROGER Empreenda+ */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Branding e Logo MTE */}
        <div className="flex items-center space-x-3">
          <button
            onClick={() => handleNavClick('landing')}
            className="flex items-center space-x-3 text-left focus:outline-none group"
          >
            <div className="w-10 h-10 bg-[#1351b4] rounded-lg flex items-center justify-center text-white font-black text-xl shadow-md border-b-2 border-yellow-400 group-hover:bg-[#0c326f] transition">
              P+
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-black text-lg md:text-xl text-[#071d41] tracking-tight group-hover:text-[#1351b4]">
                  PROGER
                </span>
                <span className="bg-[#1351b4] text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
                  Empreenda+
                </span>
              </div>
              <p className="text-[11px] text-gray-600 font-medium leading-none hidden sm:block">
                Programa de Geração de Emprego e Renda • MTE / FAT
              </p>
            </div>
          </button>
        </div>

        {/* Busca e Autenticação Gov.br (Desktop) */}
        <div className="flex items-center space-x-3">
          {/* Campo de Busca Rápida */}
          <div className="hidden lg:flex items-center relative w-64">
            <input
              id="site-search"
              type="text"
              placeholder="Buscar linhas, cursos ou dúvidas..."
              className="w-full bg-gray-100 text-xs text-gray-800 pl-8 pr-3 py-1.5 rounded-full border border-gray-300 focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#1351b4]"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-2.5 top-2" />
          </div>

          {/* Botão de Perfil / Entrar com Gov.br */}
          <div className="relative">
            <button
              onClick={() => setAuthModalOpen(true)}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-full font-semibold text-xs transition border ${
                userRole === 'visitor'
                  ? 'bg-[#1351b4] text-white hover:bg-[#0c326f] border-blue-800 shadow-sm'
                  : userRole === 'entrepreneur'
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100'
                  : 'bg-purple-50 text-purple-900 border-purple-300 hover:bg-purple-100'
              }`}
            >
              {userRole === 'visitor' ? (
                <>
                  <User className="w-4 h-4 text-yellow-300" />
                  <span>Entrar com <strong className="font-extrabold text-yellow-300">gov.br</strong></span>
                </>
              ) : userRole === 'entrepreneur' ? (
                <>
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>{userName} (PJ)</span>
                  <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
                </>
              ) : (
                <>
                  <Building2 className="w-4 h-4 text-purple-700" />
                  <span>Gestor MTE (BI)</span>
                  <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
                </>
              )}
            </button>
          </div>

          {/* Menu Mobile Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 text-gray-700 hover:bg-gray-100 rounded-lg focus:outline-none"
            aria-label="Abrir menu principal"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* 3. Navegação Principal em Abas Estilo GOV.BR */}
      <nav id="main-nav" className="bg-[#1351b4] text-white border-t border-blue-800">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between overflow-x-auto scrollbar-none">
          <div className="flex items-center space-x-1 py-1 text-xs sm:text-sm font-semibold whitespace-nowrap">
            <button
              onClick={() => handleNavClick('landing')}
              className={`px-3 py-2 rounded-t-md transition flex items-center space-x-1.5 ${
                activeTab === 'landing'
                  ? 'bg-white text-[#1351b4] font-bold shadow-inner border-t-2 border-yellow-400'
                  : 'hover:bg-blue-800/80 text-blue-50'
              }`}
            >
              <span>Início</span>
            </button>

            <button
              onClick={() => handleNavClick('quiz')}
              className={`px-3 py-2 rounded-t-md transition flex items-center space-x-1.5 ${
                activeTab === 'quiz'
                  ? 'bg-white text-[#1351b4] font-bold shadow-inner border-t-2 border-yellow-400'
                  : 'hover:bg-blue-800/80 text-blue-50'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
              <span>Quiz de Crédito PROGER</span>
            </button>

            <button
              onClick={() => handleNavClick('trails')}
              className={`px-3 py-2 rounded-t-md transition flex items-center space-x-1.5 ${
                activeTab === 'trails'
                  ? 'bg-white text-[#1351b4] font-bold shadow-inner border-t-2 border-yellow-400'
                  : 'hover:bg-blue-800/80 text-blue-50'
              }`}
            >
              <span>Trilhas & Cursos</span>
            </button>

            <button
              onClick={() => handleNavClick('formalization')}
              className={`px-3 py-2 rounded-t-md transition flex items-center space-x-1.5 ${
                activeTab === 'formalization'
                  ? 'bg-white text-[#1351b4] font-bold shadow-inner border-t-2 border-yellow-400'
                  : 'hover:bg-blue-800/80 text-blue-50'
              }`}
            >
              <span>Formalização (MEI / Rural)</span>
            </button>

            <button
              onClick={() => handleNavClick('inspiring-cases')}
              className={`px-3 py-2 rounded-t-md transition flex items-center space-x-1.5 ${
                activeTab === 'inspiring-cases'
                  ? 'bg-white text-[#1351b4] font-bold shadow-inner border-t-2 border-yellow-400'
                  : 'hover:bg-blue-800/80 text-blue-50'
              }`}
            >
              <HeartHandshake className="w-3.5 h-3.5 text-yellow-300" />
              <span>Casos que Inspiram</span>
            </button>

            {userRole === 'entrepreneur' && (
              <>
                <button
                  onClick={() => handleNavClick('applications')}
                  className={`px-3 py-2 rounded-t-md transition flex items-center space-x-1.5 ${
                    activeTab === 'applications'
                      ? 'bg-white text-[#1351b4] font-bold shadow-inner border-t-2 border-yellow-400'
                      : 'hover:bg-blue-800/80 text-blue-50'
                  }`}
                >
                  <span>Minhas Solicitações</span>
                </button>

                <button
                  onClick={() => handleNavClick('contracts')}
                  className={`px-3 py-2 rounded-t-md transition flex items-center space-x-1.5 ${
                    activeTab === 'contracts'
                      ? 'bg-white text-[#1351b4] font-bold shadow-inner border-t-2 border-yellow-400'
                      : 'hover:bg-blue-800/80 text-blue-50'
                  }`}
                >
                  <span>Contratos & Extratos</span>
                </button>
              </>
            )}

            <button
              onClick={() => handleNavClick('suggest-line')}
              className={`px-3 py-2 rounded-t-md transition flex items-center space-x-1.5 ${
                activeTab === 'suggest-line'
                  ? 'bg-white text-[#1351b4] font-bold shadow-inner border-t-2 border-yellow-400'
                  : 'hover:bg-blue-800/80 text-blue-50'
              }`}
            >
              <span>Sugerir Nova Linha de Crédito</span>
            </button>

            {userRole === 'mte_manager' && (
              <button
                onClick={() => handleNavClick('bi-dashboard')}
                className={`px-3 py-2 rounded-t-md transition flex items-center space-x-1.5 ${
                  activeTab === 'bi-dashboard'
                    ? 'bg-white text-[#1351b4] font-bold shadow-inner border-t-2 border-yellow-400'
                    : 'bg-purple-900/80 text-yellow-300 hover:bg-purple-900'
                }`}
              >
                <BarChart3 className="w-3.5 h-3.5" />
                <span>Painel MTE (BI Interno)</span>
              </button>
            )}
          </div>

          {/* Indicador de autenticação rápida para demo */}
          <button
            onClick={() => setAuthModalOpen(true)}
            className="hidden xl:flex items-center space-x-1 text-xs text-blue-200 hover:text-white underline decoration-yellow-400 py-1"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Alternar Perfil ({userRole})</span>
          </button>
        </div>
      </nav>

      {/* Menu Mobile Expandido */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-blue-900 text-white p-4 space-y-3 border-b border-blue-800 animate-fadeIn">
          <div className="pb-2 border-b border-blue-800 flex items-center justify-between">
            <span className="text-xs text-blue-200 font-semibold uppercase">Menu de Navegação</span>
            <button
              onClick={() => setAuthModalOpen(true)}
              className="text-xs text-yellow-300 font-bold bg-blue-950 px-2.5 py-1 rounded-full border border-yellow-400/50"
            >
              Perfil: {userRole === 'visitor' ? 'Visitante' : userRole === 'entrepreneur' ? 'Empreendedor' : 'Gestor MTE'}
            </button>
          </div>
          <div className="grid grid-cols-1 gap-1 font-medium text-sm">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                window.dispatchEvent(new CustomEvent('open-virtual-consultant'));
              }}
              className="text-left px-3 py-2.5 rounded-lg bg-yellow-400 text-blue-950 font-black flex items-center justify-between shadow-md my-1"
            >
              <div className="flex items-center space-x-2">
                <Bot className="w-5 h-5 text-blue-950" />
                <span>Consultor Virtual (Voz & Texto)</span>
              </div>
              <Sparkles className="w-4 h-4 text-blue-950" />
            </button>

            <button
              onClick={() => handleNavClick('landing')}
              className={`text-left px-3 py-2 rounded ${activeTab === 'landing' ? 'bg-white text-blue-900 font-bold' : 'hover:bg-blue-800'}`}
            >
              Início / Serviços
            </button>
            <button
              onClick={() => handleNavClick('quiz')}
              className={`text-left px-3 py-2 rounded flex items-center space-x-2 ${activeTab === 'quiz' ? 'bg-white text-blue-900 font-bold' : 'hover:bg-blue-800'}`}
            >
              <Sparkles className="w-4 h-4 text-yellow-300" />
              <span>Quiz de Sugestão de Crédito</span>
            </button>
            <button
              onClick={() => handleNavClick('trails')}
              className={`text-left px-3 py-2 rounded ${activeTab === 'trails' ? 'bg-white text-blue-900 font-bold' : 'hover:bg-blue-800'}`}
            >
              Trilhas & Cursos de Capacitação
            </button>
            <button
              onClick={() => handleNavClick('formalization')}
              className={`text-left px-3 py-2 rounded ${activeTab === 'formalization' ? 'bg-white text-blue-900 font-bold' : 'hover:bg-blue-800'}`}
            >
              Formalização e Abertura de MEI
            </button>
            <button
              onClick={() => handleNavClick('inspiring-cases')}
              className={`text-left px-3 py-2 rounded flex items-center space-x-2 ${activeTab === 'inspiring-cases' ? 'bg-white text-blue-900 font-bold' : 'hover:bg-blue-800'}`}
            >
              <HeartHandshake className="w-4 h-4 text-yellow-300" />
              <span>Casos que Inspiram</span>
            </button>
            {userRole === 'entrepreneur' && (
              <>
                <button
                  onClick={() => handleNavClick('applications')}
                  className={`text-left px-3 py-2 rounded ${activeTab === 'applications' ? 'bg-white text-blue-900 font-bold' : 'hover:bg-blue-800'}`}
                >
                  Acompanhar Solicitações de Crédito
                </button>
                <button
                  onClick={() => handleNavClick('contracts')}
                  className={`text-left px-3 py-2 rounded ${activeTab === 'contracts' ? 'bg-white text-blue-900 font-bold' : 'hover:bg-blue-800'}`}
                >
                  Histórico de Contratos & Gráficos
                </button>
              </>
            )}
            <button
              onClick={() => handleNavClick('suggest-line')}
              className={`text-left px-3 py-2 rounded ${activeTab === 'suggest-line' ? 'bg-white text-blue-900 font-bold' : 'hover:bg-blue-800'}`}
            >
              Sugerir Criação de Nova Linha ao MTE
            </button>
            {userRole === 'mte_manager' && (
              <button
                onClick={() => handleNavClick('bi-dashboard')}
                className={`text-left px-3 py-2 rounded bg-purple-950 text-yellow-300 font-bold flex items-center space-x-2`}
              >
                <BarChart3 className="w-4 h-4" />
                <span>Dashboard Analítico MTE (BI)</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Modal de Simulação de Autenticação com Gov.br */}
      {authModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full border border-gray-200 overflow-hidden animate-scaleIn">
            <div className="bg-[#071d41] text-white p-4 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="bg-yellow-400 text-blue-900 font-extrabold px-1.5 py-0.5 rounded text-xs uppercase">
                  Gov.br
                </span>
                <span className="font-bold text-base">Identificação e Nível de Acesso</span>
              </div>
              <button
                onClick={() => setAuthModalOpen(false)}
                className="text-gray-300 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4 text-sm text-gray-700">
              <p className="text-xs text-gray-600">
                Selecione qual perfil você deseja simular na plataforma{' '}
                <strong>PROGER Empreenda+</strong> para navegar por todas as funcionalidades
                especificadas no documento MTE:
              </p>

              <div className="space-y-2">
                {/* 1. Visitante sem Autenticação */}
                <button
                  onClick={() => {
                    setUserRole('visitor');
                    setAuthModalOpen(false);
                    setActiveTab('landing');
                  }}
                  className={`w-full text-left p-3 rounded-lg border flex items-center justify-between transition ${
                    userRole === 'visitor'
                      ? 'border-[#1351b4] bg-blue-50 ring-2 ring-blue-500/20'
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <div>
                    <div className="font-bold text-gray-900 flex items-center space-x-1.5">
                      <span>Cidadão / Visitante Anônimo</span>
                      <span className="text-[10px] bg-gray-200 text-gray-700 font-semibold px-2 py-0.5 rounded-full">
                        Sem Login
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Acesso à Landing Page, Quiz de crédito, comparativo FAT vs Mercado e trilhas abertas.
                    </p>
                  </div>
                  {userRole === 'visitor' && <CheckCircle2 className="w-5 h-5 text-[#1351b4] shrink-0" />}
                </button>

                {/* 2. Empreendedor Autenticado */}
                <button
                  onClick={() => {
                    setUserRole('entrepreneur');
                    setAuthModalOpen(false);
                    if (activeTab === 'bi-dashboard') setActiveTab('applications');
                  }}
                  className={`w-full text-left p-3 rounded-lg border flex items-center justify-between transition ${
                    userRole === 'entrepreneur'
                      ? 'border-emerald-600 bg-emerald-50 ring-2 ring-emerald-500/20'
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <div>
                    <div className="font-bold text-gray-900 flex items-center space-x-1.5">
                      <span>Empreendedor (PJ / MEI)</span>
                      <span className="text-[10px] bg-emerald-100 text-emerald-800 font-semibold px-2 py-0.5 rounded-full">
                        Selo Prata/Ouro Gov.br
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Salvar quiz nos últimos 3 meses, protocolar crédito, gerenciar contratos ativos/gráficos e ganhar pontos com cursos.
                    </p>
                  </div>
                  {userRole === 'entrepreneur' && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                </button>

                {/* 3. Gestor do MTE */}
                <button
                  onClick={() => {
                    setUserRole('mte_manager');
                    setAuthModalOpen(false);
                    setActiveTab('bi-dashboard');
                  }}
                  className={`w-full text-left p-3 rounded-lg border flex items-center justify-between transition ${
                    userRole === 'mte_manager'
                      ? 'border-purple-600 bg-purple-50 ring-2 ring-purple-500/20'
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <div>
                    <div className="font-bold text-gray-900 flex items-center space-x-1.5">
                      <span>Gestor do MTE (BI & Políticas)</span>
                      <span className="text-[10px] bg-purple-100 text-purple-900 font-semibold px-2 py-0.5 rounded-full">
                        Servidor MTE
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Acesso ao Dashboard Analítico de Business Intelligence, dados de crédito por região e sugestões de novas linhas.
                    </p>
                  </div>
                  {userRole === 'mte_manager' && <CheckCircle2 className="w-5 h-5 text-purple-600 shrink-0" />}
                </button>
              </div>

              <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                <span>Certificado digital da ICP-Brasil ativo</span>
                <button
                  onClick={() => setAuthModalOpen(false)}
                  className="px-4 py-1.5 bg-[#071d41] text-white rounded font-medium hover:bg-blue-900"
                >
                  Confirmar Perfil
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
