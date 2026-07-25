import React, { useState } from 'react';
import { NewLineSuggestion, UserRole, EconomicSector } from '../types';
import { mockNewLineSuggestions } from '../data/mockData';
import {
  Sparkles,
  Send,
  CheckCircle2,
  Building2,
  ThumbsUp,
  MessageSquare,
  Globe,
  Tag,
  Clock,
  ShieldCheck
} from 'lucide-react';

interface NewLineSuggestionFormProps {
  userRole: UserRole;
  suggestions: NewLineSuggestion[];
  setSuggestions: React.Dispatch<React.SetStateAction<NewLineSuggestion[]>>;
}

export const NewLineSuggestionForm: React.FC<NewLineSuggestionFormProps> = ({
  userRole,
  suggestions = mockNewLineSuggestions,
  setSuggestions
}) => {
  const [lineTitle, setLineTitle] = useState('');
  const [targetAudience, setTargetAudience] = useState('');
  const [unmetNeed, setUnmetNeed] = useState('');
  const [estimatedAmountRange, setEstimatedAmountRange] = useState('R$ 10.000 a R$ 100.000');
  const [economicJustification, setEconomicJustification] = useState('');
  const [region, setRegion] = useState('Nacional');
  const [sector, setSector] = useState<EconomicSector>('Urbano');

  const [successMsg, setSuccessMsg] = useState(false);

  const handleSubmitSuggestion = (e: React.FormEvent) => {
    e.preventDefault();

    if (!lineTitle || !unmetNeed) {
      alert('Por favor, preencha o nome da linha e a necessidade não atendida.');
      return;
    }

    const newSug: NewLineSuggestion = {
      id: `sug-${Date.now()}`,
      createdAt: new Date().toISOString(),
      lineTitle,
      targetAudience: targetAudience || 'Micro e Pequenas Empresas',
      unmetNeed,
      estimatedAmountRange,
      economicJustification,
      region,
      sector,
      status: 'Em Análise pela Secretaria de Crédito',
      upvotesCount: 1
    };

    setSuggestions([newSug, ...suggestions]);
    setSuccessMsg(true);
    setLineTitle('');
    setUnmetNeed('');
    setEconomicJustification('');
    setTimeout(() => setSuccessMsg(false), 5000);
  };

  const handleUpvote = (id: string) => {
    setSuggestions(
      suggestions.map((s) => (s.id === id ? { ...s, upvotesCount: s.upvotesCount + 1 } : s))
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 animate-fadeIn">
      {/* Banner Superior */}
      <div className="bg-gradient-to-r from-[#071d41] to-[#1351b4] text-white p-6 rounded-xl shadow-lg border-b-4 border-yellow-400">
        <div className="inline-flex items-center space-x-1.5 bg-yellow-400 text-blue-950 font-black text-xs px-3 py-1 rounded-full uppercase tracking-wider mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Políticas Públicas Participativas MTE</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-black">
          Sugerir Criação de Nova Linha de Crédito no PROGER
        </h1>
        <p className="text-sm text-blue-100 max-w-2xl mt-1">
          Sua empresa possui necessidades de financiamento não atendidas pelas linhas atuais? Envie sua proposta diretamente aos gestores da Secretaria de Crédito do MTE para formulação de novos programas com recursos do FAT.
        </p>
      </div>

      {successMsg && (
        <div className="bg-emerald-100 border border-emerald-400 text-emerald-900 p-4 rounded-xl font-bold text-sm flex items-center space-x-2 animate-fadeIn">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          <span>
            Sua sugestão foi enviada com sucesso ao MTE e servirá de insumo para novas políticas públicas!
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Formulário de Envio (Item 2.C) */}
        <form onSubmit={handleSubmitSuggestion} className="bg-white p-6 rounded-xl shadow-md border border-gray-200 space-y-4">
          <h2 className="text-lg font-extrabold text-[#071d41] border-b pb-3 flex items-center space-x-2">
            <MessageSquare className="w-5 h-5 text-[#1351b4]" />
            <span>Formulário de Proposta de Nova Linha ao MTE</span>
          </h2>

          <div>
            <label className="block text-xs font-bold text-gray-800 mb-1">
              Nome Sugerido para a Nova Linha de Crédito <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Ex: PROGER Inovação e Transição Energética para Pousadas"
              value={lineTitle}
              onChange={(e) => setLineTitle(e.target.value)}
              className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-[#1351b4]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-gray-800 mb-1">Público-Alvo Principal</label>
              <input
                type="text"
                placeholder="Ex: Mulheres Empreendedoras, MEIs do Turismo"
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2 text-xs focus:ring-2 focus:ring-[#1351b4]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-800 mb-1">Setor Econômico</label>
              <select
                value={sector}
                onChange={(e) => setSector(e.target.value as EconomicSector)}
                className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2 text-xs font-semibold focus:ring-2 focus:ring-[#1351b4]"
              >
                <option value="Urbano">Urbano</option>
                <option value="Rural">Rural</option>
                <option value="Turismo">Turismo</option>
                <option value="Exportação">Exportação</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-800 mb-1">
              Necessidade Atual Não Atendida pelo Mercado <span className="text-red-500">*</span>
            </label>
            <textarea
              rows={3}
              placeholder="Descreva a carência atual de crédito e o gargalo enfrentado pelo seu setor..."
              value={unmetNeed}
              onChange={(e) => setUnmetNeed(e.target.value)}
              className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2.5 text-xs focus:ring-2 focus:ring-[#1351b4]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-800 mb-1">
              Justificativa de Impacto Social / Econômico
            </label>
            <textarea
              rows={2}
              placeholder="Como esta nova linha de crédito do MTE/FAT ajudará na criação de novos empregos e renda?"
              value={economicJustification}
              onChange={(e) => setEconomicJustification(e.target.value)}
              className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2.5 text-xs focus:ring-2 focus:ring-[#1351b4]"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#1351b4] hover:bg-[#0c326f] text-white py-3 rounded-lg font-bold text-sm flex items-center justify-center space-x-2 shadow-md transition"
          >
            <Send className="w-4 h-4 text-yellow-300" />
            <span>Encaminhar Sugestão ao MTE</span>
          </button>
        </form>

        {/* Repositório de Propostas da Sociedade */}
        <div className="space-y-4">
          <h2 className="text-lg font-extrabold text-[#071d41] flex items-center justify-between">
            <span>Sugestões da Comunidade em Análise pelo MTE</span>
            <span className="text-xs bg-blue-100 text-[#1351b4] font-bold px-2 py-0.5 rounded-full">
              {suggestions.length} Propostas
            </span>
          </h2>

          <div className="space-y-3">
            {suggestions.map((sug) => (
              <div
                key={sug.id}
                className="bg-white rounded-xl p-4 border border-gray-200 shadow-xs space-y-2"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="bg-purple-100 text-purple-900 font-extrabold px-2 py-0.5 rounded">
                    {sug.sector} • {sug.region}
                  </span>
                  <span className="bg-amber-100 text-amber-900 font-bold px-2 py-0.5 rounded text-[10px]">
                    {sug.status}
                  </span>
                </div>

                <h3 className="font-extrabold text-gray-900 text-sm">{sug.lineTitle}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{sug.unmetNeed}</p>

                <div className="pt-2 border-t flex items-center justify-between text-xs text-gray-500">
                  <span>Faixa: {sug.estimatedAmountRange}</span>

                  <button
                    onClick={() => handleUpvote(sug.id)}
                    className="flex items-center space-x-1 text-[#1351b4] font-bold bg-blue-50 hover:bg-blue-100 px-2.5 py-1 rounded-full transition"
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>Apoiar ({sug.upvotesCount})</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
