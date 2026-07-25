import React, { useState } from 'react';
import { CreditApplication, UserRole } from '../types';
import { mockCreditLines } from '../data/mockData';
import {
  FileText,
  Upload,
  CheckCircle,
  Clock,
  Building,
  ShieldCheck,
  Send,
  AlertCircle,
  Paperclip,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Info
} from 'lucide-react';

interface CreditApplicationFormProps {
  userRole: UserRole;
  applications: CreditApplication[];
  setApplications: React.Dispatch<React.SetStateAction<CreditApplication[]>>;
  initialLineId?: string;
  initialAmount?: number;
  onNavigate: (tab: string, extraData?: any) => void;
}

export const CreditApplicationForm: React.FC<CreditApplicationFormProps> = ({
  userRole,
  applications,
  setApplications,
  initialLineId,
  initialAmount,
  onNavigate
}) => {
  const [activeSubView, setActiveSubView] = useState<'form' | 'list'>('list');
  const [selectedAppForDetail, setSelectedAppForDetail] = useState<CreditApplication | null>(
    applications[0] || null
  );

  // Form State
  const [selectedLineId, setSelectedLineId] = useState<string>(initialLineId || mockCreditLines[0].id);
  const [requestedAmount, setRequestedAmount] = useState<number>(initialAmount || 50000);
  const [termMonths, setTermMonths] = useState<number>(36);
  const [bankName, setBankName] = useState<string>('Banco do Brasil');
  const [enterpriseName, setEnterpriseName] = useState<string>('Minha Empresa Ltda');
  const [cnpjOrCpf, setCnpjOrCpf] = useState<string>('12.345.678/0001-90');
  const [attachedFiles, setAttachedFiles] = useState<string[]>([
    'RG_CPF_Socio.pdf',
    'Comprovante_Residencia.pdf',
    'CCMEI_Certificado.pdf'
  ]);

  const [uploadedFileTemp, setUploadedFileTemp] = useState<string>('');

  const selectedLineObj = mockCreditLines.find((l) => l.id === selectedLineId) || mockCreditLines[0];

  const handleAddDocument = () => {
    if (!uploadedFileTemp.trim()) return;
    setAttachedFiles([...attachedFiles, uploadedFileTemp.trim()]);
    setUploadedFileTemp('');
  };

  const handleRemoveDocument = (index: number) => {
    setAttachedFiles(attachedFiles.filter((_, i) => i !== index));
  };

  const handleSubmitApplication = (e: React.FormEvent) => {
    e.preventDefault();

    if (userRole === 'visitor') {
      alert('Para formalizar e enviar uma proposta aos bancos operadores, efetue login com sua conta Gov.br!');
      return;
    }

    const newProtocol = `PRG-2026-${Math.floor(10000 + Math.random() * 90000)}`;

    const newApp: CreditApplication = {
      id: newProtocol,
      createdAt: new Date().toISOString(),
      creditLineId: selectedLineObj.id,
      creditLineName: selectedLineObj.name,
      requestedAmount,
      termMonths,
      bankName,
      enterpriseName,
      cnpjOrCpf,
      status: 'Em Análise Documental',
      currentStepIndex: 1,
      documentsAttached: attachedFiles,
      bankAgentNotes: `Proposta recebida com sucesso pelo ${bankName}. Análise documental em andamento.`
    };

    setApplications([newApp, ...applications]);
    setSelectedAppForDetail(newApp);
    setActiveSubView('list');
    alert(`Solicitação protocolada com sucesso! Número do Protocolo: ${newProtocol}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 animate-fadeIn">
      {/* Cabeçalho */}
      <div className="bg-gradient-to-r from-[#071d41] to-[#1351b4] text-white p-6 rounded-xl shadow-lg border-b-4 border-yellow-400">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 bg-yellow-400 text-blue-950 font-black text-xs px-3 py-1 rounded-full uppercase tracking-wider mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Plataforma Oficial MTE / FAT</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black">
              Solicitações de Crédito PROGER & Acompanhamento
            </h1>
            <p className="text-sm text-blue-100 max-w-2xl mt-1">
              Encaminhe propostas de financiamento com taxa subsidiada aos bancos operadores (Banco do Brasil, Caixa, BNB, BASA) e acompanhe o status em tempo real por protocolo único.
            </p>
          </div>

          <div className="flex items-center space-x-2 bg-white/10 p-1.5 rounded-lg border border-white/20">
            <button
              onClick={() => setActiveSubView('list')}
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition ${
                activeSubView === 'list'
                  ? 'bg-yellow-400 text-blue-950 shadow'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              Minhas Solicitações ({applications.length})
            </button>
            <button
              onClick={() => setActiveSubView('form')}
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition ${
                activeSubView === 'form'
                  ? 'bg-yellow-400 text-blue-950 shadow'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              + Nova Solicitação
            </button>
          </div>
        </div>
      </div>

      {/* SUBVIEW 1: FORMULÁRIO DE NOVA SOLICITAÇÃO (Item 2.B) */}
      {activeSubView === 'form' && (
        <form onSubmit={handleSubmitApplication} className="bg-white p-6 rounded-xl shadow-md border border-gray-200 space-y-6 animate-fadeIn">
          <div className="border-b pb-3 flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-[#071d41] flex items-center space-x-2">
              <FileText className="w-5 h-5 text-[#1351b4]" />
              <span>Formulário de Protocolo de Crédito PROGER</span>
            </h2>
            <span className="text-xs text-gray-500 font-medium">Preenchimento rápido em 3 minutos</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Escolha da Linha */}
            <div>
              <label className="block text-xs font-bold text-gray-800 mb-1">
                Linha de Crédito Selecionada <span className="text-red-500">*</span>
              </label>
              <select
                value={selectedLineId}
                onChange={(e) => setSelectedLineId(e.target.value)}
                className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2.5 text-sm font-semibold text-gray-800 focus:ring-2 focus:ring-[#1351b4]"
              >
                {mockCreditLines.map((line) => (
                  <option key={line.id} value={line.id}>
                    {line.name} ({line.interestRateAnnual}% a.a.)
                  </option>
                ))}
              </select>
            </div>

            {/* Banco Operador Financiador */}
            <div>
              <label className="block text-xs font-bold text-gray-800 mb-1">
                Banco Operador de Preferência <span className="text-red-500">*</span>
              </label>
              <select
                value={bankName}
                onChange={(e) => setBankName(e.target.value)}
                className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2.5 text-sm font-semibold text-gray-800 focus:ring-2 focus:ring-[#1351b4]"
              >
                {selectedLineObj.participatingBanks.map((bank) => (
                  <option key={bank} value={bank}>
                    {bank}
                  </option>
                ))}
              </select>
            </div>

            {/* Valor Solicitado e Prazo */}
            <div>
              <label className="block text-xs font-bold text-gray-800 mb-1">
                Valor do Empréstimo Pretendido (R$) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                min={1000}
                max={selectedLineObj.maxAmount}
                step={1000}
                value={requestedAmount}
                onChange={(e) => setRequestedAmount(Number(e.target.value))}
                className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2.5 text-sm font-bold text-blue-900 focus:ring-2 focus:ring-[#1351b4]"
              />
              <span className="text-[10px] text-gray-500">
                Limite máximo desta linha: R$ {selectedLineObj.maxAmount.toLocaleString('pt-BR')}
              </span>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-800 mb-1">
                Prazo Desejado de Pagamento (Meses)
              </label>
              <select
                value={termMonths}
                onChange={(e) => setTermMonths(Number(e.target.value))}
                className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2.5 text-sm font-semibold text-gray-800 focus:ring-2 focus:ring-[#1351b4]"
              >
                <option value={12}>12 Meses (1 ano)</option>
                <option value={24}>24 Meses (2 anos)</option>
                <option value={36}>36 Meses (3 anos)</option>
                <option value={48}>48 Meses (4 anos)</option>
                <option value={60}>60 Meses (5 anos)</option>
                <option value={72}>72 Meses (6 anos)</option>
              </select>
            </div>

            {/* Dados do Empreendimento */}
            <div>
              <label className="block text-xs font-bold text-gray-800 mb-1">
                Razão Social / Nome Fantasia
              </label>
              <input
                type="text"
                value={enterpriseName}
                onChange={(e) => setEnterpriseName(e.target.value)}
                className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-[#1351b4]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-800 mb-1">
                CNPJ / CPF do Solicitante
              </label>
              <input
                type="text"
                value={cnpjOrCpf}
                onChange={(e) => setCnpjOrCpf(e.target.value)}
                className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-[#1351b4]"
              />
            </div>
          </div>

          {/* Anexo de Documentos Obrigatórios */}
          <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-3">
            <h3 className="font-extrabold text-gray-900 text-xs uppercase tracking-wider flex items-center space-x-1.5">
              <Paperclip className="w-4 h-4 text-[#1351b4]" />
              <span>Anexar Documentação para Análise pelo Banco {bankName}</span>
            </h3>

            <div className="flex flex-col sm:flex-row items-center gap-2">
              <input
                type="text"
                placeholder="Nome do arquivo em PDF/Imagem (Ex: Declaracao_Faturamento.pdf)"
                value={uploadedFileTemp}
                onChange={(e) => setUploadedFileTemp(e.target.value)}
                className="w-full bg-white border border-gray-300 rounded-lg p-2 text-xs focus:ring-2 focus:ring-[#1351b4]"
              />
              <button
                type="button"
                onClick={handleAddDocument}
                className="w-full sm:w-auto bg-[#1351b4] hover:bg-[#0c326f] text-white px-4 py-2 rounded-lg font-bold text-xs shrink-0 flex items-center justify-center space-x-1"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Simular Anexo</span>
              </button>
            </div>

            {/* Lista de Documentos Anexados */}
            <div className="space-y-1.5">
              {attachedFiles.map((doc, idx) => (
                <div
                  key={idx}
                  className="bg-white p-2 rounded-lg border flex items-center justify-between text-xs text-gray-800"
                >
                  <span className="font-medium flex items-center space-x-2">
                    <Paperclip className="w-3.5 h-3.5 text-gray-400" />
                    <span>{doc}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => handleRemoveDocument(idx)}
                    className="text-red-500 hover:underline font-bold text-[11px]"
                  >
                    Remover
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t flex items-center justify-between">
            <button
              type="button"
              onClick={() => setActiveSubView('list')}
              className="text-gray-600 hover:text-gray-900 text-xs font-semibold"
            >
              Cancelar
            </button>

            <button
              type="submit"
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-lg font-black text-sm flex items-center space-x-2 shadow-lg"
            >
              <Send className="w-4 h-4 text-yellow-300" />
              <span>Gerar Protocolo e Encaminhar ao Banco</span>
            </button>
          </div>
        </form>
      )}

      {/* SUBVIEW 2: LISTA E TRACKER LIVE DE PROTOCOLOS (Item 2.B) */}
      {activeSubView === 'list' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fadeIn">
          {/* Lista de Protocolos */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 space-y-3">
            <h3 className="font-extrabold text-gray-900 text-sm border-b pb-2 flex items-center justify-between">
              <span>Protocolos em Andamento</span>
              <span className="text-xs bg-blue-100 text-[#1351b4] font-bold px-2 py-0.5 rounded-full">
                {applications.length}
              </span>
            </h3>

            <div className="space-y-2">
              {applications.map((app) => {
                const isSelected = selectedAppForDetail?.id === app.id;
                return (
                  <button
                    key={app.id}
                    onClick={() => setSelectedAppForDetail(app)}
                    className={`w-full text-left p-3.5 rounded-xl border transition ${
                      isSelected
                        ? 'bg-blue-50/80 border-[#1351b4] ring-2 ring-blue-500/20 shadow-sm'
                        : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs mb-1">
                      <strong className="text-[#1351b4] font-mono font-bold">{app.id}</strong>
                      <span className="text-[10px] text-gray-500">
                        {new Date(app.createdAt).toLocaleDateString('pt-BR')}
                      </span>
                    </div>

                    <h4 className="font-bold text-gray-900 text-xs truncate">{app.creditLineName}</h4>

                    <div className="flex items-center justify-between text-[11px] mt-2">
                      <span className="font-bold text-gray-700">
                        R$ {app.requestedAmount.toLocaleString('pt-BR')}
                      </span>
                      <span className="bg-amber-100 text-amber-900 font-extrabold px-2 py-0.5 rounded text-[10px]">
                        {app.status}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Linha do Tempo / Tracker do Protocolo Selecionado */}
          {selectedAppForDetail && (
            <div className="lg:col-span-2 bg-white rounded-xl shadow-md border border-gray-200 p-6 space-y-6">
              <div className="border-b pb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                <div>
                  <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded uppercase">
                    Acompanhamento em Tempo Real
                  </span>
                  <h3 className="text-xl font-black text-gray-900 mt-1">
                    Protocolo: <span className="text-[#1351b4] font-mono">{selectedAppForDetail.id}</span>
                  </h3>
                  <p className="text-xs text-gray-500">
                    Banco Financiador Operador: <strong>{selectedAppForDetail.bankName}</strong>
                  </p>
                </div>

                <div className="text-right text-xs">
                  <span className="text-gray-500 block">Valor Solicitado</span>
                  <strong className="text-emerald-700 text-lg font-black">
                    R$ {selectedAppForDetail.requestedAmount.toLocaleString('pt-BR')}
                  </strong>
                </div>
              </div>

              {/* TIMELINE DE STATUS (Passos de Análise do Banco) */}
              <div className="space-y-3">
                <h4 className="font-bold text-gray-800 text-xs uppercase tracking-wider">
                  Etapas da Análise de Crédito PROGER:
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 text-center text-xs">
                  {[
                    { step: 0, label: 'Enviado MTE' },
                    { step: 1, label: 'Análise Documentos' },
                    { step: 2, label: 'Aprovação Banco' },
                    { step: 3, label: 'Liberação FAT' },
                    { step: 4, label: 'Contratado' }
                  ].map((st) => {
                    const isPassed = selectedAppForDetail.currentStepIndex >= st.step;
                    const isCurrent = selectedAppForDetail.currentStepIndex === st.step;
                    return (
                      <div
                        key={st.step}
                        className={`p-2.5 rounded-lg border font-bold transition flex flex-col items-center justify-center space-y-1 ${
                          isPassed
                            ? isCurrent
                              ? 'bg-amber-100 border-amber-400 text-amber-900 ring-2 ring-amber-400/30'
                              : 'bg-emerald-50 border-emerald-300 text-emerald-800'
                            : 'bg-gray-50 border-gray-200 text-gray-400'
                        }`}
                      >
                        <CheckCircle2
                          className={`w-4 h-4 ${
                            isPassed ? (isCurrent ? 'text-amber-600' : 'text-emerald-600') : 'text-gray-300'
                          }`}
                        />
                        <span className="text-[10px] leading-tight">{st.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Parecer do Agente Bancário */}
              <div className="bg-blue-50 border-l-4 border-[#1351b4] p-4 rounded-r-lg space-y-1 text-xs text-blue-950">
                <span className="font-extrabold flex items-center space-x-1">
                  <Info className="w-4 h-4 text-[#1351b4]" />
                  <span>Parecer Atual do Agente Financeiro ({selectedAppForDetail.bankName}):</span>
                </span>
                <p className="text-gray-700 leading-relaxed">
                  {selectedAppForDetail.bankAgentNotes || 'Em processamento pelo sistema do banco parceiro.'}
                </p>
              </div>

              {/* Documentos Anexados ao Protocolo */}
              <div className="space-y-2 pt-2 border-t text-xs">
                <span className="font-bold text-gray-800 block">Documentos Anexados a esta Solicitação:</span>
                <div className="flex flex-wrap gap-2">
                  {selectedAppForDetail.documentsAttached.map((doc, i) => (
                    <span
                      key={i}
                      className="bg-gray-100 border text-gray-700 px-3 py-1 rounded-full font-medium flex items-center space-x-1"
                    >
                      <Paperclip className="w-3 h-3 text-gray-400" />
                      <span>{doc}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
