import React, { useState } from 'react';
import { ContractItem } from '../types';
import { mockContracts } from '../data/mockData';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend
} from 'recharts';
import {
  FileCheck2,
  TrendingDown,
  Calendar,
  CheckCircle2,
  Clock,
  DollarSign,
  Download,
  AlertCircle,
  X,
  PieChart as PieIcon,
  ShieldCheck,
  Building
} from 'lucide-react';

interface ContractHistoryProps {
  contracts: ContractItem[];
}

export const ContractHistory: React.FC<ContractHistoryProps> = ({ contracts = mockContracts }) => {
  const [selectedContract, setSelectedContract] = useState<ContractItem | null>(contracts[0] || null);

  if (!selectedContract) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 text-center text-gray-500">
        Nenhum contrato de financiamento PROGER encontrado em seu perfil.
      </div>
    );
  }

  // Graph Data for Recharts: Paid vs Remaining Installments
  const installmentsPieData = [
    { name: 'Parcelas Pagas', value: selectedContract.paidInstallments, color: '#168821' },
    {
      name: 'Parcelas a Vencer',
      value: selectedContract.totalInstallments - selectedContract.paidInstallments,
      color: '#1351b4'
    }
  ];

  const financialBalanceData = [
    { name: 'Valor Total', valor: selectedContract.totalAmount },
    { name: 'Já Amortizado', valor: selectedContract.paidAmount },
    { name: 'Saldo Devedor', valor: selectedContract.remainingBalance }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 animate-fadeIn">
      {/* Cabeçalho */}
      <div className="bg-gradient-to-r from-[#071d41] to-[#1351b4] text-white p-6 rounded-xl shadow-lg border-b-4 border-yellow-400">
        <div className="inline-flex items-center space-x-1.5 bg-yellow-400 text-blue-950 font-black text-xs px-3 py-1 rounded-full uppercase tracking-wider mb-2">
          <FileCheck2 className="w-3.5 h-3.5" />
          <span>Gestão de Financiamentos MTE / FAT</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-black">
          Histórico de Contratos & Extratos de Financiamento
        </h1>
        <p className="text-sm text-blue-100 max-w-2xl mt-1">
          Acompanhe o saldo devedor, cronograma de parcelas e extrato detalhado dos seus contratos ativos e liquidados pelo PROGER.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Coluna 1: Lista de Contratos */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 space-y-3">
          <h3 className="font-extrabold text-gray-900 text-sm border-b pb-2 flex items-center justify-between">
            <span>Seus Contratos PROGER</span>
            <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
              {contracts.length} Contratos
            </span>
          </h3>

          <div className="space-y-2">
            {contracts.map((ctr) => {
              const isSelected = selectedContract.id === ctr.id;
              return (
                <button
                  key={ctr.id}
                  onClick={() => setSelectedContract(ctr)}
                  className={`w-full text-left p-4 rounded-xl border transition ${
                    isSelected
                      ? 'bg-blue-50/90 border-[#1351b4] ring-2 ring-blue-500/20 shadow-sm'
                      : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs mb-1">
                    <strong className="text-[#1351b4] font-mono">{ctr.id}</strong>
                    <span
                      className={`font-extrabold px-2 py-0.5 rounded text-[10px] ${
                        ctr.status === 'Ativo'
                          ? 'bg-emerald-100 text-emerald-800'
                          : ctr.status === 'Liquidado'
                          ? 'bg-blue-100 text-blue-900'
                          : 'bg-amber-100 text-amber-900'
                      }`}
                    >
                      {ctr.status}
                    </span>
                  </div>

                  <h4 className="font-bold text-gray-900 text-xs truncate">{ctr.creditLineName}</h4>
                  <p className="text-[11px] text-gray-500">{ctr.bankName}</p>

                  <div className="flex items-center justify-between text-xs mt-3 pt-2 border-t border-gray-200/60">
                    <div>
                      <span className="text-[10px] text-gray-400 block">Total Financiado</span>
                      <strong className="text-gray-800">R$ {ctr.totalAmount.toLocaleString('pt-BR')}</strong>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-gray-400 block">Taxa FAT</span>
                      <strong className="text-emerald-700">{ctr.interestRate}% a.a.</strong>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Coluna 2 e 3: Painel Gráfico Detalhado do Contrato Selecionado (Item 2.D) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 space-y-6">
            {/* Header do Contrato */}
            <div className="border-b pb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="bg-[#1351b4] text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                  Contrato Operador {selectedContract.bankName}
                </span>
                <h3 className="text-xl font-black text-gray-900 mt-1">
                  {selectedContract.creditLineName}
                </h3>
                <span className="text-xs text-gray-500 font-mono">
                  Código: {selectedContract.id} • Protocolo: {selectedContract.protocolId}
                </span>
              </div>

              <div className="text-right bg-emerald-50 p-3 rounded-lg border border-emerald-200">
                <span className="text-[10px] text-emerald-800 uppercase font-bold block">
                  Saldo Devedor Atual
                </span>
                <strong className="text-emerald-700 text-2xl font-black">
                  R$ {selectedContract.remainingBalance.toLocaleString('pt-BR')}
                </strong>
              </div>
            </div>

            {/* Grid de Métricas Principais */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-gray-50 p-4 rounded-xl border text-center text-xs">
              <div>
                <span className="text-[10px] text-gray-500 font-bold uppercase block">Valor Contratado</span>
                <strong className="text-gray-900 text-sm font-extrabold">
                  R$ {selectedContract.totalAmount.toLocaleString('pt-BR')}
                </strong>
              </div>
              <div>
                <span className="text-[10px] text-gray-500 font-bold uppercase block">Taxa de Juros FAT</span>
                <strong className="text-emerald-700 text-sm font-extrabold">
                  {selectedContract.interestRate}% a.a.
                </strong>
              </div>
              <div>
                <span className="text-[10px] text-gray-500 font-bold uppercase block">Prazo Contratado</span>
                <strong className="text-gray-900 text-sm font-extrabold">
                  {selectedContract.totalInstallments} Meses
                </strong>
              </div>
              <div>
                <span className="text-[10px] text-gray-500 font-bold uppercase block">Carência Inicial</span>
                <strong className="text-blue-900 text-sm font-extrabold">
                  {selectedContract.gracePeriodMonths} Meses
                </strong>
              </div>
            </div>

            {/* GRÁFICOS INTUITIVOS RECHARTS (Item 2.D do PDF) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50 p-4 rounded-xl border">
              {/* Gráfico 1: Pie Chart de Parcelas */}
              <div className="space-y-2 text-center">
                <h4 className="font-extrabold text-xs text-gray-800 uppercase tracking-wider flex items-center justify-center space-x-1">
                  <PieIcon className="w-4 h-4 text-[#1351b4]" />
                  <span>Parcelas Pagas vs A Vencer</span>
                </h4>
                <div className="h-48 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={installmentsPieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={70}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {installmentsPieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => [`${value} parcelas`, 'Quantidade']} />
                      <Legend wrapperStyle={{ fontSize: '11px' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <p className="text-[11px] text-gray-600 font-medium">
                  {selectedContract.paidInstallments} de {selectedContract.totalInstallments} parcelas pagas ({Math.round((selectedContract.paidInstallments / selectedContract.totalInstallments) * 100)}%)
                </p>
              </div>

              {/* Gráfico 2: Bar Chart de Amortização Financeira */}
              <div className="space-y-2 text-center">
                <h4 className="font-extrabold text-xs text-gray-800 uppercase tracking-wider flex items-center justify-center space-x-1">
                  <TrendingDown className="w-4 h-4 text-emerald-600" />
                  <span>Amortização do Saldo (R$)</span>
                </h4>
                <div className="h-48 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={financialBalanceData}>
                      <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                      <YAxis tick={{ fontSize: 9 }} />
                      <Tooltip formatter={(val: number) => [`R$ ${val.toLocaleString('pt-BR')}`, 'Valor']} />
                      <Bar dataKey="valor" fill="#1351b4" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Próximo Vencimento e Botão de Impressão do Boleto */}
            {selectedContract.status === 'Ativo' && (
              <div className="bg-amber-50 border border-amber-300 p-4 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-amber-950">
                <div className="flex items-center space-x-3">
                  <Calendar className="w-5 h-5 text-amber-700 shrink-0" />
                  <div>
                    <strong className="block text-sm">
                      Próxima Parcela: R$ {selectedContract.nextInstallmentValue?.toLocaleString('pt-BR')}
                    </strong>
                    <span className="text-amber-800">
                      Vencimento em: <strong>{selectedContract.nextDueDate}</strong>
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => alert(`Simulação de emissão do Boleto da Parcela do contrato ${selectedContract.id}`)}
                  className="bg-[#1351b4] hover:bg-[#0c326f] text-white px-4 py-2 rounded-lg font-bold text-xs flex items-center space-x-1.5 shadow-sm shrink-0"
                >
                  <Download className="w-4 h-4 text-yellow-300" />
                  <span>Emitir Boleto / Guia</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
