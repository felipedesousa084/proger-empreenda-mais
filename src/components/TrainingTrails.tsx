import React, { useState } from 'react';
import { CourseTrail, UserRole } from '../types';
import { mockCourseTrails } from '../data/mockData';
import {
  Award,
  BookOpen,
  CheckCircle,
  Clock,
  Download,
  FileText,
  PlayCircle,
  Sparkles,
  Zap,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  X,
  TrendingDown
} from 'lucide-react';

interface TrainingTrailsProps {
  userRole: UserRole;
  userPoints: number;
  setUserPoints: React.Dispatch<React.SetStateAction<number>>;
  onNavigate: (tab: string, extraData?: any) => void;
  selectedTrailId?: string;
}

export const TrainingTrails: React.FC<TrainingTrailsProps> = ({
  userRole,
  userPoints,
  setUserPoints,
  onNavigate,
  selectedTrailId
}) => {
  const [trails, setTrails] = useState<CourseTrail[]>(mockCourseTrails);
  const [activeTrailModal, setActiveTrailModal] = useState<CourseTrail | null>(
    selectedTrailId ? trails.find((t) => t.id === selectedTrailId) || null : null
  );

  const [completedModules, setCompletedModules] = useState<Record<string, boolean>>({});

  const toggleModuleCompletion = (trailId: string, moduleIndex: number) => {
    const key = `${trailId}-${moduleIndex}`;
    const wasCompleted = !!completedModules[key];
    const newCompleted = { ...completedModules, [key]: !wasCompleted };
    setCompletedModules(newCompleted);

    // Give partial points
    if (!wasCompleted) {
      setUserPoints((prev) => prev + 30);
    } else {
      setUserPoints((prev) => Math.max(0, prev - 30));
    }
  };

  const handleCompleteFullTrail = (trail: CourseTrail) => {
    const updatedTrails = trails.map((t) => (t.id === trail.id ? { ...t, isCompleted: true } : t));
    setTrails(updatedTrails);
    setUserPoints((prev) => prev + trail.pointsReward);
    alert(`Parabéns! Você concluiu a trilha "${trail.title}" e ganhou +${trail.pointsReward} Pontos MTE! Benefício ativado em seu perfil.`);
    setActiveTrailModal(null);
  };

  // Calculate discount percentage based on user points
  const estimatedDiscountRate = (userPoints / 500) * 0.5; // e.g. 350 pts -> 0.35% discount

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 animate-fadeIn">
      {/* Cabeçalho */}
      <div className="bg-gradient-to-r from-[#071d41] to-purple-900 text-white p-6 rounded-xl shadow-lg border-b-4 border-yellow-400">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 bg-yellow-400 text-purple-950 font-black text-xs px-3 py-1 rounded-full uppercase tracking-wider mb-2">
              <Award className="w-3.5 h-3.5" />
              <span>Plataforma de Capacitação MTE</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black">
              Trilhas de Capacitação & Bonificação em Crédito
            </h1>
            <p className="text-sm text-purple-100 max-w-2xl mt-1">
              Capacite-se gratuitamente para gerenciar seu crédito com eficiência. A conclusão de trilhas soma pontos no seu perfil Gov.br, reduzindo taxas de juros no PROGER.
            </p>
          </div>

          {/* Card de Pontuação Gamificada do Empreendedor (Item 2.E) */}
          <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 text-center min-w-[220px]">
            <span className="text-[11px] font-bold text-yellow-300 uppercase tracking-wider block">
              Seu Saldo de Pontos MTE
            </span>
            <div className="flex items-center justify-center space-x-1 my-1">
              <Sparkles className="w-5 h-5 text-yellow-400" />
              <span className="text-3xl font-black text-white">{userPoints}</span>
              <span className="text-xs text-yellow-300 font-bold">pts</span>
            </div>
            <div className="text-[11px] bg-emerald-500/20 text-emerald-200 px-2 py-0.5 rounded font-semibold border border-emerald-400/30">
              Desconto Ativo: <strong>-{estimatedDiscountRate.toFixed(2)}% p.a.</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Banner de Explicação de Pontos e Desconto (Item 2.E) */}
      <div className="bg-emerald-50 border border-emerald-300 p-4 rounded-xl flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-emerald-900 shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-emerald-600 text-white rounded-xl flex items-center justify-center font-black text-lg shrink-0">
            %
          </div>
          <div>
            <strong className="text-emerald-950 text-sm block">
              Programa de Recompensa e Educação Financeira MTE
            </strong>
            <p className="text-emerald-800 leading-relaxed">
              Cada curso concluído acumula de 100 a 200 pontos. Esses pontos são convertidos automaticamente em <strong>redução de taxa de juros</strong> ou <strong>meses adicionais de carência</strong> na contratação de linhas de crédito do PROGER!
            </p>
          </div>
        </div>

        <button
          onClick={() => onNavigate('quiz')}
          className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-4 py-2 rounded-lg shrink-0 flex items-center space-x-1.5 shadow"
        >
          <TrendingDown className="w-4 h-4 text-yellow-300" />
          <span>Simular Crédito com Desconto</span>
        </button>
      </div>

      {/* Grid de Trilhas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {trails.map((trail) => (
          <div
            key={trail.id}
            className={`bg-white rounded-xl shadow-md border-2 transition p-6 space-y-4 flex flex-col justify-between ${
              trail.isCompleted ? 'border-emerald-500 bg-emerald-50/20' : 'border-gray-200 hover:border-[#1351b4]'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="bg-purple-100 text-purple-900 font-extrabold text-xs px-2.5 py-0.5 rounded">
                  {trail.category}
                </span>

                <div className="flex items-center space-x-2">
                  <span className="text-xs font-bold text-yellow-700 bg-yellow-100 px-2 py-0.5 rounded flex items-center space-x-1">
                    <Sparkles className="w-3 h-3 text-yellow-600" />
                    <span>+{trail.pointsReward} Pontos</span>
                  </span>

                  {trail.isCompleted && (
                    <span className="bg-emerald-100 text-emerald-800 font-bold text-xs px-2 py-0.5 rounded flex items-center space-x-1">
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>Concluído</span>
                    </span>
                  )}
                </div>
              </div>

              <h3 className="text-lg font-black text-gray-900">{trail.title}</h3>
              <p className="text-xs text-gray-600 leading-relaxed">{trail.description}</p>

              {/* Informações técnicas do curso */}
              <div className="grid grid-cols-3 gap-2 bg-gray-50 p-2.5 rounded-lg text-center text-xs text-gray-700">
                <div>
                  <span className="text-[10px] text-gray-500 block uppercase font-bold">Carga Horária</span>
                  <strong className="font-extrabold text-[#1351b4]">{trail.totalHours} Horas</strong>
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 block uppercase font-bold">Módulos</span>
                  <strong className="font-extrabold text-gray-800">{trail.modulesCount} Aulas</strong>
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 block uppercase font-bold">Certificado</span>
                  <strong className="font-extrabold text-emerald-700">MTE / FAT</strong>
                </div>
              </div>

              {/* Benefício em crédito */}
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 p-2.5 rounded-lg text-xs font-bold flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Benefício no Crédito: {trail.discountBenefit}</span>
              </div>
            </div>

            <div className="pt-3 border-t flex items-center justify-between">
              <span className="text-[11px] text-gray-500 font-medium">
                Público: {trail.targetProfile}
              </span>

              <button
                onClick={() => setActiveTrailModal(trail)}
                className="bg-[#1351b4] hover:bg-[#0c326f] text-white px-4 py-2 rounded-lg font-bold text-xs flex items-center space-x-1.5 shadow-sm"
              >
                <span>Acessar Conteúdo</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL DE CONTEÚDO DA TRILHA E MATERIAL DIDÁTICO */}
      {activeTrailModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-200 animate-scaleIn">
            {/* Header do Modal */}
            <div className="bg-gradient-to-r from-[#071d41] to-[#1351b4] text-white p-5 sticky top-0 z-10 flex items-center justify-between">
              <div>
                <span className="text-yellow-300 font-bold text-xs uppercase tracking-wider block">
                  Trilha MTE • {activeTrailModal.category}
                </span>
                <h3 className="text-lg font-black">{activeTrailModal.title}</h3>
              </div>
              <button
                onClick={() => setActiveTrailModal(null)}
                className="text-gray-300 hover:text-white p-1"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-6 text-sm text-gray-800">
              {/* Resumo */}
              <div className="bg-purple-50 border border-purple-200 p-4 rounded-xl flex items-center justify-between text-xs text-purple-950">
                <div className="flex items-center space-x-2">
                  <Award className="w-5 h-5 text-purple-700 shrink-0" />
                  <span>
                    Conclua todos os módulos abaixo para garantir <strong>+{activeTrailModal.pointsReward} Pontos MTE</strong> e emitir o Certificado Digital MTE.
                  </span>
                </div>
              </div>

              {/* Módulos do Curso */}
              <div className="space-y-3">
                <h4 className="font-extrabold text-gray-900 text-base flex items-center space-x-2">
                  <BookOpen className="w-5 h-5 text-[#1351b4]" />
                  <span>Conteúdo Programático ({activeTrailModal.modulesCount} Módulos)</span>
                </h4>

                <div className="space-y-2">
                  {activeTrailModal.modules.map((mod, idx) => {
                    const isModCompleted = !!completedModules[`${activeTrailModal.id}-${idx}`];
                    return (
                      <div
                        key={idx}
                        className={`p-3.5 rounded-xl border transition flex items-start justify-between gap-3 ${
                          isModCompleted ? 'bg-emerald-50 border-emerald-300' : 'bg-gray-50 border-gray-200'
                        }`}
                      >
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <span className="font-bold text-gray-900 text-xs">{mod.title}</span>
                            <span className="text-[10px] bg-gray-200 text-gray-700 px-2 py-0.5 rounded font-semibold">
                              {mod.durationHours}h
                            </span>
                          </div>
                          <p className="text-xs text-gray-600 leading-relaxed">{mod.description}</p>
                        </div>

                        <button
                          onClick={() => toggleModuleCompletion(activeTrailModal.id, idx)}
                          className={`px-3 py-1.5 rounded-lg font-bold text-xs shrink-0 flex items-center space-x-1 transition ${
                            isModCompleted
                              ? 'bg-emerald-600 text-white'
                              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-100'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{isModCompleted ? 'Concluído' : 'Marcar como Lido'}</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Material Didático */}
              <div className="space-y-2 pt-2 border-t">
                <h4 className="font-extrabold text-gray-900 text-sm flex items-center space-x-2">
                  <FileText className="w-4 h-4 text-[#1351b4]" />
                  <span>Material Didático Disponível</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {activeTrailModal.materials.map((mat, i) => (
                    <div key={i} className="bg-gray-50 p-2.5 rounded-lg border flex items-center justify-between">
                      <span className="font-semibold text-gray-800 truncate max-w-[200px]">{mat.title}</span>
                      <button
                        onClick={() => alert(`Simulação de download do arquivo didático: ${mat.title}`)}
                        className="text-[#1351b4] hover:underline font-bold text-[11px] flex items-center space-x-1"
                      >
                        <Download className="w-3 h-3" />
                        <span>Baixar {mat.type}</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Botão de Conclusão Total */}
              <div className="pt-4 border-t flex items-center justify-between">
                <button
                  onClick={() => setActiveTrailModal(null)}
                  className="text-gray-600 hover:text-gray-900 text-xs font-semibold"
                >
                  Fechar
                </button>

                <button
                  onClick={() => handleCompleteFullTrail(activeTrailModal)}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-black px-6 py-2.5 rounded-lg text-xs flex items-center space-x-2 shadow-lg"
                >
                  <Sparkles className="w-4 h-4 text-yellow-300" />
                  <span>Concluir Trilha & Emitir Certificado</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
