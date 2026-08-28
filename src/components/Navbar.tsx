import React from "react";
import { Language, NavTab } from "../types";
import { 
  Building2, 
  Layers, 
  Sparkles, 
  PackageCheck, 
  Calculator, 
  Compass, 
  Bot, 
  Newspaper, 
  Globe, 
  Search,
  Activity
} from "lucide-react";

interface NavbarProps {
  currentTab: NavTab;
  setTab: (tab: NavTab) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  setTab,
  language,
  setLanguage,
  searchQuery,
  setSearchQuery
}) => {
  const isHi = language === "hi";

  const tabs: { id: NavTab; labelHi: string; labelEn: string; icon: React.ReactNode }[] = [
    { id: "overview", labelHi: "होम", labelEn: "Home", icon: <Building2 className="w-3.5 h-3.5" /> },
    { id: "stages", labelHi: "10 निर्माण चरण", labelEn: "10 Stages", icon: <Layers className="w-3.5 h-3.5" /> },
    { id: "latest-tech", labelHi: "नवीनतम तकनीक", labelEn: "Tech 2026", icon: <Sparkles className="w-3.5 h-3.5" /> },
    { id: "materials", labelHi: "सामग्री ज्ञान", labelEn: "Materials", icon: <PackageCheck className="w-3.5 h-3.5" /> },
    { id: "calculators", labelHi: "कैलकुलेटर", labelEn: "Calculators", icon: <Calculator className="w-3.5 h-3.5" /> },
    { id: "vastu-safety", labelHi: "वास्तु व सुरक्षा", labelEn: "Vastu & Safety", icon: <Compass className="w-3.5 h-3.5" /> },
    { id: "ai-consultant", labelHi: "AI निर्माण गुरु", labelEn: "AI Guru", icon: <Bot className="w-3.5 h-3.5" /> },
    { id: "market-news", labelHi: "मार्केट रेट्स", labelEn: "Market Rates", icon: <Newspaper className="w-3.5 h-3.5" /> }
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b-2 border-[#E67E22] shadow-sm text-[#18181B]">
      {/* Top Banner: Logo, Search, Live Ticker & Controls */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          
          {/* Geometric Diamond Logo */}
          <div 
            onClick={() => setTab("overview")}
            className="flex items-center gap-3 cursor-pointer select-none group"
            id="brand-header-logo"
          >
            <div className="w-10 h-10 bg-[#E67E22] flex items-center justify-center rounded-sm shrink-0 shadow-sm transition-transform group-hover:scale-105">
              <div className="w-5 h-5 border-2 border-white rotate-45"></div>
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black tracking-tighter text-[#18181B] leading-none">
                निर्माण <span className="text-[#E67E22]">INFO</span>
              </h1>
              <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-[0.15em] mt-0.5">
                {isHi ? "आधुनिक कंस्ट्रक्शन व सिविल इंजीनियरिंग हब" : "Modern Civil Construction Hub"}
              </p>
            </div>
          </div>

          {/* Search bar */}
          <div className="flex-1 max-w-md w-full relative">
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              id="global-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isHi ? "खोजें: सरिया, सीमेंट, 3D प्रिंटिंग, M20 कंक्रीट, वास्तु..." : "Search: Steel rebar, Cement grade, 3D printing, Vastu, Mix..."}
              className="w-full pl-9 pr-7 py-1.5 rounded-sm bg-zinc-50 text-xs text-[#18181B] placeholder-zinc-400 border border-zinc-200 focus:outline-none focus:border-[#E67E22] focus:bg-white transition-colors"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-zinc-400 hover:text-zinc-800"
              >
                ✕
              </button>
            )}
          </div>

          {/* Live Rates Ticker & Controls */}
          <div className="flex items-center gap-2.5">
            {/* Live Ticker */}
            <div className="hidden xl:flex items-center gap-2 text-[11px] font-mono bg-zinc-100 px-3 py-1.5 border border-zinc-200 text-zinc-800 rounded-sm">
              <span className="w-2 h-2 bg-[#E67E22] rounded-full animate-pulse"></span>
              <span>LIVE: STEEL ₹58/kg | CEMENT ₹380/bag</span>
            </div>

            {/* Language Toggle */}
            <button
              id="language-toggle-button"
              onClick={() => setLanguage(language === "hi" ? "en" : "hi")}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm bg-white hover:bg-zinc-50 text-xs font-bold text-zinc-800 border border-zinc-300 hover:border-zinc-500 transition-all uppercase tracking-wider"
              title="Switch Language / भाषा बदलें"
            >
              <Globe className="w-3 h-3 text-[#E67E22]" />
              <span>{language === "hi" ? "English" : "हिन्दी"}</span>
            </button>

            {/* Quick AI Consultant */}
            <button
              id="quick-ai-consult-button"
              onClick={() => setTab("ai-consultant")}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-[#18181B] hover:bg-zinc-800 text-white font-black text-xs uppercase tracking-wider border border-[#18181B] transition-all hover:scale-102"
            >
              <Bot className="w-3.5 h-3.5 text-[#E67E22]" />
              <span>{isHi ? "AI गुरु" : "AI Guru"}</span>
            </button>
          </div>

        </div>
      </div>

      {/* Geometric Nav Tabs Bar */}
      <div className="border-t border-zinc-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 overflow-x-auto scrollbar-none">
          <nav className="flex items-center gap-6 sm:gap-8 min-w-max py-0">
            {tabs.map((t) => {
              const isActive = currentTab === t.id;
              return (
                <button
                  key={t.id}
                  id={`nav-tab-${t.id}`}
                  onClick={() => {
                    setTab(t.id);
                    if (searchQuery) setSearchQuery("");
                  }}
                  className={`flex items-center gap-2 py-2.5 text-xs font-bold uppercase tracking-widest transition-all border-b-2 -mb-[2px] ${
                    isActive 
                      ? "text-[#E67E22] border-[#E67E22]" 
                      : "text-zinc-600 hover:text-[#E67E22] border-transparent"
                  }`}
                >
                  {t.icon}
                  <span>{isHi ? t.labelHi : t.labelEn}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
};
