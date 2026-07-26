import React from 'react';
import { UserRole } from '../types';
import {
  Sparkles,
  Award,
  MessageSquare,
  FileText,
  FileCheck2,
  ArrowRight,
  ShieldCheck,
  Building2,
  TrendingUp,
  Users,
  CheckCircle2,
  ExternalLink,
  ChevronRight,
  DollarSign,
  HeartHandshake
} from 'lucide-react';

interface LandingPageProps {
  userRole: UserRole;
  onNavigate: (tab: string, extraData?: any) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ userRole, onNavigate }) => {
  return (
    <div className="space-y-12 animate-fadeIn pb-12">
      {/* 1. HERO BANNER PRINCIPAL (Estilo GOV.BR Oficial MTE) */}
      <section className="bg-gradient-to-r from-[#071d41] via-[#1351b4] to-[#071d41] text-white py-12 px-4 shadow-lg border-b-4 border-yellow-400">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center space-x-2 bg-yellow-400 text-blue-950 font-black text-xs px-3.5 py-1 rounded-full uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              <span>Plataforma Oficial do Ministério do Trabalho e Emprego</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight">
              PROGER Empreenda+
            </h1>

            <p className="text-base sm:text-lg text-blue-100 font-medium max-w-2xl leading-relaxed">
              Crédito produtivo orientado e capacitação gratuita com recursos do{' '}
              <strong className="text-yellow-300">Fundo de Amparo ao Trabalhador (FAT)</strong> para Microempresas, MEIs, Cooperativas e Produtores Rurais de todo o Brasil.
            </p>

            {/* Ações Rápidas no Hero */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onNavigate('quiz')}
                className="bg-yellow-400 hover:bg-yellow-300 text-blue-950 px-6 py-3 rounded-xl font-black text-sm flex items-center space-x-2 shadow-lg transition transform hover:-translate-y-0.5"
              >
                <Sparkles className="w-5 h-5 text-blue-900" />
                <span>Fazer Quiz de Sugestão de Crédito</span>
              </button>

              <button
                onClick={() => onNavigate('trails')}
                className="bg-white/10 hover:bg-white/20 text-white border border-white/30 px-5 py-3 rounded-xl font-bold text-sm flex items-center space-x-2 backdrop-blur-xs transition"
              >
                <Award className="w-5 h-5 text-yellow-300" />
                <span>Ver Cursos & Trilhas MTE</span>
              </button>
            </div>
          </div>

          {/* Card de Destaque no Hero */}
          <div className="lg:col-span-4 bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 text-white space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/20 pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-yellow-300">
                Garantia MTE / FAT
              </span>
              <span className="text-xs bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded font-extrabold border border-emerald-400/30">
                Taxa Bonificada
              </span>
            </div>

            <div className="space-y-2">
              <div className="text-2xl font-black text-white">a partir de 6,5% a.a.</div>
              <p className="text-xs text-blue-100 leading-relaxed">
                Taxa de juros subsidiada pelo FAT com carência de até 24 meses e prazos estendidos de até 6 anos.
              </p>
            </div>

            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs text-blue-200">
              <span>Bancos Parceiros:</span>
              <span className="font-extrabold text-white">BB • Caixa • BNB • BASA</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. GRADE DOS PRINCIPAIS SERVIÇOS OFERTADOS (Item 1.A do PDF) */}
      <section className="max-w-7xl mx-auto px-4 space-y-6">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <span className="text-[#1351b4] font-extrabold text-xs uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full">
            Serviços Disponíveis
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-[#071d41]">
            O que você pode fazer no PROGER Empreenda+
          </h2>
          <p className="text-xs sm:text-sm text-gray-600">
            Acesse as principais funcionalidades oferecidas pelo programa do Ministério do Trabalho e Emprego:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Quiz de Sugestão de Crédito (Item 1.A & 1.B) */}
          <div className="bg-white rounded-xl p-6 shadow-md border-2 border-blue-100 hover:border-[#1351b4] transition space-y-4 flex flex-col justify-between group">
            <div className="space-y-3">
              <div className="w-12 h-12 bg-blue-100 text-[#1351b4] rounded-xl flex items-center justify-center font-black text-2xl group-hover:bg-[#1351b4] group-hover:text-white transition">
                <Sparkles className="w-6 h-6" />
              </div>

              <h3 className="text-lg font-extrabold text-gray-900 group-hover:text-[#1351b4] transition">
                Quiz de Sugestão de Linhas de Crédito
              </h3>

              <p className="text-xs text-gray-600 leading-relaxed">
                Responda a perguntas objetivas sobre o perfil da sua empresa (porte, setor urbano/rural, faturamento) e obtenha indicações imediatas com limites, carência e juros subsidiados.
              </p>
            </div>

            <button
              onClick={() => onNavigate('quiz')}
              className="w-full bg-gray-50 hover:bg-[#1351b4] hover:text-white text-[#1351b4] font-bold text-xs py-2.5 rounded-lg border border-blue-200 transition flex items-center justify-center space-x-1.5"
            >
              <span>Iniciar Quiz Agora</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Card 2: Trilhas de Capacitação & Cursos (Item 1.A & 1.D) */}
          <div className="bg-white rounded-xl p-6 shadow-md border-2 border-purple-100 hover:border-purple-600 transition space-y-4 flex flex-col justify-between group">
            <div className="space-y-3">
              <div className="w-12 h-12 bg-purple-100 text-purple-800 rounded-xl flex items-center justify-center font-black text-2xl group-hover:bg-purple-800 group-hover:text-white transition">
                <Award className="w-6 h-6" />
              </div>

              <h3 className="text-lg font-extrabold text-gray-900 group-hover:text-purple-800 transition">
                Trilhas de Capacitação & Cursos
              </h3>

              <p className="text-xs text-gray-600 leading-relaxed">
                Cursos gratuitos sobre uso consciente do crédito, fluxo de caixa e gestão. Conclua os módulos, ganhe pontos e garanta descontos na taxa de juros do seu empréstimo.
              </p>
            </div>

            <button
              onClick={() => onNavigate('trails')}
              className="w-full bg-gray-50 hover:bg-purple-800 hover:text-white text-purple-900 font-bold text-xs py-2.5 rounded-lg border border-purple-200 transition flex items-center justify-center space-x-1.5"
            >
              <span>Acessar Trilhas MTE</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Card 3: Sugestão de Novas Linhas ao MTE (Item 1.A & 2.C) */}
          <div className="bg-white rounded-xl p-6 shadow-md border-2 border-amber-100 hover:border-amber-500 transition space-y-4 flex flex-col justify-between group">
            <div className="space-y-3">
              <div className="w-12 h-12 bg-amber-100 text-amber-800 rounded-xl flex items-center justify-center font-black text-2xl group-hover:bg-amber-600 group-hover:text-white transition">
                <MessageSquare className="w-6 h-6" />
              </div>

              <h3 className="text-lg font-extrabold text-gray-900 group-hover:text-amber-800 transition">
                Sugerir Novas Linhas de Crédito ao MTE
              </h3>

              <p className="text-xs text-gray-600 leading-relaxed">
                Envie suas ideias e necessidades não atendidas pelo mercado diretamente para a Secretaria de Crédito do MTE para elaboração de novas políticas públicas de crédito.
              </p>
            </div>

            <button
              onClick={() => onNavigate('suggest-line')}
              className="w-full bg-gray-50 hover:bg-amber-600 hover:text-white text-amber-900 font-bold text-xs py-2.5 rounded-lg border border-amber-200 transition flex items-center justify-center space-x-1.5"
            >
              <span>Enviar Proposta ao MTE</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Card 4: Solicitação e Acompanhamento de Crédito (Item 1.A & 2.B) */}
          <div className="bg-white rounded-xl p-6 shadow-md border-2 border-emerald-100 hover:border-emerald-600 transition space-y-4 flex flex-col justify-between group">
            <div className="space-y-3">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-800 rounded-xl flex items-center justify-center font-black text-2xl group-hover:bg-emerald-600 group-hover:text-white transition">
                <FileText className="w-6 h-6" />
              </div>

              <h3 className="text-lg font-extrabold text-gray-900 group-hover:text-emerald-700 transition">
                Solicitação & Acompanhamento de Crédito
              </h3>

              <p className="text-xs text-gray-600 leading-relaxed">
                Inicie o pedido preenchendo os dados da sua empresa, anexe os documentos e acompanhe a análise do banco financiador via número de protocolo único.
              </p>
            </div>

            <button
              onClick={() => onNavigate('applications')}
              className="w-full bg-gray-50 hover:bg-emerald-600 hover:text-white text-emerald-800 font-bold text-xs py-2.5 rounded-lg border border-emerald-200 transition flex items-center justify-center space-x-1.5"
            >
              <span>Protocolar ou Acompanhar</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Card 5: Histórico de Contratos & Gráficos (Item 1.A & 2.D) */}
          <div className="bg-white rounded-xl p-6 shadow-md border-2 border-slate-200 hover:border-[#1351b4] transition space-y-4 flex flex-col justify-between group">
            <div className="space-y-3">
              <div className="w-12 h-12 bg-slate-100 text-[#071d41] rounded-xl flex items-center justify-center font-black text-2xl group-hover:bg-[#071d41] group-hover:text-white transition">
                <FileCheck2 className="w-6 h-6" />
              </div>

              <h3 className="text-lg font-extrabold text-gray-900 group-hover:text-[#071d41] transition">
                Histórico de Contratos & Extratos
              </h3>

              <p className="text-xs text-gray-600 leading-relaxed">
                Visualize seus contratos de financiamento ativos e liquidados com gráficos de parcelas pagas, saldo devedor atualizado e emissão de boletos.
              </p>
            </div>

            <button
              onClick={() => onNavigate('contracts')}
              className="w-full bg-gray-50 hover:bg-[#071d41] hover:text-white text-[#071d41] font-bold text-xs py-2.5 rounded-lg border border-slate-300 transition flex items-center justify-center space-x-1.5"
            >
              <span>Ver Histórico & Gráficos</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Card 6: Guia de Formalização e MEI (Item 1.E) */}
          <div className="bg-white rounded-xl p-6 shadow-md border-2 border-blue-100 hover:border-[#1351b4] transition space-y-4 flex flex-col justify-between group">
            <div className="space-y-3">
              <div className="w-12 h-12 bg-blue-50 text-[#1351b4] rounded-xl flex items-center justify-center font-black text-2xl group-hover:bg-[#1351b4] group-hover:text-white transition">
                <Users className="w-6 h-6" />
              </div>

              <h3 className="text-lg font-extrabold text-gray-900 group-hover:text-[#1351b4] transition">
                Formalização (MEI & Produtor Rural)
              </h3>

              <p className="text-xs text-gray-600 leading-relaxed">
                Trabalha sem CNPJ? Acesse nossos tutoriais gratuitos para abertura de MEI ou emissão do CAF e garanta elegibilidade imediata ao crédito.
              </p>
            </div>

            <button
              onClick={() => onNavigate('formalization')}
              className="w-full bg-gray-50 hover:bg-[#1351b4] hover:text-white text-[#1351b4] font-bold text-xs py-2.5 rounded-lg border border-blue-200 transition flex items-center justify-center space-x-1.5"
            >
              <span>Ver Tutorial MEI / CAF</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Card 7: Casos que Inspiram */}
          <div className="bg-white rounded-xl p-6 shadow-md border-2 border-yellow-200 hover:border-yellow-500 transition space-y-4 flex flex-col justify-between group">
            <div className="space-y-3">
              <div className="w-12 h-12 bg-yellow-100 text-yellow-800 rounded-xl flex items-center justify-center font-black text-2xl group-hover:bg-yellow-500 group-hover:text-blue-950 transition">
                <HeartHandshake className="w-6 h-6" />
              </div>

              <h3 className="text-lg font-extrabold text-gray-900 group-hover:text-yellow-700 transition">
                Casos que Inspiram
              </h3>

              <p className="text-xs text-gray-600 leading-relaxed">
                Conheça histórias de sucesso de empreendedores que se formalizaram, fizeram cursos no PROGER e impulsionaram seus negócios com crédito do FAT.
              </p>
            </div>

            <button
              onClick={() => onNavigate('inspiring-cases')}
              className="w-full bg-gray-50 hover:bg-yellow-500 hover:text-blue-950 text-yellow-900 font-bold text-xs py-2.5 rounded-lg border border-yellow-300 transition flex items-center justify-center space-x-1.5"
            >
              <span>Ver Histórias & Depoimentos</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Banner Destaque: Consultor Virtual por Áudio e Texto */}
        <div className="bg-gradient-to-r from-[#071d41] via-[#1351b4] to-[#071d41] rounded-2xl p-6 sm:p-8 text-white shadow-xl border-l-8 border-yellow-400 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center space-x-2 bg-yellow-400 text-blue-950 font-black text-[11px] px-3 py-1 rounded-full uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Inteligência Artificial Generativa MTE</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-black">
              Conheça o Consultor Virtual PROGER Empreenda+
            </h3>

            <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
              Disponível 24h no canto inferior direito de qualquer página! Converse por <strong>áudio ou texto</strong> para tirar dúvidas sobre taxas do FAT, solicitar seu <strong>Plano de Negócios Simplificado</strong> ou gerar documentos formais exigidos pelos bancos parceiros (BB, Caixa, BASA e BNB).
            </p>
          </div>

          <div className="shrink-0">
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 text-center space-y-2">
              <span className="text-xs font-bold text-yellow-300 block">Atendimento por Áudio e Voz</span>
              <p className="text-[11px] text-blue-200 max-w-[200px]">Clique no ícone no canto da tela para iniciar a conversa!</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. BANCO DE DADOS FAT E RESULTADOS DE IMPACTO */}
      <section className="bg-gray-100 py-10 px-4 border-y border-gray-200">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="text-center space-y-1">
            <span className="text-xs font-bold text-[#1351b4] uppercase tracking-wider">
              Transparência Pública MTE
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-gray-900">
              Impacto do PROGER e Recursos do FAT na Economia
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-xs">
              <span className="text-2xl sm:text-3xl font-black text-[#1351b4] block">
                R$ 1.84 Bi
              </span>
              <span className="text-xs text-gray-600 font-semibold">Créditos Concedidos</span>
            </div>

            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-xs">
              <span className="text-2xl sm:text-3xl font-black text-emerald-700 block">
                14.280+
              </span>
              <span className="text-xs text-gray-600 font-semibold">Empresas Financiadas</span>
            </div>

            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-xs">
              <span className="text-2xl sm:text-3xl font-black text-purple-900 block">
                38.900+
              </span>
              <span className="text-xs text-gray-600 font-semibold">Capacitações Concluídas</span>
            </div>

            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-xs">
              <span className="text-2xl sm:text-3xl font-black text-amber-700 block">
                100%
              </span>
              <span className="text-xs text-gray-600 font-semibold">Apoio ao Empreendedor</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
