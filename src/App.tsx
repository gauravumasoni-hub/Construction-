import React, { useState } from "react";
import { Language, NavTab } from "./types";
import { Navbar } from "./components/Navbar";
import { OverviewHero } from "./components/OverviewHero";
import { StageGuide } from "./components/StageGuide";
import { TechShowcase } from "./components/TechShowcase";
import { MaterialGuide } from "./components/MaterialGuide";
import { SmartCalculators } from "./components/SmartCalculators";
import { VastuAndSafety } from "./components/VastuAndSafety";
import { AiConsultant } from "./components/AiConsultant";
import { ConstructionNews } from "./components/ConstructionNews";
import { 
  Building2, 
  Layers, 
  Sparkles, 
  PackageCheck, 
  Calculator, 
  Compass, 
  Bot, 
  Newspaper, 
  ShieldCheck, 
  ArrowRight,
  Heart
} from "lucide-react";

export default function App() {
  const [currentTab, setCurrentTab] = useState<NavTab>("overview");
  const [language, setLanguage] = useState<Language>("hi");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [presetAiQuestion, setPresetAiQuestion] = useState<string>("");

  const isHi = language === "hi";

  const handleAskAiAboutTech = (techTitle: string) => {
    const q = isHi 
      ? `मुझे '${techTitle}' के बारे में विस्तार से बताएं—यह भारत में आवासीय मकान निर्माण में कैसे उपयोगी है, क्या खर्च आएगा और कैसे लागू करें?`
      : `Explain '${techTitle}' in detail: Feasibility, cost structure, Indian standard codes, and how to execute it in home construction?`;
    setPresetAiQuestion(q);
    setCurrentTab("ai-consultant");
  };

  return (
    <div className="min-h-screen bg-[#F4F4F5] text-[#18181B] flex flex-col selection:bg-[#E67E22] selection:text-white">
      
      {/* Navigation Header */}
      <Navbar
        currentTab={currentTab}
        setTab={setCurrentTab}
        language={language}
        setLanguage={setLanguage}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        
        {/* Global Search Results Alert if active */}
        {searchQuery.trim() && (
          <div className="mb-6 p-4 bg-white border-l-4 border-[#E67E22] border-y border-r border-zinc-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-bold text-[#18181B]">
                {isHi ? `खोज परिणाम: "${searchQuery}"` : `Search Query: "${searchQuery}"`}
              </span>
              <span className="text-zinc-500">
                {isHi ? "संबंधित मॉड्यूल में जाएं:" : "Jump to matching module:"}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setCurrentTab("stages")}
                className="px-2.5 py-1 bg-zinc-50 hover:bg-zinc-100 text-zinc-800 border border-zinc-300 font-bold uppercase tracking-wider text-[10px]"
              >
                {isHi ? "निर्माण चरण" : "Stages"}
              </button>
              <button
                onClick={() => setCurrentTab("latest-tech")}
                className="px-2.5 py-1 bg-zinc-50 hover:bg-zinc-100 text-zinc-800 border border-zinc-300 font-bold uppercase tracking-wider text-[10px]"
              >
                {isHi ? "2026 तकनीकें" : "Tech"}
              </button>
              <button
                onClick={() => setCurrentTab("materials")}
                className="px-2.5 py-1 bg-zinc-50 hover:bg-zinc-100 text-zinc-800 border border-zinc-300 font-bold uppercase tracking-wider text-[10px]"
              >
                {isHi ? "सामग्री गाइड" : "Materials"}
              </button>
              <button
                onClick={() => setCurrentTab("calculators")}
                className="px-2.5 py-1 bg-zinc-50 hover:bg-zinc-100 text-zinc-800 border border-zinc-300 font-bold uppercase tracking-wider text-[10px]"
              >
                {isHi ? "कैलकुलेटर" : "Calculators"}
              </button>
            </div>
          </div>
        )}

        {/* Tab Routing */}
        {currentTab === "overview" && (
          <OverviewHero language={language} setTab={setCurrentTab} />
        )}

        {currentTab === "stages" && (
          <StageGuide language={language} />
        )}

        {currentTab === "latest-tech" && (
          <TechShowcase language={language} onAskAiAboutTech={handleAskAiAboutTech} />
        )}

        {currentTab === "materials" && (
          <MaterialGuide language={language} />
        )}

        {currentTab === "calculators" && (
          <SmartCalculators language={language} />
        )}

        {currentTab === "vastu-safety" && (
          <VastuAndSafety language={language} />
        )}

        {currentTab === "ai-consultant" && (
          <AiConsultant language={language} presetQuestion={presetAiQuestion} />
        )}

        {currentTab === "market-news" && (
          <ConstructionNews language={language} />
        )}

      </main>

      {/* Geometric Footer */}
      <footer className="bg-[#18181B] text-zinc-400 border-t-2 border-[#E67E22] text-xs py-10 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 text-white font-black text-base">
              <div className="w-6 h-6 bg-[#E67E22] flex items-center justify-center rounded-sm">
                <div className="w-3.5 h-3.5 border border-white rotate-45"></div>
              </div>
              <span>निर्माण <span className="text-[#E67E22]">INFO</span></span>
            </div>
            <p className="text-zinc-400 text-xs leading-relaxed">
              {isHi 
                ? "भारत का आधुनिक सिविल निर्माण ज्ञान पोर्टल। गुणवत्ता, सुरक्षा और 2026 इंजीनियरिंग तकनीकों से सशक्त निर्माण।" 
                : "India's premier civil construction knowledge repository empowering builders & engineers with modern BIS standards."}
            </p>
            <div className="text-[11px] font-mono text-[#E67E22] font-semibold">
              IS 456:2000 • IS 1786 • IS 10262 • IS 13920
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-2">
            <h4 className="font-bold text-zinc-200 uppercase tracking-[0.2em] text-[10px]">
              {isHi ? "मुख्य मॉड्यूल" : "Core Modules"}
            </h4>
            <ul className="space-y-1.5 text-zinc-400 text-xs">
              <li>
                <button onClick={() => setCurrentTab("stages")} className="hover:text-[#E67E22] transition-colors">
                  {isHi ? "• 10 निर्माण चरण (Step-by-Step)" : "• 10 Construction Stages"}
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab("latest-tech")} className="hover:text-[#E67E22] transition-colors">
                  {isHi ? "• 3D प्रिंटिंग व बायो-कंक्रीट" : "• 3D Printing & Bio-Concrete"}
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab("materials")} className="hover:text-[#E67E22] transition-colors">
                  {isHi ? "• सीमेंट, सरिया व रेत की गुणवत्ता जांच" : "• Cement, Steel & Sand Tests"}
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab("calculators")} className="hover:text-[#E67E22] transition-colors">
                  {isHi ? "• मकान निर्माण व मिक्स कैलकुलेटर" : "• House Cost & Mix Calculators"}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Standards & Codes */}
          <div className="space-y-2">
            <h4 className="font-bold text-zinc-200 uppercase tracking-[0.2em] text-[10px]">
              {isHi ? "मानक एवं IS कोड्स" : "Civil Codes"}
            </h4>
            <ul className="space-y-1.5 text-zinc-400 font-mono text-[11px]">
              <li>• IS 456:2000 (Plain & RCC)</li>
              <li>• IS 1786:2008 (TMT Steel Bars)</li>
              <li>• IS 10262:2019 (Mix Proportioning)</li>
              <li>• IS 13920:2016 (Ductile Detailing)</li>
            </ul>
          </div>

          {/* Col 4: AI Civil Guru */}
          <div className="space-y-3">
            <h4 className="font-bold text-zinc-200 uppercase tracking-[0.2em] text-[10px]">
              {isHi ? "विशेषज्ञ AI सलाह" : "AI Advisory"}
            </h4>
            <p className="text-zinc-400 text-xs">
              {isHi ? "कंक्रीट दरारें, तराई व स्ट्रक्चरल समाधान AI से तुरंत प्राप्त करें।" : "Get instant engineering clarifications on curing, rebar, & cracks."}
            </p>
            <button
              onClick={() => setCurrentTab("ai-consultant")}
              className="w-full py-2 bg-transparent border border-zinc-700 text-white text-[10px] font-black uppercase tracking-widest hover:bg-[#E67E22] hover:border-[#E67E22] transition-all flex items-center justify-center gap-2"
            >
              <Bot className="w-3.5 h-3.5 text-[#E67E22] group-hover:text-white" />
              <span>{isHi ? "AI गुरु से पूछें" : "Consult AI Now"}</span>
            </button>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 border-t border-zinc-800 text-[10px] text-zinc-500 uppercase tracking-widest flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>&copy; 2026 निर्माण इन्फो - भारत का आधुनिक कंस्ट्रक्शन पोर्टल</span>
          <span className="font-mono text-zinc-400">STATUS: ALL CODES COMPLIANT</span>
        </div>
      </footer>

    </div>
  );
}
