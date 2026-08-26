import React, { useState } from 'react';
import { Send, Sparkles, CheckCircle2, ShieldCheck, ArrowRight, CornerDownLeft, RefreshCw } from 'lucide-react';
import { ASK_IKOLI_KNOWLEDGE } from '../data/surveillanceData';
import type { ChatMessage } from '../types';

interface AskIkoliPanelProps {
  onNavigateToData?: () => void;
  className?: string;
  initialPrompt?: string;
}

export const AskIkoliPanel: React.FC<AskIkoliPanelProps> = ({
  onNavigateToData,
  className = "",
  initialPrompt = ""
}) => {
  const [query, setQuery] = useState(initialPrompt);
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'ikoli',
      text: "Hello, I am **Ikoli AI**. I can answer questions about the national skin NTD surveillance data across our South-East pilot states (Abia, Anambra, Ebonyi, Enugu, Imo). Every answer I provide is anchored directly in verified programme records.",
      timestamp: 'Just now',
      suggestedFollowUps: [
        'How many total cases of Leprosy and Buruli ulcer were recorded?',
        'What is the current Grade 2 disability proportion at diagnosis?',
        'How does Ikoli protect patient privacy?',
      ],
    },
  ]);

  const handleSend = (textToSend?: string) => {
    const text = (textToSend || query).trim();
    if (!text) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setQuery('');
    setIsTyping(true);

    // AI query matcher
    setTimeout(() => {
      const lower = text.toLowerCase();
      const match = ASK_IKOLI_KNOWLEDGE.find((item) =>
        item.keywords.some((kw) => lower.includes(kw))
      );

      let responseMsg: ChatMessage;

      if (match) {
        responseMsg = {
          id: `ikoli-${Date.now()}`,
          sender: 'ikoli',
          text: match.answer,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          citation: match.citation,
          suggestedFollowUps: match.suggestedFollowUps,
        };
      } else {
        responseMsg = {
          id: `ikoli-${Date.now()}`,
          sender: 'ikoli',
          text: `Based on current verified surveillance records for the South-East pilot zone, our active database tracks **2,842 leprosy cases** and **1,838 Buruli ulcer cases** across 312 participating facilities in Abia, Anambra, Ebonyi, Enugu, and Imo. Data quality is monitored via automated anomaly gates and verified through state TB & Leprosy control coordinators.`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          citation: {
            metric: 'National Skin NTD Surveillance Baseline',
            source: 'FMoHSW / RedAid Data Repository (August 2026)',
            figure: '4,680 Confirmed Records',
          },
          suggestedFollowUps: [
            'How many cases were recorded in Enugu State?',
            'What is the laboratory turnaround time for Buruli ulcer?',
            'Why is the platform named after Ikoli Harcourt Whyte?',
          ],
        };
      }

      setMessages((prev) => [...prev, responseMsg]);
      setIsTyping(false);
    }, 600);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSend();
    }
  };

  const resetChat = () => {
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        sender: 'ikoli',
        text: "Chat reset. How can I assist your epidemiological or programme inquiry today?",
        timestamp: 'Just now',
        suggestedFollowUps: [
          'How many total cases of Leprosy and Buruli ulcer were recorded?',
          'What is the current Grade 2 disability proportion at diagnosis?',
          'How does Ikoli protect patient privacy?',
        ],
      },
    ]);
  };

  return (
    <div className={`flex flex-col h-full bg-white rounded-3xl border border-black/10 shadow-sm overflow-hidden ${className}`}>
      {/* Header bar */}
      <div className="bg-[#161616] text-white px-6 py-4 flex items-center justify-between border-b border-black/10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#DE322D] flex items-center justify-center text-white shadow-sm">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-sans font-bold text-base tracking-tight text-white">Ask Ikoli</h3>
              <span className="inline-flex items-center gap-1 text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-white/10 text-white/90 border border-white/15">
                <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Verified Data
              </span>
            </div>
            <p className="text-xs text-white/60 font-mono">Conversational Epidemiological Querying</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={resetChat}
            title="Reset Conversation"
            className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors text-xs flex items-center gap-1 font-mono"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Reset</span>
          </button>
        </div>
      </div>

      {/* Message History */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 max-h-[420px] md:max-h-[460px] bg-[#FBFBFB]">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${
              msg.sender === 'user' ? 'items-end' : 'items-start'
            }`}
          >
            <div
              className={`max-w-[90%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed transition-all ${
                msg.sender === 'user'
                  ? 'bg-[#161616] text-white rounded-br-none shadow-sm'
                  : 'bg-white text-[#222222] rounded-bl-none border border-black/10 shadow-xs'
              }`}
            >
              {/* Parse simple markdown bold */}
              <p
                className="whitespace-pre-line"
                dangerouslySetInnerHTML={{
                  __html: msg.text
                    .replace(/\*\*(.*?)\*\*/g, '<strong class="text-[#DE322D] font-bold">$1</strong>')
                    .replace(/\n/g, '<br/>'),
                }}
              />

              {/* Citation badge if attached */}
              {msg.citation && (
                <div className="mt-3 pt-2.5 border-t border-black/10 flex flex-col gap-1 bg-[#F6F6F6] -mx-2 -mb-2 p-2.5 rounded-xl text-xs font-mono text-[#444444]">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-[#161616]">
                    <span className="flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      {msg.citation.metric}
                    </span>
                    {msg.citation.figure && (
                      <span className="bg-[#DE322D]/10 text-[#DE322D] px-1.5 py-0.5 rounded font-bold">
                        {msg.citation.figure}
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] text-[#666666] truncate">
                    Source: {msg.citation.source}
                  </span>
                </div>
              )}
            </div>

            <span className="text-[10px] font-mono text-[#888888] mt-1 px-1">{msg.timestamp}</span>

            {/* Suggested Follow-ups */}
            {msg.suggestedFollowUps && msg.suggestedFollowUps.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2.5 max-w-[95%]">
                {msg.suggestedFollowUps.map((suggestion, i) => (
                  <button
                    key={i}
                    onClick={() => handleSend(suggestion)}
                    className="text-xs font-sans text-left bg-white hover:bg-[#F0F0F0] text-[#333333] border border-black/10 px-3 py-1.5 rounded-full transition-all flex items-center gap-1.5 shadow-xs"
                  >
                    <span>{suggestion}</span>
                    <ArrowRight className="w-3 h-3 text-[#DE322D]" />
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-2 text-xs text-[#DE322D] font-mono bg-white px-4 py-2.5 rounded-2xl rounded-bl-none border border-black/10 w-max shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#DE322D] animate-ping"></span>
            <span>Ikoli is querying verified national registry...</span>
          </div>
        )}
      </div>

      {/* Input area */}
      <div className="p-3 md:p-4 bg-white border-t border-black/10 flex flex-col gap-2">
        <div className="relative flex items-center">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask a question (e.g. 'How many cases in Enugu?', 'What is G2D rate?')"
            className="w-full bg-[#F6F6F6] border border-black/10 rounded-full pl-4 pr-12 py-3 text-xs sm:text-sm text-[#161616] placeholder-[#888888] focus:outline-none focus:ring-2 focus:ring-[#DE322D]/40 focus:border-[#DE322D] transition-all"
          />
          <button
            onClick={() => handleSend()}
            disabled={!query.trim() || isTyping}
            className="absolute right-1.5 w-9 h-9 rounded-full bg-[#161616] text-white flex items-center justify-center hover:bg-[#DE322D] disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-sm"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center justify-between text-[11px] text-[#888888] px-2 font-mono">
          <span className="flex items-center gap-1">
            <CornerDownLeft className="w-3 h-3" /> Press Enter to send
          </span>
          {onNavigateToData && (
            <button
              onClick={onNavigateToData}
              className="text-[#DE322D] hover:underline font-semibold flex items-center gap-1"
            >
              Open Full Interactive Data Hub <ArrowRight className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
