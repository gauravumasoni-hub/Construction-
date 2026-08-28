import React, { useState, useRef, useEffect } from "react";
import { Language, AiConsultationMessage } from "../types";
import { 
  Bot, 
  Send, 
  Sparkles, 
  User, 
  RefreshCw, 
  HelpCircle, 
  ShieldCheck, 
  Zap,
  BookOpen,
  CheckCircle2
} from "lucide-react";

interface AiConsultantProps {
  language: Language;
  presetQuestion?: string;
}

export const AiConsultant: React.FC<AiConsultantProps> = ({ language, presetQuestion }) => {
  const isHi = language === "hi";
  const [messages, setMessages] = useState<AiConsultationMessage[]>([
    {
      id: "initial-msg",
      role: "assistant",
      content: isHi
        ? "नमस्ते! मैं आपका 'AI निर्माण गुरु' (AI Civil Engineering Advisor) हूँ। आप मुझसे मकान निर्माण, नींव, छत ढलाई, कंक्रीट ग्रेड (M20/M25), सरिया (Fe 500D), तराई के दिन, दरारें, वाटरप्रूफिंग, IS कोड या 3D प्रिंटिंग जैसी नई तकनीकों के बारे में कोई भी तकनीकी सवाल पूछ सकते हैं। बताइए, मैं आपकी क्या सहायता करूँ?"
        : "Hello! I am your 'AI Nirman Guru' (Senior Civil Engineering AI Advisor). You can ask me any technical or practical questions regarding house construction, foundation design, RCC slab casting, concrete mixes (M20/M25), TMT rebar, curing durations, cracks diagnosis, waterproofing, IS codes, or modern 2026 technologies like 3D concrete printing. How can I assist your project today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [inputQuery, setInputQuery] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  useEffect(() => {
    if (presetQuestion) {
      setInputQuery(presetQuestion);
    }
  }, [presetQuestion]);

  const quickQuestions = isHi ? [
    "छत में बारीक हेयरलाइन दरारें क्यों आती हैं और कैसे रोकें?",
    "घर की छत ढलाई के लिए M20 बेहतर है या M25?",
    "सरिया Fe 500D और Fe 550D में क्या अंतर है?",
    "1000 वर्ग फीट मकान में कितना सीमेंट और सरिया लगेगा?",
    "कंक्रीट छत ढलाई के बाद कितने दिन पानी की तराई जरूरी है?",
    "AAC ब्लॉक और लाल ईंट में कौन सा मजबूत और सस्ता है?",
    "3D कंक्रीट प्रिंटिंग से मकान बनाने में क्या खर्च आता है?"
  ] : [
    "Why do hairline shrinkage cracks appear on concrete slabs?",
    "Is M20 or M25 mix better for residential roof slab casting?",
    "What is the key difference between Fe 500D and Fe 550D rebar?",
    "How much cement bags and steel rebar needed for 1,000 sq.ft house?",
    "What is the mandatory curing period for concrete per IS 456?",
    "AAC blocks vs Red clay bricks: Cost, thermal and strength comparison?",
    "What is the cost and feasibility of 3D concrete printing in India?"
  ];

  const handleSendMessage = async (queryToSend?: string) => {
    const text = queryToSend || inputQuery.trim();
    if (!text || isLoading) return;

    const userMessage: AiConsultationMessage = {
      id: Date.now().toString(),
      role: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputQuery("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/construction-ai/consult", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: text,
          language,
          conversationHistory: messages.slice(-6).map((m) => ({
            role: m.role,
            content: m.content
          }))
        })
      });

      const data = await response.json();
      if (data.success && data.reply) {
        const assistantMessage: AiConsultationMessage = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: data.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } else {
        throw new Error(data.message || "Failed to fetch AI reply");
      }
    } catch (err: any) {
      const errorMessage: AiConsultationMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: isHi
          ? "क्षमा करें, AI सेवा से संपर्क नहीं हो पाया। कृपया अपना प्रश्न दोबारा पूछें या इंटरनेट कनेक्शन जांचें।"
          : "Sorry, could not connect to AI advisor. Please retry your question or check network connection.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearHistory = () => {
    setMessages([
      {
        id: Date.now().toString(),
        role: "assistant",
        content: isHi
          ? "बातचीत रीसेट कर दी गई है। आप कोई नया निर्माण सवाल पूछ सकते हैं!"
          : "Chat history cleared. Feel free to ask any fresh civil engineering or construction query!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  return (
    <div className="space-y-6" id="ai-consultant-container">
      
      {/* Top Banner */}
      <div className="bg-[#18181B] text-white rounded-sm p-6 border-2 border-zinc-800 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-sm bg-zinc-800 text-[#E67E22] text-xs font-mono font-bold uppercase tracking-wider border border-zinc-700 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isHi ? "Gemini AI पावर्ड सिविल इंजीनियरिंग विशेषज्ञ" : "Gemini AI Senior Civil Structural Advisor"}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white">
            {isHi ? "AI निर्माण गुरु - 24/7 लाइव तकनीकी सलाहकार" : "AI Nirman Guru - 24/7 Civil Engineering Advisory"}
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            {isHi 
              ? "IS 456, IS 1786, IS 10262 मानकों और आधुनिक तकनीकों पर आधारित सटीक व व्यावहारिक सलाह।" 
              : "Grounded in BIS civil engineering codes, structural design thumb-rules, and modern 2026 site practices."}
          </p>
        </div>

        <button
          onClick={handleClearHistory}
          className="flex items-center gap-2 px-3 py-1.5 rounded-sm bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-bold uppercase tracking-wider border border-zinc-700 transition-all self-start md:self-auto"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>{isHi ? "नई बातचीत शुरू करें" : "Clear Chat"}</span>
        </button>
      </div>

      {/* Quick Prompts Carousel */}
      <div className="bg-white rounded-sm p-4 border border-zinc-200 shadow-sm">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-zinc-500 mb-2.5">
          <HelpCircle className="w-3.5 h-3.5 text-[#E67E22]" />
          <span>{isHi ? "त्वरित सवाल (क्लिक करके तुरंत पूछें):" : "Frequently Asked Questions (Click to Ask):"}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {quickQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(q)}
              disabled={isLoading}
              className="text-left px-3 py-1.5 rounded-sm bg-zinc-50 hover:bg-orange-50 text-zinc-800 hover:text-orange-950 border border-zinc-200 hover:border-orange-300 text-xs font-bold transition-all"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Messages Log Container */}
      <div className="bg-white rounded-sm border border-zinc-200 shadow-sm overflow-hidden flex flex-col h-[520px]">
        
        {/* Messages Scroll Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-zinc-50/50">
          {messages.map((msg) => {
            const isUser = msg.role === "user";
            return (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-3xl ${isUser ? "ml-auto flex-row-reverse" : "mr-auto"}`}
              >
                {/* Avatar */}
                <div className={`w-8 h-8 rounded-sm flex items-center justify-center shrink-0 ${
                  isUser ? "bg-[#E67E22] text-white" : "bg-[#18181B] text-[#E67E22]"
                }`}>
                  {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                {/* Bubble */}
                <div className={`p-4 text-xs sm:text-sm leading-relaxed rounded-sm ${
                  isUser
                    ? "bg-[#E67E22] text-white font-semibold shadow-sm"
                    : "bg-white text-zinc-900 border border-zinc-200 shadow-sm whitespace-pre-line"
                }`}>
                  <div className="mb-1 flex items-center justify-between gap-4 text-[10px] opacity-75">
                    <span className="font-bold uppercase tracking-wider font-mono">
                      {isUser ? (isHi ? "आप (You)" : "You") : (isHi ? "AI निर्माण गुरु" : "AI Civil Guru")}
                    </span>
                    <span className="font-mono">{msg.timestamp}</span>
                  </div>
                  <div>{msg.content}</div>
                </div>
              </div>
            );
          })}

          {/* Loading Indicator */}
          {isLoading && (
            <div className="flex gap-3 max-w-xl mr-auto animate-pulse">
              <div className="w-8 h-8 rounded-sm bg-[#18181B] text-[#E67E22] flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4 animate-spin" />
              </div>
              <div className="bg-white border border-zinc-200 rounded-sm p-4 text-xs text-zinc-600 shadow-sm flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#E67E22] animate-bounce" />
                <div className="w-2 h-2 rounded-full bg-[#E67E22] animate-bounce delay-100" />
                <div className="w-2 h-2 rounded-full bg-[#E67E22] animate-bounce delay-200" />
                <span className="text-xs font-semibold text-zinc-500 ml-1">
                  {isHi ? "AI सिविल इंजीनियर उत्तर तैयार कर रहा है..." : "AI Civil Advisor is analyzing your query..."}
                </span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-3 sm:p-4 bg-white border-t border-zinc-200">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              placeholder={isHi ? "अपना निर्माण सवाल यहाँ लिखें (उदा. कॉलम में कितने सरिया दें, M20 का पानी अनुपात)..." : "Type your construction question (e.g. column rebar size, slab curing rules)..."}
              className="flex-1 px-4 py-3 rounded-sm bg-zinc-50 border border-zinc-300 text-xs sm:text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-[#E67E22]"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={!inputQuery.trim() || isLoading}
              className={`px-4 py-3 rounded-sm font-bold uppercase tracking-wider text-xs transition-all flex items-center justify-center shrink-0 ${
                !inputQuery.trim() || isLoading
                  ? "bg-zinc-200 text-zinc-400 cursor-not-allowed"
                  : "bg-[#E67E22] hover:bg-[#d35400] text-white shadow-sm"
              }`}
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

      </div>

    </div>
  );
};
