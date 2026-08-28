import React from "react";
import { Language, NavTab } from "../types";
import { 
  Layers, 
  Sparkles, 
  PackageCheck, 
  Calculator, 
  Compass, 
  Bot, 
  TrendingUp, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  Hammer 
} from "lucide-react";

interface OverviewHeroProps {
  language: Language;
  setTab: (tab: NavTab) => void;
}

export const OverviewHero: React.FC<OverviewHeroProps> = ({ language, setTab }) => {
  const isHi = language === "hi";

  const quickFeatureCards = [
    {
      id: "card-stages",
      tab: "stages" as NavTab,
      titleHi: "10 निर्माण चरण (Step-by-Step)",
      titleEn: "10 Construction Stages",
      descHi: "सॉइल टेस्ट से लेकर फुटिंग, आरसीसी छत ढलाई, प्लिंथ, प्लास्टर और पेंटिंग तक की पूरी प्रक्रिया व सावधानियां।",
      descEn: "Complete procedural guide from soil testing to footing, column formwork, slab casting, and finishing.",
      icon: <Layers className="w-5 h-5 text-[#E67E22]" />,
      badge: isHi ? "चरणबद्ध गाइड" : "Step-by-Step",
      accent: "#E67E22"
    },
    {
      id: "card-tech",
      tab: "latest-tech" as NavTab,
      titleHi: "नवीनतम 2026 तकनीकें (Modern Tech)",
      titleEn: "Latest 2026 Innovations",
      descHi: "3D कंक्रीट प्रिंटिंग, बैक्टीरिया युक्त सेल्फ-हीलिंग कंक्रीट, 6D BIM, और प्रीकास्ट मॉड्यूलर निर्माण।",
      descEn: "3D concrete printing, self-healing bio-concrete, 6D BIM simulations, and precast modular construction.",
      icon: <Sparkles className="w-5 h-5 text-[#E67E22]" />,
      badge: isHi ? "भविष्य की तकनीक" : "Future Tech",
      accent: "#18181B"
    },
    {
      id: "card-calc",
      tab: "calculators" as NavTab,
      titleHi: "स्मार्ट मटेरियल व कॉस्ट कैलकुलेटर",
      titleEn: "Smart Material & Cost Estimator",
      descHi: "मकान लागत, सीमेंट बैग, सरिया टन, रेत, ईंटें, कंक्रीट मिक्स अनुपात (M20/M25) तुरंत निकालें।",
      descEn: "Instant house build cost estimator, cement bags, steel rebar weight, and concrete mix ratios.",
      icon: <Calculator className="w-5 h-5 text-[#E67E22]" />,
      badge: isHi ? "सटीक गणना" : "Estimator",
      accent: "#E67E22"
    },
    {
      id: "card-materials",
      tab: "materials" as NavTab,
      titleHi: "सामग्री गुणवत्ता व साइट टेस्ट (Materials)",
      titleEn: "Material Guide & Site Tests",
      descHi: "OPC 53 vs PPC सीमेंट, Fe 500D सरिया, M-Sand vs नदी की रेत, और असली-नकली सामग्री पहचानने के टेस्ट।",
      descEn: "OPC 53 vs PPC cement, Fe 500D rebar grades, M-Sand vs River sand, and field quality tests.",
      icon: <PackageCheck className="w-5 h-5 text-[#E67E22]" />,
      badge: isHi ? "फील्ड टेस्ट" : "Field Tests",
      accent: "#18181B"
    },
    {
      id: "card-vastu-safety",
      tab: "vastu-safety" as NavTab,
      titleHi: "वास्तु शास्त्र व सुरक्षा नियम (IS Codes)",
      titleEn: "Vastu & Safety Compliance",
      descHi: "मुख्य द्वार, रसोई, बेडरूम, बोरवेल की सही दिशाएं, शटरिंग हटाने का समय और सेफ्टी चेकलिस्ट।",
      descEn: "Vastu cardinal compass for rooms, overhead tanks, along with IS 456 safety checklists.",
      icon: <Compass className="w-5 h-5 text-[#E67E22]" />,
      badge: isHi ? "मानक व नियम" : "IS 456 & Vastu",
      accent: "#E67E22"
    },
    {
      id: "card-ai",
      tab: "ai-consultant" as NavTab,
      titleHi: "AI निर्माण गुरु (Live Civil Advisor)",
      titleEn: "AI Civil Engineering Advisor",
      descHi: "कंक्रीट में दरारें, तराई के दिन, सरिया का साइज या ठेकेदार के काम की जांच पर तुरंत AI सलाह।",
      descEn: "Instant expert answers on structural cracks, curing days, rebar sizes, and construction troubleshooting.",
      icon: <Bot className="w-5 h-5 text-[#E67E22]" />,
      badge: isHi ? "Gemini AI" : "Gemini AI",
      accent: "#18181B"
    }
  ];

  return (
    <div className="space-y-6" id="overview-hero-section">
      
      {/* Hero Welcome Banner - Geometric Balance */}
      <div className="relative bg-[#18181B] text-white border-2 border-zinc-800 p-6 sm:p-10 rounded-sm shadow-sm overflow-hidden">
        
        {/* Subtle geometric grid background */}
        <div className="absolute top-0 right-0 w-80 h-full bg-zinc-800/40 clip-path-polygon pointer-events-none opacity-50"></div>
        <div className="absolute top-4 right-4 z-20 flex gap-1.5">
          <div className="w-2 h-2 bg-[#E67E22] rounded-full"></div>
          <div className="w-2 h-2 bg-white/40 rounded-full"></div>
          <div className="w-2 h-2 bg-white/40 rounded-full"></div>
        </div>

        <div className="relative z-10 max-w-3xl">
          <span className="inline-block bg-[#E67E22] text-white text-[10px] font-black uppercase tracking-widest px-2.5 py-1 mb-4 rounded-sm">
            {isHi ? "2026 सिविल निर्माण हब" : "LATEST 2026 STANDARDS"}
          </span>

          <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight tracking-tight">
            {isHi ? (
              <>
                मजबूत और आधुनिक निर्माण की <span className="text-[#E67E22]">हर नई तकनीक</span> और सही नियम एक जगह
              </>
            ) : (
              <>
                Master Modern Construction with <span className="text-[#E67E22]">Latest 2026 Tech</span> & Civil Standards
              </>
            )}
          </h2>

          <p className="mt-3 text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal">
            {isHi 
              ? "चाहे आप अपना नया घर बना रहे हों, ठेकेदार हों या सिविल इंजीनियर—यहाँ पाएं चरण-दर-चरण निर्माण विधियां, 3D प्रिंटिंग और सेल्फ-हीलिंग कंक्रीट जैसी नवीनतम तकनीकें, सटीक लागत कैलकुलेटर और AI निर्माण गुरु की सीधी सलाह।"
              : "Whether you are building your dream home, working as a contractor, or civil engineer—get step-by-step building stages, 3D printing & bio-concrete innovations, instant material calculators, and 24/7 AI engineering advisory."}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              id="hero-start-stages-btn"
              onClick={() => setTab("stages")}
              className="flex items-center gap-2 px-5 py-2.5 bg-[#E67E22] hover:bg-[#d35400] text-white font-black text-xs uppercase tracking-widest rounded-sm transition-all shadow-sm"
            >
              <Hammer className="w-4 h-4" />
              <span>{isHi ? "10 निर्माण चरण देखें" : "Explore 10 Build Stages"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              id="hero-calculator-btn"
              onClick={() => setTab("calculators")}
              className="flex items-center gap-2 px-5 py-2.5 bg-transparent border border-zinc-600 hover:bg-zinc-800 text-white font-bold text-xs uppercase tracking-widest rounded-sm transition-all"
            >
              <Calculator className="w-4 h-4 text-[#E67E22]" />
              <span>{isHi ? "लागत कैलकुलेटर" : "Cost Estimator"}</span>
            </button>

            <button
              id="hero-ask-ai-btn"
              onClick={() => setTab("ai-consultant")}
              className="flex items-center gap-2 px-4 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs uppercase tracking-widest rounded-sm border border-zinc-700 transition-all"
            >
              <Bot className="w-4 h-4 text-[#E67E22]" />
              <span>{isHi ? "AI सवाल पूछें" : "Ask AI Guru"}</span>
            </button>
          </div>
        </div>

        {/* Live Material Index Strip inside banner */}
        <div className="mt-8 pt-5 border-t border-zinc-800 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="bg-zinc-900/80 p-3 border border-zinc-800 rounded-sm">
            <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">{isHi ? "सीमेंट मानक" : "Cement Standard"}</div>
            <div className="font-bold text-white mt-0.5 text-xs">OPC 53 / PPC (IS 1489)</div>
            <div className="text-[11px] font-mono text-[#E67E22] font-semibold mt-0.5">₹340 - ₹430 / बैग</div>
          </div>
          <div className="bg-zinc-900/80 p-3 border border-zinc-800 rounded-sm">
            <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">{isHi ? "सरिया ग्रेड" : "Rebar Grade"}</div>
            <div className="font-bold text-white mt-0.5 text-xs">Fe 500D (IS 1786)</div>
            <div className="text-[11px] font-mono text-emerald-400 font-semibold mt-0.5">₹56 - ₹64 / kg</div>
          </div>
          <div className="bg-zinc-900/80 p-3 border border-zinc-800 rounded-sm">
            <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">{isHi ? "छत कंक्रीट मिक्स" : "Slab Concrete"}</div>
            <div className="font-bold text-white mt-0.5 text-xs">M20 (1 : 1.5 : 3)</div>
            <div className="text-[11px] font-mono text-zinc-300 font-semibold mt-0.5">{isHi ? "14-21 दिन तराई" : "14-21 Days Curing"}</div>
          </div>
          <div className="bg-zinc-900/80 p-3 border border-zinc-800 rounded-sm">
            <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">{isHi ? "औसत निर्माण दर" : "Avg Build Rate"}</div>
            <div className="font-bold text-white mt-0.5 text-xs">₹1,650 - ₹2,400</div>
            <div className="text-[11px] font-mono text-zinc-400 mt-0.5">{isHi ? "प्रति वर्ग फीट" : "Per Sq.Ft Built-up"}</div>
          </div>
        </div>
      </div>

      {/* Feature Exploration Grid - Geometric Cards */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-[0.2em]">
              {isHi ? "मुख्य निर्माण श्रेणियाँ" : "CORE KNOWLEDGE MODULES"}
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickFeatureCards.map((card) => (
            <div
              key={card.id}
              id={card.id}
              onClick={() => setTab(card.tab)}
              className="bg-white border border-zinc-200 p-5 rounded-sm relative overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
            >
              {/* Geometric Left Accent Line */}
              <div className="absolute top-0 left-0 w-1 h-full bg-[#E67E22]"></div>

              <div>
                <div className="flex items-center justify-between mb-3 pl-2">
                  <div className="p-2 rounded-sm bg-zinc-100 group-hover:bg-zinc-900 group-hover:text-white transition-colors">
                    {card.icon}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-sm bg-zinc-100 text-zinc-600 border border-zinc-200 font-mono">
                    {card.badge}
                  </span>
                </div>
                <h4 className="font-black text-sm text-[#18181B] group-hover:text-[#E67E22] transition-colors pl-2">
                  {isHi ? card.titleHi : card.titleEn}
                </h4>
                <p className="text-xs text-zinc-500 mt-2 line-clamp-2 leading-relaxed pl-2">
                  {isHi ? card.descHi : card.descEn}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-zinc-100 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#E67E22] pl-2 group-hover:translate-x-1 transition-transform">
                <span>{isHi ? "मॉड्यूल खोलें" : "View Details"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Critical Golden Rules of Construction - Structured Geometric Card */}
      <div className="bg-white border-2 border-zinc-800 p-5 sm:p-6 rounded-sm shadow-sm">
        <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-zinc-200">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 bg-[#E67E22]"></div>
            <h3 className="font-black text-sm sm:text-base text-[#18181B] uppercase tracking-wider">
              {isHi ? "मकान निर्माण के 6 अनिवार्य नियम (IS Standard Checklist)" : "6 Non-Negotiable IS Code Rules"}
            </h3>
          </div>
          <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest">
            IS 456 & 13920
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs text-zinc-700">
          <div className="bg-zinc-50 p-3.5 border-l-4 border-[#E67E22] border-y border-r border-zinc-200 rounded-sm">
            <div className="font-bold text-[#18181B] mb-1">
              1. {isHi ? "सॉइल टेस्ट व स्ट्रक्चरल ड्राइंग" : "Soil Test & Structural Design"}
            </div>
            <p className="text-[11px] text-zinc-600 leading-relaxed">
              {isHi ? "बिना सॉइल टेस्ट और योग्य स्ट्रक्चरल इंजीनियर के कभी पिलर न खड़े करें।" : "Never build columns without soil testing and certified structural drawings."}
            </p>
          </div>

          <div className="bg-zinc-50 p-3.5 border-l-4 border-zinc-800 border-y border-r border-zinc-200 rounded-sm">
            <div className="font-bold text-[#18181B] mb-1">
              2. {isHi ? "कंक्रीट कवर ब्लॉक अनिवार्य" : "100% Concrete Cover Blocks"}
            </div>
            <p className="text-[11px] text-zinc-600 leading-relaxed">
              {isHi ? "फुटिंग में 50mm, कॉलम में 40mm, बीम में 25mm और स्लैब में 20mm कवर दें।" : "Footing 50mm, Column 40mm, Beam 25mm, Slab 20mm to prevent rust."}
            </p>
          </div>

          <div className="bg-zinc-50 p-3.5 border-l-4 border-[#E67E22] border-y border-r border-zinc-200 rounded-sm">
            <div className="font-bold text-[#18181B] mb-1">
              3. {isHi ? "14-21 दिन तराई (Curing)" : "Strict 14-21 Days Curing"}
            </div>
            <p className="text-[11px] text-zinc-600 leading-relaxed">
              {isHi ? "कंक्रीट और प्लास्टर की मजबूती पानी की तराई पर निर्भर है (कम से कम 14-21 दिन)।" : "Concrete gains 99% of design strength through consistent hydration."}
            </p>
          </div>

          <div className="bg-zinc-50 p-3.5 border-l-4 border-zinc-800 border-y border-r border-zinc-200 rounded-sm">
            <div className="font-bold text-[#18181B] mb-1">
              4. {isHi ? "135° रिंग हुक (Seismic Ties)" : "135-Degree Stirrup Hooks"}
            </div>
            <p className="text-[11px] text-zinc-600 leading-relaxed">
              {isHi ? "कॉलम/बीम के रिंग्स का हुक 90° की बजाय 135° मुड़ा होना चाहिए (भूकंप सुरक्षा)।" : "Stirrup hooks must be bent to 135 degrees per IS 13920 for seismic safety."}
            </p>
          </div>

          <div className="bg-zinc-50 p-3.5 border-l-4 border-[#E67E22] border-y border-r border-zinc-200 rounded-sm">
            <div className="font-bold text-[#18181B] mb-1">
              5. {isHi ? "DPC और वाटरप्रूफिंग" : "DPC & Wet Waterproofing"}
            </div>
            <p className="text-[11px] text-zinc-600 leading-relaxed">
              {isHi ? "प्लिंथ पर DPC और बाथरूम में 2-कोट इलास्टोमेरिक कोटिंग 48 घंटे पॉन्डिंग टेस्ट करें।" : "Cast 50mm DPC and test toilet slabs with 48-hr flood ponding before tiling."}
            </p>
          </div>

          <div className="bg-zinc-50 p-3.5 border-l-4 border-zinc-800 border-y border-r border-zinc-200 rounded-sm">
            <div className="font-bold text-[#18181B] mb-1">
              6. {isHi ? "वाटर-सीमेंट अनुपात (0.45 - 0.50)" : "Water-Cement Ratio (0.45-0.50)"}
            </div>
            <p className="text-[11px] text-zinc-600 leading-relaxed">
              {isHi ? "ज्यादा पानी मिलाने से कंक्रीट कमजोर हो जाता है; प्लास्टिसाइजर इस्तेमाल करें।" : "Excess water reduces concrete compressive strength drastically."}
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
