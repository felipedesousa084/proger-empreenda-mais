import React, { useState } from 'react';
import {
  FileCheck,
  Building,
  CheckCircle2,
  ExternalLink,
  BookOpen,
  Award,
  ShieldAlert,
  Sparkles,
  ChevronRight,
  HelpCircle,
  Download,
  Users
} from 'lucide-react';

interface FormalizationTutorialsProps {
  onNavigate: (tab: string, extraData?: any) => void;
}

export const FormalizationTutorials: React.FC<FormalizationTutorialsProps> = ({ onNavigate }) => {
  const [activeSubTab, setActiveSubTab] = useState<'mei' | 'rural'>('mei');

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 animate-fadeIn">
      {/* Banner Superior MTE */}
      <div className="bg-gradient-to-r from-[#071d41] to-[#1351b4] text-white p-6 rounded-xl shadow-lg border-b-4 border-yellow-400">
        <div className="inline-flex items-center space-x-1.5 bg-yellow-400 text-blue-950 font-black text-xs px-3 py-1 rounded-full uppercase tracking-wider mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Inclusão Produtiva e Formalização</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-black">
          Guia de Formalização e Acesso ao Crédito PROGER
        </h1>
        <p className="text-sm text-blue-100 max-w-3xl mt-1">
          Aprenda como transformar seu trabalho autônomo ou atividade rural em um negócio formalizado. A abertura do MEI e a emissão do CAF são gratuitas e garantem elegibilidade imediata às menores taxas do Fundo de Amparo ao Trabalhador (FAT).
        </p>
      </div>

      {/* Seletor de Categoria (MEI vs Produtor Rural) */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveSubTab('mei')}
          className={`px-6 py-3 font-bold text-sm border-b-2 transition flex items-center space-x-2 ${
            activeSubTab === 'mei'
              ? 'border-[#1351b4] text-[#1351b4] bg-blue-50/50'
              : 'border-transparent text-gray-500 hover:text-gray-800'
          }`}
        >
          <Building className="w-4 h-4" />
          <span>Abertura de MEI (Trabalhador Autônomo Urbano)</span>
        </button>

        <button
          onClick={() => setActiveSubTab('rural')}
          className={`px-6 py-3 font-bold text-sm border-b-2 transition flex items-center space-x-2 ${
            activeSubTab === 'rural'
              ? 'border-[#1351b4] text-[#1351b4] bg-blue-50/50'
              : 'border-transparent text-gray-500 hover:text-gray-800'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Registro CAF / Produtor Rural Familiar</span>
        </button>
      </div>

      {/* TUTORIAL MEI */}
      {activeSubTab === 'mei' && (
        <div className="space-y-8 animate-fadeIn">
          {/* Card de Vantagens */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm space-y-2">
              <div className="w-10 h-10 bg-emerald-100 text-emerald-800 rounded-lg flex items-center justify-center font-extrabold text-lg">
                1
              </div>
              <h3 className="font-extrabold text-gray-900 text-sm">Acesso a Crédito Subsidiado</h3>
              <p className="text-xs text-gray-600">
                Com o CNPJ MEI, você se qualifica ao PROGER Urbano com taxas de juros de apenas ~8,5% a.a. e carência até 24 meses.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm space-y-2">
              <div className="w-10 h-10 bg-blue-100 text-[#1351b4] rounded-lg flex items-center justify-center font-extrabold text-lg">
                2
              </div>
              <h3 className="font-extrabold text-gray-900 text-sm">Direitos Previdenciários INSS</h3>
              <p className="text-xs text-gray-600">
                Garantia de aposentadoria por idade, auxílio-doença, salário-maternidade e proteção da família com contribuição reduzida.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm space-y-2">
              <div className="w-10 h-10 bg-purple-100 text-purple-800 rounded-lg flex items-center justify-center font-extrabold text-lg">
                3
              </div>
              <h3 className="font-extrabold text-gray-900 text-sm">Emissão de Nota Fiscal e Conta PJ</h3>
              <p className="text-xs text-gray-600">
                Poder vender para empresas e órgãos públicos com emissão de nota fiscal de serviços/comércio e conta bancária empresarial.
              </p>
            </div>
          </div>

          {/* Passo a Passo para Abertura no Portal Gov.br */}
          <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200 space-y-6">
            <div className="border-b pb-3 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-extrabold text-[#071d41] flex items-center space-x-2">
                  <FileCheck className="w-5 h-5 text-[#1351b4]" />
                  <span>Passo a Passo Oficial para Formalização MEI (100% Gratuito)</span>
                </h3>
                <p className="text-xs text-gray-600 mt-1">
                  Siga estas 4 etapas simples para emitir seu Certificado de MEI (CCMEI):
                </p>
              </div>

              <a
                href="https://www.gov.br/empresas-e-negocios/pt-br/empreendedor"
                target="_blank"
                rel="noreferrer"
                className="hidden sm:flex items-center space-x-1.5 bg-[#1351b4] hover:bg-[#0c326f] text-white px-4 py-2 rounded-lg font-bold text-xs shadow-sm"
              >
                <span>Portal do Empreendedor</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <span className="w-6 h-6 bg-[#1351b4] text-white rounded-full flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    1
                  </span>
                  <div className="text-xs">
                    <strong className="text-gray-900 block text-sm">Acesse o Portal do Empreendedor com sua conta Gov.br</strong>
                    <p className="text-gray-600 mt-1">
                      Acesse www.gov.br/mei e informe seu CPF e senha da conta Gov.br (nível Prata ou Ouro).
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <span className="w-6 h-6 bg-[#1351b4] text-white rounded-full flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    2
                  </span>
                  <div className="text-xs">
                    <strong className="text-gray-900 block text-sm">Selecione suas Atividades Econômicas (Ocupação)</strong>
                    <p className="text-gray-600 mt-1">
                      Escolha a ocupação principal (ex: Salão de beleza, Comércio de vestuário, Prestação de serviços de informática) e até 15 secundárias.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <span className="w-6 h-6 bg-[#1351b4] text-white rounded-full flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    3
                  </span>
                  <div className="text-xs">
                    <strong className="text-gray-900 block text-sm">Defina o Nome Fantasia e Endereço Comercial</strong>
                    <p className="text-gray-600 mt-1">
                      O endereço pode ser residencial ou do seu ponto comercial, conforme regras da sua prefeitura local.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <span className="w-6 h-6 bg-[#1351b4] text-white rounded-full flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    4
                  </span>
                  <div className="text-xs">
                    <strong className="text-gray-900 block text-sm">Emissão Imediata do CCMEI e CNPJ</strong>
                    <p className="text-gray-600 mt-1">
                      Pronto! Seu Certificado de Condição de Microempreendedor Individual é gerado na hora com seu número de CNPJ.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-300 p-4 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-yellow-900">
              <div className="flex items-center space-x-2">
                <ShieldAlert className="w-5 h-5 text-yellow-700 shrink-0" />
                <span>
                  <strong>Aviso Importante:</strong> A formalização de MEI é totalmente <strong>GRATUITA</strong> no portal oficial do Governo Federal. Cuidado com sites terceiros que cobram taxas ilegais.
                </span>
              </div>
              <button
                onClick={() => onNavigate('quiz')}
                className="bg-[#1351b4] hover:bg-[#0c326f] text-white font-bold px-4 py-2 rounded-lg shrink-0 text-xs shadow-sm"
              >
                Refazer Quiz de Crédito com MEI
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TUTORIAL PRODUTOR RURAL / CAF */}
      {activeSubTab === 'rural' && (
        <div className="space-y-8 animate-fadeIn">
          <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200 space-y-6">
            <div className="border-b pb-3">
              <h3 className="text-xl font-extrabold text-[#071d41] flex items-center space-x-2">
                <Users className="w-5 h-5 text-emerald-600" />
                <span>CAF - Cadastro Nacional da Agricultura Familiar e Crédito PROGER Rural</span>
              </h3>
              <p className="text-xs text-gray-600 mt-1">
                O CAF substituiu a antiga DAP e é a sua credencial para acessar juros de 6,5% a.a. no PROGER Rural Custeio.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-gray-700">
              <div className="bg-emerald-50/60 p-4 rounded-xl border border-emerald-200 space-y-3">
                <h4 className="font-extrabold text-emerald-900 text-sm">
                  Documentos Necessários para Emitir o CAF:
                </h4>
                <ul className="space-y-2 list-disc list-inside">
                  <li>RG e CPF de todos os membros da unidade familiar.</li>
                  <li>Comprovante de posse da terra (Matrícula, Escritura, Contrato de Arrendamento ou Comodato).</li>
                  <li>Comprovante de residência no meio rural ou município sede.</li>
                  <li>Bloco de Notas do Produtor Rural ou comprovantes de comercialização da safra.</li>
                </ul>
              </div>

              <div className="bg-blue-50/60 p-4 rounded-xl border border-blue-200 space-y-3">
                <h4 className="font-extrabold text-blue-900 text-sm">
                  Onde Emitir o CAF Gratuito:
                </h4>
                <p className="leading-relaxed">
                  Procure a entidade credenciada pelo Ministério do Desenvolvimento Agrário (MDA) ou Sindicato dos Trabalhadores Rurais da sua região, ou procure a EMATER / Órgão de Extensão Rural do seu Estado.
                </p>
                <div className="pt-2">
                  <a
                    href="https://www.gov.br/mda/pt-br/assuntos/caf"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center space-x-1 font-bold text-[#1351b4] hover:underline"
                  >
                    <span>Saiba mais no portal do MDA</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cursos Recomendados MTE */}
      <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200 space-y-4">
        <h3 className="text-lg font-extrabold text-[#071d41] flex items-center space-x-2">
          <BookOpen className="w-5 h-5 text-[#1351b4]" />
          <span>Cursos Recomendados MTE para Iniciantes</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-4 border rounded-xl bg-gray-50 space-y-2">
            <span className="bg-[#1351b4] text-white font-extrabold text-[10px] px-2 py-0.5 rounded">
              Carga Horária: 15h
            </span>
            <h4 className="font-bold text-gray-900 text-sm">Passo a Passo para Formalização e Gestão de MEI</h4>
            <p className="text-gray-600">Aprenda a administrar o MEI, emitir notas fiscais e pagar a guia DAS em dia.</p>
            <button
              onClick={() => onNavigate('trails', { trailId: 'trilha-03-formalizacao-mei' })}
              className="text-[#1351b4] font-bold hover:underline block pt-1"
            >
              Iniciar Curso Gratuito →
            </button>
          </div>

          <div className="p-4 border rounded-xl bg-gray-50 space-y-2">
            <span className="bg-emerald-700 text-white font-extrabold text-[10px] px-2 py-0.5 rounded">
              Carga Horária: 25h
            </span>
            <h4 className="font-bold text-gray-900 text-sm">Boas Práticas de Crédito e Sustentabilidade Rural</h4>
            <p className="text-gray-600">Orientações para compra coletiva de insumos, manejo de solo e uso do CAF.</p>
            <button
              onClick={() => onNavigate('trails', { trailId: 'trilha-04-credito-rural' })}
              className="text-[#1351b4] font-bold hover:underline block pt-1"
            >
              Iniciar Curso Gratuito →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
