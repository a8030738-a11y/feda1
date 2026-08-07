import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, Language } from '../types';
import { translations } from '../data/translations';
import { Bot, Send, X, MessageSquare, Sparkles, User, UserCheck } from 'lucide-react';

interface AiChatbotProps {
  lang: Language;
  onOpenRegisterModal: () => void;
}

export const AiChatbot: React.FC<AiChatbotProps> = ({ lang, onOpenRegisterModal }) => {
  const t = translations[lang];

  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'bot',
      text: t.chat_welcome,
      timestamp: 'Maintenant'
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const quickQuestions = [
    t.chat_quick_courses,
    t.chat_quick_hours,
    t.chat_quick_location,
    t.chat_quick_cert
  ];

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: 'user-' + Date.now(),
      sender: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputText('');
    setIsTyping(true);

    // Call server endpoint `/api/chat` or use intelligent fallback response
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, lang })
      });

      if (response.ok) {
        const data = await response.json();
        const botMsg: ChatMessage = {
          id: 'bot-' + Date.now(),
          sender: 'bot',
          text: data.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages((prev) => [...prev, botMsg]);
        setIsTyping(false);
        return;
      }
    } catch {
      // Fallback local rule-based response
    }

    // Local fallback matching
    setTimeout(() => {
      let reply = "";
      const lower = text.toLowerCase();

      if (lower.includes('horaire') || lower.includes('heure') || lower.includes('أوقات') || lower.includes('ساعات') || lower.includes('hours') || lower.includes('time')) {
        reply = lang === 'ar'
          ? "مركز FEDA مفتوح من الإثنين إلى السبت، من الساعة 08:30 صباحاً حتى 22:30 ليلاً. نوفر حصصاً صباحية، مسائية وفي نهاية الأسبوع."
          : "FEDA Centre de Formation est ouvert du Lundi au Samedi de 08h30 à 22h30. Nous proposons des créneaux le matin, l'après-midi, le soir et le week-end.";
      } else if (lower.includes('adresse') || lower.includes('عنوان') || lower.includes('أين') || lower.includes('lieu') || lower.includes('location') || lower.includes('where')) {
        reply = lang === 'ar'
          ? "يقع المركز في وسط مدينة برشيد: الطابق 3، شقة 11، إقامة حاج أحمد، تقاطع زنقة يعقوب المنصور وشارع محمد الخامس."
          : "Nous sommes situés au 3ème Étage, Appartement N°11, Résidence Haj Ahmed, Angle Rue Yacoub El Mansour et Boulevard Mohamed V, Berrechid 26100.";
      } else if (lower.includes('شهادة') || lower.includes('certificat') || lower.includes('attestation')) {
        reply = lang === 'ar'
          ? "نعم، نسلم لكل طالب كمل التكوين شهادة رسمية (Attestation de Formation / Certificat de Fin de Formation) تثبت مستواه ومهاراته."
          : "Oui ! À la fin de chaque formation validée, nous délivrons une Attestation de Formation officielle (Certificat de Fin de Formation) valorisante pour votre CV.";
      } else if (lower.includes('allemand') || lower.includes('ألماني') || lower.includes('german')) {
        reply = lang === 'ar'
          ? "نوفر تكويناً مكثفاً في اللغة الألمانية من المستوى A1 إلى B2 مع التركيز على المحادثة والاستعداد لمشاريع المانيا."
          : "Nous proposons des cours d'allemand intensifs du niveau A1 au B2 avec focus sur l'expression orale et les démarches d'études/travail.";
      } else {
        reply = lang === 'ar'
          ? "شكراً لتواصلك! مركز FEDA يقدم دورات في اللغات (ألمانية، فرنسية، إنجليزية، إسبانية) والمعلوميات (إكسيل والمكتبات). هل ترغب في تسجيل معلوماتك للتواصل بك؟"
          : "Merci de votre message ! FEDA Centre de Formation propose des cours de langues (Allemand, Français, Anglais, Espagnol) et des formations informatiques (Excel, Office). Souhaitez-vous vous inscrire ?";
      }

      const botMsg: ChatMessage = {
        id: 'bot-' + Date.now(),
        sender: 'bot',
        text: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 rtl:left-6 rtl:right-auto">
      {/* Floating Chat Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="relative flex items-center gap-2 px-4 py-3 rounded-full bg-[#D90429] hover:bg-[#b00320] text-white font-extrabold text-sm shadow-xl transition-all transform hover:scale-105 group"
          aria-label="Open AI Assistant"
        >
          <Bot className="w-5 h-5 text-[#F4B400] group-hover:rotate-12 transition-transform" />
          <span className="hidden sm:inline">{t.chat_header_title}</span>
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping absolute top-0 right-0 -mt-1 -mr-1" />
        </button>
      )}

      {/* Chatbot Window */}
      {isOpen && (
        <div className="w-[340px] sm:w-[380px] h-[520px] bg-white dark:bg-[#0F172A] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden transition-all">
          
          {/* Header */}
          <div className="p-4 bg-[#D90429] text-white flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">
                <Bot className="w-5 h-5 text-[#F4B400]" />
              </div>
              <div>
                <h4 className="font-extrabold text-sm leading-none flex items-center gap-1.5">
                  {t.chat_header_title}
                  <Sparkles className="w-3.5 h-3.5 text-[#F4B400]" />
                </h4>
                <span className="text-[10px] text-white/80 font-medium">
                  {t.chat_header_status}
                </span>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg hover:bg-white/20 text-white transition-colors"
              aria-label="Close chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50 dark:bg-[#020617]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'bot' && (
                  <div className="w-7 h-7 rounded-full bg-[#D90429] text-white flex items-center justify-center text-xs shrink-0 mt-0.5">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-[80%] p-3 rounded-2xl text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#D90429] text-white rounded-tr-none'
                      : 'bg-white dark:bg-[#0F172A] text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 rounded-tl-none shadow-xs'
                  }`}
                >
                  <p>{msg.text}</p>
                  <span className="block text-[9px] opacity-60 text-right mt-1">
                    {msg.timestamp}
                  </span>
                </div>

                {msg.sender === 'user' && (
                  <div className="w-7 h-7 rounded-full bg-slate-300 dark:bg-slate-700 text-slate-800 dark:text-white flex items-center justify-center text-xs shrink-0 mt-0.5">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 text-xs text-slate-400 italic pl-2">
                <Bot className="w-4 h-4 text-[#D90429] animate-spin" />
                <span>FEDA AI écrit une réponse...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick reply pills */}
          <div className="p-2 bg-white dark:bg-[#0F172A] border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-1.5 overflow-x-auto shrink-0">
            {quickQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(q)}
                className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-[#D90429] hover:text-white text-slate-700 dark:text-slate-300 text-[10px] font-semibold transition-colors"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Bottom Input Area */}
          <div className="p-3 bg-white dark:bg-[#0F172A] border-t border-slate-200 dark:border-slate-800 flex items-center gap-2 shrink-0">
            <input
              type="text"
              aria-label="Poser une question à l'assistant FEDA"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder={t.chat_input_placeholder}
              className="flex-1 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border-none text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-[#D90429] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => handleSendMessage()}
              className="p-2.5 rounded-xl bg-[#D90429] text-white hover:bg-[#b00320] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D90429] transition-colors"
              aria-label="Envoyer le message"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>

          {/* Direct CTA Bar */}
          <button
            onClick={() => {
              setIsOpen(false);
              onOpenRegisterModal();
            }}
            className="w-full py-2 bg-[#F4B400] text-slate-950 font-extrabold text-[11px] flex items-center justify-center gap-1.5 hover:bg-amber-400 transition-colors"
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span>S'inscrire directement au centre</span>
          </button>

        </div>
      )}
    </div>
  );
};
