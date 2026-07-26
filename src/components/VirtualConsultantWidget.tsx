import React, { useState, useEffect, useRef } from 'react';
import { UserRole, ChatMessage } from '../types';
import {
  Bot,
  Sparkles,
  Send,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  X,
  Maximize2,
  Minimize2,
  Trash2,
  FileText,
  Copy,
  Check,
  Printer,
  ChevronRight,
  ShieldCheck,
  HelpCircle,
  Lightbulb,
  ArrowUpRight,
  Download,
  RotateCcw,
  Building2,
  GraduationCap,
  Calculator,
  Award
} from 'lucide-react';

interface VirtualConsultantWidgetProps {
  userRole: UserRole;
  userName?: string;
  onNavigate?: (tab: string) => void;
}

export const VirtualConsultantWidget: React.FC<VirtualConsultantWidgetProps> = ({
  userRole,
  userName = 'Empreendedor',
  onNavigate
}) => {
  // Widget Open/Expanded State
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isMaximized, setIsMaximized] = useState<boolean>(false);

  // Chat State
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      role: 'assistant',
      content: `Olá, **${userName}**! Sou o **Consultor Virtual PROGER Empreenda+**, a inteligência artificial do Ministério do Trabalho e Emprego (MTE).

Estou aqui para orientar você sobre:
- 💳 **Linhas de Crédito do FAT** (Urbano, Rural, Turismo, Jovem, Exportador)
- 🎓 **Trilhas de Capacitação Gratuita** que garantem bônus na taxa de juros
- 📋 **Geração de Documentos para Bancos** (Plano de Negócios, Propostas e DRE)
- 📝 **Formalização MEI & Registro CAF**

Você pode **digitar** ou **falar comigo por voz**! Como posso ajudar seu negócio hoje?`,
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [inputQuery, setInputQuery] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Audio / Speech Recognition State
  const [isListening, setIsListening] = useState<boolean>(false);
  const [speechSupported, setSpeechSupported] = useState<boolean>(false);
  const recognitionRef = useRef<any>(null);

  // Audio Recording (fallback blob)
  const [isRecordingAudio, setIsRecordingAudio] = useState<boolean>(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  // Speech Synthesis State
  const [autoSpeechEnabled, setAutoSpeechEnabled] = useState<boolean>(false);
  const [currentlySpeakingId, setCurrentlySpeakingId] = useState<string | null>(null);

  // Document Modal State
  const [activeDocument, setActiveDocument] = useState<{ title: string; content: string } | null>(null);
  const [copiedDoc, setCopiedDoc] = useState<boolean>(false);

  // Auto Scroll Ref
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isLoading]);

  // Listen for custom event to open consultant from any header/button
  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('open-virtual-consultant', handleOpen);
    return () => window.removeEventListener('open-virtual-consultant', handleOpen);
  }, []);

  // Initialize Speech Recognition (Web Speech API)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        setSpeechSupported(true);
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = true;
        recognition.lang = 'pt-BR';

        recognition.onresult = (event: any) => {
          let currentTranscript = '';
          for (let i = event.resultIndex; i < event.results.length; i++) {
            currentTranscript += event.results[i][0].transcript;
          }
          setInputQuery(currentTranscript);
        };

        recognition.onerror = (event: any) => {
          console.warn('Erro no reconhecimento de voz:', event.error);
          setIsListening(false);
        };

        recognition.onend = () => {
          setIsListening(false);
        };

        recognitionRef.current = recognition;
      }
    }
  }, []);

  // Speech Recognition Control
  const toggleListening = () => {
    if (!speechSupported) {
      alert('Seu navegador não possui suporte direto a reconhecimento de voz Web Speech API. Por favor, utilize a digitação.');
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      try {
        setInputQuery('');
        recognitionRef.current?.start();
        setIsListening(true);
      } catch (err) {
        console.error('Erro ao iniciar voz:', err);
        setIsListening(false);
      }
    }
  };

  // Text To Speech Utterance
  const speakMessage = (msgId: string, text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      alert('Síntese de voz não suportada no seu navegador.');
      return;
    }

    // Clean markdown symbols for cleaner speech
    const cleanText = text
      .replace(/[*#_`~-]/g, '')
      .replace(/--- INÍCIO DO DOCUMENTO ---[\s\S]*?--- FIM DO DOCUMENTO ---/g, 'Documento gerado com sucesso.')
      .trim();

    if (currentlySpeakingId === msgId) {
      window.speechSynthesis.cancel();
      setCurrentlySpeakingId(null);
      return;
    }

    window.speechSynthesis.cancel(); // cancel previous
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'pt-BR';
    utterance.rate = 1.0;

    utterance.onend = () => {
      setCurrentlySpeakingId(null);
    };

    utterance.onerror = () => {
      setCurrentlySpeakingId(null);
    };

    setCurrentlySpeakingId(msgId);
    window.speechSynthesis.speak(utterance);
  };

  // Send Message Handler
  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputQuery).trim();
    if (!query && !audioChunksRef.current.length) return;

    // Stop speech synthesis if playing
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setCurrentlySpeakingId(null);
    }

    // Add user message to UI
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: query || 'Mensagem enviada por áudio',
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      isAudioInput: isListening || !!audioChunksRef.current.length
    };

    const newHistory = [...messages, userMsg];
    setMessages(newHistory);
    setInputQuery('');
    setIsLoading(true);

    try {
      // Call Express Gemini API endpoint
      const response = await fetch('/api/consultant/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          messages: newHistory.map((m) => ({
            role: m.role,
            content: m.content
          })),
          userContext: {
            userName,
            userRole
          }
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Falha de comunicação com o servidor.');
      }

      const replyText = data.reply || 'Desculpe, não consegui obter uma resposta adequada.';

      // Check for document markers in response
      let docObj: { title: string; content: string; type: string } | undefined = undefined;

      if (replyText.includes('--- INÍCIO DO DOCUMENTO ---')) {
        const parts = replyText.split('--- INÍCIO DO DOCUMENTO ---');
        const docText = parts[1]?.split('--- FIM DO DOCUMENTO ---')[0]?.trim() || '';
        if (docText) {
          const firstLine = docText.split('\n')[0].replace(/^[#*\s]+/, '') || 'Documento Oficial PROGER';
          docObj = {
            title: firstLine,
            content: docText,
            type: 'Documento Bancário'
          };
        }
      } else if (replyText.toLowerCase().includes('# plano de negócios') || replyText.toLowerCase().includes('# proposta de crédito')) {
        const firstLine = replyText.split('\n')[0].replace(/^[#*\s]+/, '') || 'Plano de Negócios / Proposta';
        docObj = {
          title: firstLine,
          content: replyText,
          type: 'Minuta de Análise'
        };
      }

      const assistantMsg: ChatMessage = {
        id: `ast-${Date.now()}`,
        role: 'assistant',
        content: replyText,
        timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        generatedDocument: docObj
      };

      setMessages((prev) => [...prev, assistantMsg]);

      // Auto-speak if option enabled
      if (autoSpeechEnabled) {
        speakMessage(assistantMsg.id, replyText);
      }
    } catch (err: any) {
      console.error('Erro na resposta do consultor:', err);
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        role: 'assistant',
        content: `⚠️ Não foi possível conectar ao modelo de inteligência artificial no momento (${err.message || 'Erro de servidor'}). Por favor, tente novamente.`,
        timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    if (confirm('Deseja limpar todo o histórico desta conversa com o Consultor Virtual?')) {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setMessages([
        {
          id: 'welcome-reset',
          role: 'assistant',
          content: `Conversa reiniciada. Como posso orientar seu negócio no **PROGER Empreenda+**?`,
          timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }
  };

  const handleCopyDoc = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedDoc(true);
    setTimeout(() => setCopiedDoc(false), 2000);
  };

  const handlePrintDoc = () => {
    window.print();
  };

  // Quick Prompts list
  const quickPrompts = [
    {
      label: 'Qual a melhor linha de crédito?',
      icon: Building2,
      query: 'Tenho um pequeno negócio e quero saber qual é a linha de crédito do PROGER mais recomendada para meu perfil e como solicitar.'
    },
    {
      label: 'Elaborar Plano de Negócios',
      icon: FileText,
      query: 'Por favor, elabore um modelo completo de Plano de Negócios Simplificado PROGER para eu apresentar ao banco operador.'
    },
    {
      label: 'Bônus na Taxa do FAT',
      icon: Award,
      query: 'Como funcionam os cursos e trilhas de capacitação do MTE para conseguir desconto e bônus na taxa de juros do PROGER?'
    },
    {
      label: 'Gerar Proposta para o Banco',
      icon: Calculator,
      query: 'Gostaria de gerar uma Proposta de Análise de Crédito PROGER detalhada com estimativa de capital de giro e investimento.'
    },
    {
      label: 'Dúvidas sobre MEI & CAF',
      icon: GraduationCap,
      query: 'Quais são as vantagens de me formalizar como MEI ou registrar meu CAF no MTE para conseguir financiamento?'
    }
  ];

  return (
    <>
      {/* 1. BOTÃO FLUTUANTE DE ABERTURA (SEMPRE VISÍVEL EM DESKTOP E MOBILE) */}
      {!isOpen && (
        <div className="fixed bottom-3 right-3 sm:bottom-6 sm:right-6 z-[9999] animate-bounceHover">
          <button
            onClick={() => setIsOpen(true)}
            className="group bg-gradient-to-r from-[#071d41] via-[#1351b4] to-[#071d41] text-white px-3.5 py-2.5 sm:px-5 sm:py-3.5 rounded-full shadow-2xl hover:shadow-blue-900/50 flex items-center space-x-2.5 sm:space-x-3 border-2 border-yellow-400 transition transform hover:scale-105 active:scale-95"
            title="Abrir Consultor Virtual PROGER Empreenda+"
          >
            <div className="relative shrink-0">
              <div className="w-8 h-8 sm:w-9 sm:h-9 bg-yellow-400 text-blue-950 rounded-full flex items-center justify-center font-black shadow-inner">
                <Bot className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 border-2 border-blue-950 rounded-full animate-ping" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 border-2 border-blue-950 rounded-full" />
            </div>

            <div className="text-left">
              <div className="flex items-center space-x-1">
                <span className="font-black text-[11px] sm:text-xs uppercase tracking-wider text-yellow-300">Consultor Virtual</span>
                <Sparkles className="w-3 h-3 text-yellow-300 hidden sm:inline" />
              </div>
              <span className="text-[9px] sm:text-[11px] font-bold text-blue-100 block -mt-0.5">Orientação PROGER 24h</span>
            </div>
          </button>
        </div>
      )}

      {/* 2. JANELA DE CHAT DO CONSULTOR VIRTUAL */}
      {isOpen && (
        <div
          className={`fixed z-[9999] bg-white shadow-2xl border border-gray-300 flex flex-col overflow-hidden transition-all duration-300 ${
            isMaximized
              ? 'inset-2 sm:inset-6 md:inset-10 w-auto h-auto rounded-2xl'
              : 'inset-x-0 bottom-0 top-12 sm:top-auto sm:inset-auto sm:bottom-4 sm:right-4 w-full sm:w-[440px] h-auto sm:h-[640px] max-h-[92vh] sm:max-h-[88vh] rounded-t-2xl sm:rounded-2xl border-t sm:border'
          }`}
        >
          {/* Cabeçalho do Chat */}
          <div className="bg-gradient-to-r from-[#071d41] via-[#1351b4] to-[#071d41] text-white p-4 flex items-center justify-between border-b-4 border-yellow-400 shrink-0">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-yellow-400 text-blue-950 rounded-xl flex items-center justify-center font-black shadow-md shrink-0">
                <Bot className="w-6 h-6" />
              </div>

              <div>
                <div className="flex items-center space-x-1.5">
                  <h3 className="font-extrabold text-sm sm:text-base leading-tight">
                    Consultor Virtual PROGER
                  </h3>
                </div>
                <p className="text-[11px] text-blue-100 flex items-center space-x-1">
                  <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                  <span>On-line • Atendimento por Voz e Texto</span>
                </p>
              </div>
            </div>

            {/* Ações do Cabeçalho */}
            <div className="flex items-center space-x-1 text-gray-200">
              {/* Botão para Ativar/Desativar Fala Automática */}
              <button
                onClick={() => setAutoSpeechEnabled(!autoSpeechEnabled)}
                className={`p-1.5 rounded-lg transition ${
                  autoSpeechEnabled
                    ? 'bg-yellow-400 text-blue-950 font-bold'
                    : 'hover:bg-blue-800/80 text-blue-100'
                }`}
                title={autoSpeechEnabled ? 'Leitura automática de resposta ATIVADA' : 'Ativar leitura de voz automática'}
              >
                {autoSpeechEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>

              {/* Limpar Conversa */}
              <button
                onClick={handleClearChat}
                className="p-1.5 hover:bg-blue-800/80 rounded-lg text-blue-100 transition"
                title="Limpar Histórico de Mensagens"
              >
                <Trash2 className="w-4 h-4" />
              </button>

              {/* Maximizar / Minimizar */}
              <button
                onClick={() => setIsMaximized(!isMaximized)}
                className="p-1.5 hover:bg-blue-800/80 rounded-lg text-blue-100 transition hidden sm:block"
                title={isMaximized ? 'Restaurar tamanho' : 'Maximizar janela'}
              >
                {isMaximized ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>

              {/* Fechar */}
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 hover:bg-red-600 rounded-lg text-white transition"
                title="Fechar Consultor Virtual"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Banner de Atalhos Rápidos no Topo do Chat */}
          <div className="bg-blue-50 border-b border-blue-100 p-2 text-[11px] flex items-center justify-between px-3 shrink-0">
            <span className="text-blue-900 font-bold flex items-center space-x-1">
              <Lightbulb className="w-3.5 h-3.5 text-yellow-600 shrink-0" />
              <span>Dúvidas ou Documentos para o Banco?</span>
            </span>
            <span className="text-[10px] bg-blue-200 text-blue-900 font-extrabold px-2 py-0.5 rounded-full">
              Padrão FAT / MTE
            </span>
          </div>

          {/* Feed de Mensagens */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50/50 text-xs sm:text-sm">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div className="flex items-center space-x-1.5 mb-1 px-1 text-[10px] text-gray-400 font-semibold">
                  <span>{msg.role === 'user' ? 'Você' : 'Consultor PROGER AI'}</span>
                  {msg.isAudioInput && <Mic className="w-3 h-3 text-blue-600" />}
                  <span>• {msg.timestamp}</span>
                </div>

                <div
                  className={`max-w-[88%] rounded-2xl p-3.5 shadow-xs space-y-2 leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-[#1351b4] text-white rounded-tr-none'
                      : 'bg-white border border-gray-200 text-gray-800 rounded-tl-none shadow-sm'
                  }`}
                >
                  {/* Conteúdo formatado da mensagem */}
                  <div className="whitespace-pre-wrap font-sans text-xs sm:text-sm leading-relaxed">
                    {msg.content}
                  </div>

                  {/* Card de Documento Gerado (se houver) */}
                  {msg.generatedDocument && (
                    <div className="mt-3 bg-blue-50 border-2 border-blue-200 rounded-xl p-3 text-xs text-blue-950 space-y-2">
                      <div className="flex items-center justify-between border-b border-blue-200 pb-2">
                        <div className="flex items-center space-x-1.5 font-extrabold">
                          <FileText className="w-4 h-4 text-[#1351b4]" />
                          <span>{msg.generatedDocument.title}</span>
                        </div>
                        <span className="bg-yellow-400 text-blue-950 font-black text-[9px] px-2 py-0.5 rounded-full">
                          Pronto para Impressão
                        </span>
                      </div>

                      <p className="text-[11px] text-gray-600">
                        Documento bancário gerado pela inteligência artificial de acordo com os critérios do PROGER/MTE.
                      </p>

                      <button
                        onClick={() => setActiveDocument({ title: msg.generatedDocument!.title, content: msg.generatedDocument!.content })}
                        className="w-full bg-[#1351b4] hover:bg-[#0c326f] text-white font-bold py-2 rounded-lg transition flex items-center justify-center space-x-1.5 shadow-xs"
                      >
                        <FileText className="w-3.5 h-3.5 text-yellow-300" />
                        <span>Visualizar & Exportar Documento Completo</span>
                      </button>
                    </div>
                  )}

                  {/* Controles do Balão (Ouvir) */}
                  {msg.role === 'assistant' && (
                    <div className="pt-1 flex items-center justify-between text-[10px] text-gray-400 border-t border-gray-100">
                      <button
                        onClick={() => speakMessage(msg.id, msg.content)}
                        className={`flex items-center space-x-1 px-2 py-1 rounded transition ${
                          currentlySpeakingId === msg.id
                            ? 'bg-yellow-100 text-yellow-900 font-bold animate-pulse'
                            : 'hover:bg-gray-100 text-blue-700 font-semibold'
                        }`}
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>{currentlySpeakingId === msg.id ? 'Parar Leitura' : 'Ouvir Resposta'}</span>
                      </button>

                      <span className="text-gray-300">GOV.BR AI</span>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Animação de Carregamento */}
            {isLoading && (
              <div className="flex items-center space-x-2 bg-white border p-3 rounded-2xl max-w-[75%] shadow-xs">
                <Bot className="w-5 h-5 text-[#1351b4] animate-spin" />
                <div className="space-y-1">
                  <span className="text-xs font-bold text-gray-700 block">Consultor PROGER analisando...</span>
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Sugestões de Perguntas Rápidas (Pills) */}
          <div className="px-3 py-2 bg-gray-100 border-t border-gray-200 flex space-x-2 overflow-x-auto shrink-0 scrollbar-none text-[11px]">
            {quickPrompts.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(item.query)}
                  className="bg-white hover:bg-blue-50 hover:border-[#1351b4] border border-gray-300 text-gray-800 font-semibold px-3 py-1.5 rounded-full whitespace-nowrap shrink-0 flex items-center space-x-1.5 transition shadow-2xs"
                >
                  <IconComp className="w-3 h-3 text-[#1351b4]" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Status de Escuta por Voz (Se ativo) */}
          {isListening && (
            <div className="bg-red-50 border-t border-red-200 px-4 py-2 text-xs text-red-900 font-bold flex items-center justify-between shrink-0 animate-pulse">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-600 rounded-full animate-ping" />
                <span>Ouvindo sua voz... Fale agora em português.</span>
              </div>
              <button
                onClick={toggleListening}
                className="text-red-700 hover:underline text-[11px]"
              >
                Cancelar
              </button>
            </div>
          )}

          {/* Área de Entrada de Texto e Voz */}
          <div className="p-3 bg-white border-t border-gray-200 shrink-0">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center space-x-2"
            >
              {/* Botão de Microfone / Voz */}
              <button
                type="button"
                onClick={toggleListening}
                className={`p-2.5 rounded-xl transition shrink-0 ${
                  isListening
                    ? 'bg-red-600 text-white animate-bounce'
                    : 'bg-gray-100 hover:bg-blue-100 text-blue-900 border border-gray-300'
                }`}
                title={isListening ? 'Parar escuta' : 'Falar com o consultor por voz'}
              >
                {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
              </button>

              {/* Campo de Entrada */}
              <input
                type="text"
                placeholder={isListening ? 'Fale seu objetivo ou dúvida...' : 'Digite sua dúvida sobre o PROGER ou peça um documento...'}
                value={inputQuery}
                onChange={(e) => setInputQuery(e.target.value)}
                disabled={isLoading}
                className="flex-1 bg-gray-50 border border-gray-300 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#1351b4] focus:bg-white"
              />

              {/* Botão Enviar */}
              <button
                type="submit"
                disabled={isLoading || (!inputQuery.trim() && !isListening)}
                className="bg-[#1351b4] hover:bg-[#0c326f] disabled:opacity-50 text-white p-2.5 rounded-xl transition shrink-0 shadow-md flex items-center justify-center"
                title="Enviar Mensagem"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>

            <div className="mt-1.5 flex items-center justify-between text-[10px] text-gray-400 px-1">
              <span>Orientação com Inteligência Artificial • MTE GOV.BR</span>
              <span className="text-emerald-700 font-semibold">Geração de Documentos Oficial</span>
            </div>
          </div>
        </div>
      )}

      {/* 3. MODAL DE VISUALIZAÇÃO E EXPORTAÇÃO DE DOCUMENTO GERADO */}
      {activeDocument && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full my-8 border border-gray-200 overflow-hidden animate-scaleIn flex flex-col max-h-[90vh]">
            {/* Cabeçalho do Documento */}
            <div className="bg-gradient-to-r from-[#071d41] to-[#1351b4] text-white p-5 flex items-center justify-between border-b-4 border-yellow-400 shrink-0">
              <div className="flex items-center space-x-3">
                <FileText className="w-6 h-6 text-yellow-400 shrink-0" />
                <div>
                  <h2 className="font-black text-base sm:text-lg">{activeDocument.title}</h2>
                  <p className="text-xs text-blue-100">Documento Gerado pelo Consultor Virtual PROGER Empreenda+</p>
                </div>
              </div>

              <button
                onClick={() => setActiveDocument(null)}
                className="text-gray-300 hover:text-white bg-black/20 p-1.5 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Conteúdo Impresso do Documento */}
            <div className="p-6 overflow-y-auto flex-1 text-xs sm:text-sm text-gray-800 space-y-4 font-mono leading-relaxed bg-white">
              {/* Moldura do Documento com marca D'água MTE */}
              <div className="border-2 border-gray-300 p-6 rounded-xl bg-slate-50/30 space-y-4 shadow-inner relative">
                <div className="flex items-center justify-between border-b-2 border-gray-300 pb-3 text-xs">
                  <div>
                    <strong className="block text-blue-950 font-black uppercase text-sm">MINISTÉRIO DO TRABALHO E EMPREGO</strong>
                    <span className="text-gray-600 font-sans">PROGRAMA DE GERAÇÃO DE EMPREGO E RENDA (PROGER)</span>
                  </div>
                  <div className="text-right font-sans">
                    <span className="bg-yellow-400 text-blue-950 font-black px-2.5 py-0.5 rounded text-[10px]">
                      PADRÃO FAT
                    </span>
                    <span className="block text-[10px] text-gray-500 mt-0.5">Emissão: {new Date().toLocaleDateString('pt-BR')}</span>
                  </div>
                </div>

                <div className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-gray-800 leading-relaxed space-y-2">
                  {activeDocument.content}
                </div>

                <div className="pt-6 border-t border-gray-300 flex flex-col sm:flex-row items-center justify-between text-[10px] text-gray-500 font-sans">
                  <span>Documento gerado eletronicamente para instrução de análise de crédito.</span>
                  <span>Autenticação MTE: PRG-{Math.floor(100000 + Math.random() * 900000)}</span>
                </div>
              </div>
            </div>

            {/* Ações do Rodapé do Documento */}
            <div className="p-4 bg-gray-100 border-t flex flex-wrap items-center justify-between gap-3 shrink-0">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleCopyDoc(activeDocument.content)}
                  className="bg-white hover:bg-gray-50 text-gray-800 font-bold text-xs px-4 py-2.5 rounded-lg border border-gray-300 transition flex items-center space-x-1.5 shadow-xs"
                >
                  {copiedDoc ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-gray-600" />}
                  <span>{copiedDoc ? 'Copiado!' : 'Copiar Texto'}</span>
                </button>

                <button
                  onClick={handlePrintDoc}
                  className="bg-white hover:bg-gray-50 text-gray-800 font-bold text-xs px-4 py-2.5 rounded-lg border border-gray-300 transition flex items-center space-x-1.5 shadow-xs"
                >
                  <Printer className="w-4 h-4 text-gray-600" />
                  <span>Imprimir / Salvar PDF</span>
                </button>
              </div>

              <div className="flex items-center space-x-2">
                {onNavigate && (
                  <button
                    onClick={() => {
                      setActiveDocument(null);
                      setIsOpen(false);
                      onNavigate('credit');
                    }}
                    className="bg-yellow-400 hover:bg-yellow-300 text-blue-950 font-black text-xs px-5 py-2.5 rounded-lg transition flex items-center space-x-1.5 shadow-md"
                  >
                    <span>Ir para Solicitação de Crédito</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}

                <button
                  onClick={() => setActiveDocument(null)}
                  className="bg-[#071d41] text-white font-bold text-xs px-4 py-2.5 rounded-lg hover:bg-blue-900 transition"
                >
                  Fechar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
