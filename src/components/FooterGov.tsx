import React from 'react';
import { Building2, Shield, HeartHandshake, Phone, ExternalLink } from 'lucide-react';

export const FooterGov: React.FC = () => {
  return (
    <footer className="w-full bg-[#071d41] text-white pt-10 pb-6 text-sm border-t-4 border-yellow-400">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        {/* Coluna 1: Identificação MTE e FAT */}
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-[#1351b4] rounded font-black text-white flex items-center justify-center text-base border-b-2 border-yellow-400">
              P+
            </div>
            <div>
              <span className="font-extrabold text-base tracking-wide block">PROGER Empreenda+</span>
              <span className="text-[11px] text-gray-300 block">Ministério do Trabalho e Emprego</span>
            </div>
          </div>
          <p className="text-xs text-gray-300 leading-relaxed">
            Plataforma oficial do MTE para concessão de crédito orientado com recursos do{' '}
            <strong className="text-yellow-300">Fundo de Amparo ao Trabalhador (FAT)</strong> para micro e pequenas empresas, cooperativas e produtores rurais.
          </p>
          <div className="pt-2 flex items-center space-x-2 text-xs text-yellow-300 font-semibold">
            <Shield className="w-4 h-4 text-yellow-400" />
            <span>Garantia de Transparência e Segurança Gov.br</span>
          </div>
        </div>

        {/* Coluna 2: Serviços PROGER */}
        <div className="space-y-2 text-xs">
          <h4 className="font-bold text-yellow-300 text-sm uppercase tracking-wider mb-3">
            Serviços PROGER
          </h4>
          <ul className="space-y-1.5 text-gray-300">
            <li><a href="#quiz" className="hover:text-yellow-300 hover:underline">Quiz de Sugestão de Linhas de Crédito</a></li>
            <li><a href="#trilhas" className="hover:text-yellow-300 hover:underline">Trilhas de Capacitação & Certificados</a></li>
            <li><a href="#formalizacao" className="hover:text-yellow-300 hover:underline">Abertura de MEI e Guia para Autônomos</a></li>
            <li><a href="#solicitacao" className="hover:text-yellow-300 hover:underline">Acompanhamento de Protocolos de Crédito</a></li>
            <li><a href="#sugestao" className="hover:text-yellow-300 hover:underline">Sugerir Novas Linhas ao Governo MTE</a></li>
          </ul>
        </div>

        {/* Coluna 3: Legislação & Transparência */}
        <div className="space-y-2 text-xs">
          <h4 className="font-bold text-yellow-300 text-sm uppercase tracking-wider mb-3">
            Legislação e Acessibilidade
          </h4>
          <ul className="space-y-1.5 text-gray-300">
            <li><a href="https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/fat" target="_blank" rel="noreferrer" className="hover:text-yellow-300 hover:underline flex items-center space-x-1"><span>Resoluções do Codefat (FAT)</span> <ExternalLink className="w-3 h-3" /></a></li>
            <li><a href="https://www.gov.br/ds/home" target="_blank" rel="noreferrer" className="hover:text-yellow-300 hover:underline flex items-center space-x-1"><span>Design System GOV.BR</span> <ExternalLink className="w-3 h-3" /></a></li>
            <li><a href="#lgpd" className="hover:text-yellow-300 hover:underline">Lei Geral de Proteção de Dados (LGPD)</a></li>
            <li><a href="#acessibilidade" className="hover:text-yellow-300 hover:underline">Declaração de Acessibilidade Web</a></li>
            <li><a href="#termo-de-uso" className="hover:text-yellow-300 hover:underline">Termos de Uso e Política de Privacidade</a></li>
          </ul>
        </div>

        {/* Coluna 4: Canais de Atendimento */}
        <div className="space-y-3 text-xs text-gray-300">
          <h4 className="font-bold text-yellow-300 text-sm uppercase tracking-wider mb-3">
            Atendimento MTE
          </h4>
          <div className="flex items-start space-x-2">
            <Phone className="w-4 h-4 text-yellow-300 shrink-0 mt-0.5" />
            <div>
              <strong className="text-white block">Central Alô Trabalho: 158</strong>
              <span className="text-[11px] text-gray-400">Ligação gratuita em todo o país</span>
            </div>
          </div>
          <div className="flex items-start space-x-2">
            <Building2 className="w-4 h-4 text-yellow-300 shrink-0 mt-0.5" />
            <div>
              <strong className="text-white block">Esplanada dos Ministérios, Bloco F</strong>
              <span className="text-[11px] text-gray-400">Brasília - DF • CEP 70059-900</span>
            </div>
          </div>
          <div className="pt-2">
            <a
              href="https://falabr.cgu.gov.br"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center space-x-1.5 bg-blue-900 hover:bg-blue-800 text-yellow-300 px-3 py-1.5 rounded font-semibold border border-blue-700"
            >
              <HeartHandshake className="w-3.5 h-3.5" />
              <span>Ouvidoria Fala.BR</span>
            </a>
          </div>
        </div>
      </div>

      {/* Linha Inferior com Copyright do Governo Federal */}
      <div className="border-t border-blue-900 pt-4 max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 gap-2">
        <div className="flex items-center space-x-2">
          <span className="font-extrabold text-white uppercase tracking-wider">Governo Federal</span>
          <span>• Ministério do Trabalho e Emprego</span>
        </div>
        <p className="text-center sm:text-right">
          © 2026 PROGER Empreenda+. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
};
