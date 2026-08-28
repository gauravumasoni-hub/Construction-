import React, { useState } from "react";
import { Language, ModernTech } from "../types";
import { MODERN_TECHNOLOGIES } from "../data/constructionData";
import { 
  Sparkles, 
  Bot, 
  TrendingUp, 
  Layers, 
  Check, 
  X, 
  Zap, 
  Building, 
  ShieldAlert, 
  ArrowRight,
  Clock,
  DollarSign
} from "lucide-react";

interface TechShowcaseProps {
  language: Language;
  onAskAiAboutTech: (techName: string) => void;
}

export const TechShowcase: React.FC<TechShowcaseProps> = ({ language, onAskAiAboutTech }) => {
  const isHi = language === "hi";
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeTechId, setActiveTechId] = useState<string>("tech-1");

  const categories = [
    { id: "all", labelHi: "सभी तकनीकें (All Tech)", labelEn: "All Technologies" },
    { id: "automation", labelHi: "रोबोटिक्स व 3D प्रिंटिंग", labelEn: "Robotics & 3DCP" },
    { id: "materials", labelHi: "स्मार्ट मटेरियल व कंक्रीट", labelEn: "Smart Materials" },
    { id: "sustainability", labelHi: "ग्रीन व प्रीकास्ट", labelEn: "Green & Precast" },
    { id: "digital", labelHi: "BIM व ड्रोन LiDAR", labelEn: "BIM & Drones" },
  ];

  const filteredTech = MODERN_TECHNOLOGIES.filter((t) => {
    if (selectedCategory === "all") return true;
    return t.category === selectedCategory;
  });

  const activeTech = MODERN_TECHNOLOGIES.find((t) => t.id === activeTechId) || MODERN_TECHNOLOGIES[0];

  return (
    <div className="space-y-6" id="modern-tech-container">
      
      {/* Header Banner */}
      <div className="bg-[#18181B] text-white rounded-sm p-6 sm:p-8 border-2 border-zinc-800 shadow-sm relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <span className="inline-block bg-[#E67E22] text-white text-[10px] font-black uppercase tracking-widest px-2.5 py-1 mb-3 rounded-sm">
            {isHi ? "2026 निर्माण क्रांतियां" : "2026 BREAKTHROUGHS"}
          </span>

          <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">
            {isHi ? "भविष्य का निर्माण: 3D प्रिंटिंग, सेल्फ-हीलिंग कंक्रीट और 6D BIM" : "Next-Gen Construction: 3DCP, Bio-Concrete & 6D BIM"}
          </h2>

          <p className="mt-2 text-xs sm:text-sm text-zinc-300 leading-relaxed">
            {isHi 
              ? "निर्माण की दुनिया अब बदल चुकी है। जानिए कैसे आधुनिक रोबोटिक्स, बैक्टीरिया आधारित स्वयं-मरम्मत कंक्रीट और प्रीकास्ट मॉड्यूल आपके प्रोजेक्ट को 70% तेज और 100 साल टिकाऊ बना रहे हैं।"
              : "Discover how multi-axis 3D concrete printing, self-healing bio-concrete, and digital twin BIM are revolutionizing structural speed, durability, and cost-efficiency."}
          </p>
        </div>

        {/* Category Filters */}
        <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t border-zinc-800">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all border ${
                selectedCategory === cat.id
                  ? "bg-[#E67E22] text-white border-[#E67E22] shadow-sm"
                  : "bg-zinc-800/80 text-zinc-300 border-zinc-700 hover:bg-zinc-700 hover:text-white"
              }`}
            >
              {isHi ? cat.labelHi : cat.labelEn}
            </button>
          ))}
        </div>
      </div>

      {/* Tech Cards Grid & Detail Split View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Cards List (5 Cols) */}
        <div className="lg:col-span-5 space-y-3">
          {filteredTech.map((tech) => {
            const isSelected = tech.id === activeTechId;
            return (
              <div
                key={tech.id}
                id={`tech-item-${tech.id}`}
                onClick={() => setActiveTechId(tech.id)}
                className={`p-4 rounded-sm border transition-all cursor-pointer ${
                  isSelected
                    ? "bg-white border-l-4 border-[#E67E22] border-y border-r border-zinc-300 shadow-sm"
                    : "bg-white border border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#E67E22] bg-zinc-100 px-2 py-0.5 rounded-sm border border-zinc-200">
                    {tech.category}
                  </span>
                  <span className="text-[11px] font-mono text-zinc-400 font-semibold">
                    {tech.yearIntroduced}
                  </span>
                </div>

                <h3 className="font-black text-sm text-[#18181B]">
                  {isHi ? tech.titleHi : tech.titleEn}
                </h3>

                <p className="text-xs text-zinc-500 mt-1 line-clamp-2">
                  {isHi ? tech.taglineHi : tech.taglineEn}
                </p>

                <div className="mt-3 flex items-center justify-between text-[11px] font-mono font-semibold text-zinc-500 pt-2 border-t border-zinc-100">
                  <span className="text-emerald-600 font-bold">{tech.efficiencyGain}</span>
                  <span className="flex items-center gap-1 text-[#E67E22] uppercase tracking-wider text-[10px] font-bold">
                    {isHi ? "विवरण" : "Details"} <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Side: Active Tech Detailed Panel (7 Cols) */}
        <div className="lg:col-span-7 bg-white rounded-sm p-6 sm:p-7 border border-zinc-200 shadow-sm space-y-5">
          
          {/* Top Title & Quick Metrics */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-600 bg-zinc-100 px-2.5 py-1 rounded-sm border border-zinc-200">
                {isHi ? "2026 आधुनिक तकनीक विश्लेषण" : "2026 DEEP-DIVE ANALYSIS"}
              </span>
              <button
                onClick={() => onAskAiAboutTech(isHi ? activeTech.titleHi : activeTech.titleEn)}
                className="flex items-center gap-1.5 px-3 py-1 rounded-sm bg-[#E67E22] hover:bg-[#d35400] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-sm"
              >
                <Bot className="w-3.5 h-3.5" />
                <span>{isHi ? "AI से पूछें" : "Ask AI Guru"}</span>
              </button>
            </div>

            <h3 className="text-xl sm:text-2xl font-black text-[#18181B]">
              {isHi ? activeTech.titleHi : activeTech.titleEn}
            </h3>
            
            <p className="text-xs sm:text-sm font-semibold text-[#E67E22] mt-1">
              {isHi ? activeTech.taglineHi : activeTech.taglineEn}
            </p>
          </div>

          {/* Efficiency & Cost Highlights Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-zinc-50 rounded-sm p-3.5 border-l-4 border-emerald-600 border-y border-r border-zinc-200 flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                  {isHi ? "समय व गति प्रभाव" : "Speed & Efficiency"}
                </div>
                <div className="text-xs font-bold text-zinc-900 mt-0.5">
                  {activeTech.efficiencyGain}
                </div>
              </div>
            </div>

            <div className="bg-zinc-50 rounded-sm p-3.5 border-l-4 border-[#E67E22] border-y border-r border-zinc-200 flex items-start gap-2.5">
              <DollarSign className="w-4 h-4 text-[#E67E22] shrink-0 mt-0.5" />
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                  {isHi ? "लागत व बजट प्रभाव" : "Cost & Budget Impact"}
                </div>
                <div className="text-xs font-bold text-zinc-900 mt-0.5">
                  {activeTech.costImpact}
                </div>
              </div>
            </div>
          </div>

          {/* Full Description */}
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 mb-2">
              {isHi ? "तकनीक कैसे काम करती है? (Working Mechanism)" : "How Does It Work?"}
            </h4>
            <p className="text-xs sm:text-sm text-[#18181B] leading-relaxed bg-zinc-50 p-4 rounded-sm border border-zinc-200">
              {isHi ? activeTech.descriptionHi : activeTech.descriptionEn}
            </p>
          </div>

          {/* Key Advantages */}
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 mb-2">
              {isHi ? "मुख्य लाभ (Key Advantages)" : "Key Advantages"}
            </h4>
            <div className="space-y-2">
              {(isHi ? activeTech.keyBenefitsHi : activeTech.keyBenefitsEn).map((benefit, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs text-[#18181B]">
                  <div className="w-4 h-4 rounded-sm bg-[#E67E22] text-white font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5 font-mono">
                    ✓
                  </div>
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Real World Case Study */}
          <div className="bg-[#18181B] text-zinc-300 rounded-sm p-4 border border-zinc-800">
            <div className="flex items-center gap-2 text-[#E67E22] text-xs font-bold uppercase tracking-widest mb-1 font-mono">
              <Building className="w-3.5 h-3.5" />
              <span>{isHi ? "वास्तविक प्रोजेक्ट उदाहरण (Real-World Case Study)" : "Real-World Benchmark"}</span>
            </div>
            <p className="text-xs text-zinc-300">
              {activeTech.realWorldExample}
            </p>
          </div>

          {/* Pros vs Cons */}
          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-zinc-200 text-xs">
            <div className="space-y-1.5">
              <div className="font-bold text-emerald-800 flex items-center gap-1 uppercase tracking-wider text-[11px]">
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span>{isHi ? "पक्ष (Pros)" : "Pros"}</span>
              </div>
              {activeTech.pros.map((p, idx) => (
                <div key={idx} className="text-zinc-600">• {p}</div>
              ))}
            </div>

            <div className="space-y-1.5">
              <div className="font-bold text-rose-800 flex items-center gap-1 uppercase tracking-wider text-[11px]">
                <X className="w-3.5 h-3.5 text-rose-600" />
                <span>{isHi ? "चुनौतियां (Cons)" : "Challenges"}</span>
              </div>
              {activeTech.cons.map((c, idx) => (
                <div key={idx} className="text-zinc-600">• {c}</div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
