import React, { useState } from 'react';
import { ManagerBIFilters } from '../types';
import { mockBIData, mockNewLineSuggestions } from '../data/mockData';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from 'recharts';
import {
  BarChart3,
  Filter,
  Globe2,
  Calendar,
  Building,
  TrendingUp,
  Award,
  DollarSign,
  FileText,
  Download,
  Sparkles,
  PieChart as PieIcon,
  RefreshCw,
  CheckCircle2
} from 'lucide-react';

export const MTEManagerBIDashboard: React.FC = () => {
  const [filters, setFilters] = useState<ManagerBIFilters>({
    region: 'Todas',
    dateRange: 'Último Ano',
    sector: 'Todos'
  });

  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefreshData = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 800);
  };

  // Filter multiplier simulation to demonstrate BI interactivity
  const filterMultiplier =
    filters.region === 'Nordeste'
      ? 0.3
      : filters.region === 'Sudeste'
      ? 0.35
      : filters.region === 'Sul'
      ? 0.18
      : 1.0;

  const filteredTotalVolume = Math.round(mockBIData.summary.totalRequestedAmount * filterMultiplier);
  const filteredActiveContracts = Math.round(mockBIData.summary.activeContractsCount * filterMultiplier);
  const filteredTrails = Math.round(mockBIData.summary.completedTrailsCount * filterMultiplier);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 animate-fadeIn">
      {/* Cabeçalho de BI Interno do MTE */}
      <div className="bg-gradient-to-r from-[#071d41] via-purple-950 to-[#071d41] text-white p-6 rounded-xl shadow-xl border-b-4 border-yellow-400">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 bg-purple-800 text-yellow-300 font-extrabold text-xs px-3 py-1 rounded-full border border-purple-600 uppercase tracking-wider mb-2">
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Painel de Business Intelligence (BI Interno)</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black">
              MTE Analytics • Monitoramento de Crédito e Capacitação PROGER
            </h1>
            <p className="text-sm text-purple-200 max-w-3xl mt-1">
              Consolidação de dados anonimizados em tempo real para subsidiar a formulação de novas políticas públicas de trabalho, emprego e microcrédito orientado no Brasil.
            </p>
          </div>

          <button
            onClick={handleRefreshData}
            className={`bg-yellow-400 hover:bg-yellow-300 text-blue-950 font-black px-4 py-2 rounded-lg text-xs flex items-center space-x-1.5 shadow-md transition ${
              isRefreshing ? 'animate-spin' : ''
            }`}
          >
            <RefreshCw className="w-4 h-4" />
            <span>Atualizar Dados BI</span>
          </button>
        </div>
      </div>

      {/* PAINEL DE FILTROS DINÂMICOS (Região, Período e Setor) */}
      <div className="bg-white p-5 rounded-xl shadow-md border border-gray-200 space-y-3">
        <div className="flex items-center space-x-2 border-b pb-2">
          <Filter className="w-4 h-4 text-[#1351b4]" />
          <span className="font-extrabold text-gray-900 text-xs uppercase tracking-wider">
            Filtros do Relatório Gerencial
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Filtro 1: Região Geográfica */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
              <Globe2 className="w-3.5 h-3.5 text-blue-700" />
              <span>Região do País</span>
            </label>
            <select
              value={filters.region}
              onChange={(e) => setFilters({ ...filters, region: e.target.value })}
              className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2 text-xs font-semibold text-gray-800 focus:ring-2 focus:ring-[#1351b4]"
            >
              <option value="Todas">Brasil (Todas as Regiões)</option>
              <option value="Norte">Região Norte</option>
              <option value="Nordeste">Região Nordeste</option>
              <option value="Centro-Oeste">Região Centro-Oeste</option>
              <option value="Sudeste">Região Sudeste</option>
              <option value="Sul">Região Sul</option>
            </select>
          </div>

          {/* Filtro 2: Intervalo entre Datas */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
              <Calendar className="w-3.5 h-3.5 text-blue-700" />
              <span>Intervalo de Datas</span>
            </label>
            <select
              value={filters.dateRange}
              onChange={(e) => setFilters({ ...filters, dateRange: e.target.value })}
              className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2 text-xs font-semibold text-gray-800 focus:ring-2 focus:ring-[#1351b4]"
            >
              <option value="Último Mês">Último Mês (Julho/2026)</option>
              <option value="Último Trimestre">Último Trimestre (Q2/2026)</option>
              <option value="Último Ano">Último Ano (2025/2026)</option>
              <option value="Período Completo">Série Histórica Completa</option>
            </select>
          </div>

          {/* Filtro 3: Setor Econômico */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
              <Building className="w-3.5 h-3.5 text-blue-700" />
              <span>Setor Econômico</span>
            </label>
            <select
              value={filters.sector}
              onChange={(e) => setFilters({ ...filters, sector: e.target.value })}
              className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2 text-xs font-semibold text-gray-800 focus:ring-2 focus:ring-[#1351b4]"
            >
              <option value="Todos">Todos os Setores</option>
              <option value="Urbano">Urbano (Comércio & Serviços)</option>
              <option value="Rural">Rural (Agronegócio Familiar)</option>
              <option value="Turismo">Turismo Sustentável</option>
              <option value="Exportação">Exportação & Inovação</option>
            </select>
          </div>
        </div>
      </div>

      {/* CARDS DE INDICADORES CHAVE (KPIs) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm space-y-1">
          <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">
            Volume de Crédito Solicitado
          </span>
          <div className="flex items-baseline justify-between">
            <strong className="text-2xl font-black text-[#071d41]">
              R$ {(filteredTotalVolume / 1000000).toFixed(1)} M
            </strong>
            <span className="text-xs text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded">
              +14.2%
            </span>
          </div>
          <span className="text-[10px] text-gray-400 block">Com recursos do FAT/MTE</span>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm space-y-1">
          <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">
            Contratos de Crédito Ativos
          </span>
          <div className="flex items-baseline justify-between">
            <strong className="text-2xl font-black text-emerald-700">
              {filteredActiveContracts.toLocaleString('pt-BR')}
            </strong>
            <span className="text-xs text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded">
              {mockBIData.summary.conversionRate}% Conv.
            </span>
          </div>
          <span className="text-[10px] text-gray-400 block">Nos bancos operadores cadastrados</span>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm space-y-1">
          <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">
            Trilhas de Capacitação Concluídas
          </span>
          <div className="flex items-baseline justify-between">
            <strong className="text-2xl font-black text-purple-900">
              {filteredTrails.toLocaleString('pt-BR')}
            </strong>
            <span className="text-xs text-purple-700 font-bold bg-purple-50 px-2 py-0.5 rounded">
              Certificados MTE
            </span>
          </div>
          <span className="text-[10px] text-gray-400 block">Empreendedores capacitados</span>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm space-y-1">
          <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">
            Sugestões de Novas Linhas
          </span>
          <div className="flex items-baseline justify-between">
            <strong className="text-2xl font-black text-amber-700">
              {mockBIData.summary.newLinesProposedCount}
            </strong>
            <span className="text-xs text-amber-800 font-bold bg-amber-50 px-2 py-0.5 rounded">
              Enviadas pela Pop.
            </span>
          </div>
          <span className="text-[10px] text-gray-400 block">Demandas de novas políticas</span>
        </div>
      </div>

      {/* GRÁFICOS RECHARTS DE BUSINESS INTELLIGENCE */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Gráfico 1: Distribução do Volume por Região */}
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200 space-y-3">
          <div className="flex items-center justify-between border-b pb-3">
            <h3 className="font-extrabold text-[#071d41] text-sm flex items-center space-x-2">
              <BarChart3 className="w-4 h-4 text-[#1351b4]" />
              <span>Volume Concedido por Região (R$ Milhões)</span>
            </h3>
            <span className="text-[10px] text-gray-400 font-bold uppercase">Série MTE 2026</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockBIData.regionalDistribution}>
                <XAxis dataKey="region" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip formatter={(val: number) => [`R$ ${val} Mi`, 'Volume Concedido']} />
                <Bar dataKey="volumeMillions" fill="#1351b4" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gráfico 2: Evolução Mensal de Solicitações vs Capacitações */}
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200 space-y-3">
          <div className="flex items-center justify-between border-b pb-3">
            <h3 className="font-extrabold text-[#071d41] text-sm flex items-center space-x-2">
              <TrendingUp className="w-4 h-4 text-emerald-600" />
              <span>Evolução Mensal: Pedidos x Capacitações Concluídas</span>
            </h3>
            <span className="text-[10px] text-gray-400 font-bold uppercase">Mês a Mês</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockBIData.monthlyTrend}>
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip />
                <Area type="monotone" dataKey="solicitacoes" name="Solicitações" stroke="#1351b4" fill="#1351b4" fillOpacity={0.2} />
                <Area type="monotone" dataKey="trilhas" name="Capacitações" stroke="#168821" fill="#168821" fillOpacity={0.2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* SEÇÃO DE PROPOSTAS ENVIADAS PELA SOCIEDADE PARA NOVAS POLÍTICAS PÚBLICAS */}
      <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200 space-y-4">
        <div className="border-b pb-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-extrabold text-[#071d41] flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-purple-700" />
              <span>Demandas Populares para Formulação de Novas Políticas de Crédito</span>
            </h3>
            <p className="text-xs text-gray-600 mt-1">
              Sugestões enviadas por empreendedores e cidadãos para orientação de novos programas do CODEFAT:
            </p>
          </div>

          <button
            onClick={() => alert('Simulação de exportação de dados do BI em formato CSV / PDF para apresentação ao Secretário MTE')}
            className="bg-[#1351b4] hover:bg-[#0c326f] text-white px-4 py-2 rounded-lg font-bold text-xs flex items-center space-x-1.5 shadow-sm shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Exportar Relatório BI (PDF)</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          {mockNewLineSuggestions.map((sug) => (
            <div key={sug.id} className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-purple-900 bg-purple-100 px-2 py-0.5 rounded text-[10px]">
                  {sug.sector}
                </span>
                <span className="font-bold text-gray-600">{sug.upvotesCount} Votos</span>
              </div>

              <h4 className="font-extrabold text-gray-900 text-sm">{sug.lineTitle}</h4>
              <p className="text-gray-600 text-[11px] leading-relaxed">{sug.economicJustification}</p>

              <div className="pt-2 border-t flex items-center justify-between text-[11px]">
                <span className="text-gray-500 font-medium">Região: {sug.region}</span>
                <span className="text-amber-800 bg-amber-100 font-bold px-2 py-0.5 rounded text-[10px]">
                  {sug.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
