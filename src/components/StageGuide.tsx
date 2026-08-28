import React, { useState } from "react";
import { Language, ConstructionStage } from "../types";
import { CONSTRUCTION_STAGES } from "../data/constructionData";
import { 
  CheckCircle2, 
  XCircle, 
  Clock, 
  BookOpen, 
  Droplets, 
  ShieldCheck, 
  ChevronRight, 
  ChevronLeft,
  Search,
  Sparkles,
  Layers
} from "lucide-react";

interface StageGuideProps {
  language: Language;
}

export const StageGuide: React.FC<StageGuideProps> = ({ language }) => {
  const isHi = language === "hi";
  const [activeStageId, setActiveStageId] = useState<string>("stage-1");
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [filterText, setFilterText] = useState<string>("");

  const currentStage: ConstructionStage = 
    CONSTRUCTION_STAGES.find((s) => s.id === activeStageId) || CONSTRUCTION_STAGES[0];

  const currentStageIndex = CONSTRUCTION_STAGES.findIndex((s) => s.id === activeStageId);

  const toggleCheck = (itemKey: string) => {
    setCheckedItems((prev) => ({ ...prev, [itemKey]: !prev[itemKey] }));
  };

  const filteredStages = CONSTRUCTION_STAGES.filter((stg) => {
    if (!filterText) return true;
    const q = filterText.toLowerCase();
    return (
      stg.titleHi.toLowerCase().includes(q) ||
      stg.titleEn.toLowerCase().includes(q) ||
      stg.shortDescHi.toLowerCase().includes(q) ||
      stg.shortDescEn.toLowerCase().includes(q) ||
      stg.keyMaterials.some(m => m.toLowerCase().includes(q))
    );
  });

  return (
    <div className="space-y-6" id="construction-stages-container">
      
      {/* Top Header */}
      <div className="bg-white rounded-sm p-6 border border-zinc-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#E67E22] mb-1">
            <Layers className="w-4 h-4" />
            <span>{isHi ? "संपूर्ण निर्माण मार्गदर्शिका" : "End-to-End Civil Execution Process"}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#18181B] tracking-tight">
            {isHi ? "मकान निर्माण के 10 मुख्य चरण (Step-by-Step Guide)" : "10 Key Stages of House Construction"}
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500 mt-1">
            {isHi 
              ? "सॉइल टेस्ट से लेकर गृह प्रवेश तक हर चरण के मानक नियम, IS कोड, सावधानियां और तराई की अवधि।" 
              : "Standard procedural specs, IS codes, curing periods, and site checklists from plot layout to handover."}
          </p>
        </div>

        {/* Filter search */}
        <div className="relative min-w-[240px]">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder={isHi ? "चरण या सामग्री खोजें..." : "Filter stage or material..."}
            className="w-full pl-9 pr-3 py-2 rounded-sm bg-zinc-50 border border-zinc-300 text-xs text-[#18181B] focus:outline-none focus:border-[#E67E22] focus:ring-0 font-medium"
          />
        </div>
      </div>

      {/* Stage Progression Bar (Horizontal scrollable chips) */}
      <div className="overflow-x-auto pb-2 scrollbar-none">
        <div className="flex items-center gap-2 min-w-max">
          {filteredStages.map((stage) => {
            const isSelected = stage.id === activeStageId;
            return (
              <button
                key={stage.id}
                id={`stage-pill-${stage.id}`}
                onClick={() => setActiveStageId(stage.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-sm text-xs font-bold uppercase tracking-wider transition-all border ${
                  isSelected 
                    ? "bg-[#E67E22] text-white border-[#E67E22] shadow-sm" 
                    : "bg-white text-zinc-700 border-zinc-200 hover:bg-zinc-50 hover:border-zinc-300"
                }`}
              >
                <span className={`w-4 h-4 rounded-sm flex items-center justify-center text-[10px] font-mono font-black ${
                  isSelected ? "bg-[#18181B] text-white" : "bg-zinc-100 text-zinc-700"
                }`}>
                  {stage.stageNumber}
                </span>
                <span className="truncate max-w-[180px]">
                  {isHi ? stage.titleHi.split("(")[0] : stage.titleEn.split("&")[0]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Stage Detailed Card */}
      <div className="bg-white rounded-sm border border-zinc-200 shadow-sm overflow-hidden" id="active-stage-details-card">
        
        {/* Stage Header Banner */}
        <div className="bg-[#18181B] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b-2 border-[#E67E22]">
          <div>
            <div className="flex items-center gap-2 text-[#E67E22] text-xs font-bold uppercase tracking-widest mb-2 font-mono">
              <span>{isHi ? `STAGE 0${currentStage.stageNumber} / 10` : `STAGE 0${currentStage.stageNumber} of 10`}</span>
              <span>•</span>
              <span className="flex items-center gap-1 text-zinc-300">
                <Clock className="w-3.5 h-3.5 text-[#E67E22]" />
                {currentStage.durationEstimate}
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              {isHi ? currentStage.titleHi : currentStage.titleEn}
            </h3>
            <p className="text-xs sm:text-sm text-zinc-300 mt-2">
              {isHi ? currentStage.shortDescHi : currentStage.shortDescEn}
            </p>
          </div>

          {/* Curing & IS Code Badge */}
          <div className="flex flex-wrap md:flex-col items-start md:items-end gap-2 shrink-0">
            {currentStage.curingRequirement && (
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-zinc-900 text-blue-400 border border-zinc-700 text-xs font-mono font-semibold">
                <Droplets className="w-4 h-4 text-blue-400" />
                <span>{currentStage.curingRequirement}</span>
              </div>
            )}
            <div className="flex flex-wrap gap-1.5">
              {currentStage.isCodes.map((code, idx) => (
                <span key={idx} className="px-2 py-1 rounded-sm bg-zinc-900 text-[#E67E22] border border-zinc-700 text-[11px] font-mono font-bold">
                  {code}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Content Body Grid */}
        <div className="p-6 sm:p-8 space-y-6">
          
          {/* Key Materials Required */}
          <div className="bg-zinc-50 rounded-sm p-4 border-l-4 border-[#E67E22] border-y border-r border-zinc-200">
            <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em] mb-2.5 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#E67E22]" />
              <span>{isHi ? "इस चरण में लगने वाली प्रमुख सामग्री (Key Materials)" : "Primary Materials Required"}</span>
            </h4>
            <div className="flex flex-wrap gap-2">
              {currentStage.keyMaterials.map((mat, idx) => (
                <span key={idx} className="bg-white px-2.5 py-1 rounded-sm text-xs font-mono font-semibold text-[#18181B] border border-zinc-300">
                  {mat}
                </span>
              ))}
            </div>
          </div>

          {/* Step-by-Step Procedure */}
          <div>
            <h4 className="text-sm font-bold text-zinc-400 uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#E67E22]" />
              <span>{isHi ? "कार्य विधि एवं तकनीकी नियम (Detailed Technical Procedure)" : "Standard Technical Procedure"}</span>
            </h4>
            <div className="space-y-2.5">
              {(isHi ? currentStage.detailsHi : currentStage.detailsEn).map((detail, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3.5 rounded-sm bg-zinc-50 border border-zinc-200 text-xs sm:text-sm text-[#18181B] leading-relaxed">
                  <span className="w-5 h-5 rounded-sm bg-[#E67E22] text-white font-black text-xs font-mono flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{detail}</span>
                </div>
              ))}
            </div>
          </div>

          {/* DOs and DONTs 2-Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* DOs Card */}
            <div className="bg-emerald-50/60 rounded-sm p-4 border-l-4 border-emerald-600 border-y border-r border-emerald-200">
              <div className="flex items-center gap-2 text-emerald-900 font-bold text-xs uppercase tracking-wider mb-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{isHi ? "क्या करें (DOs - जरूरी सावधानियां)" : "DOs - Best Practices"}</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-emerald-950">
                {(isHi ? currentStage.dosHi : currentStage.dosEn).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* DONTs Card */}
            <div className="bg-rose-50/60 rounded-sm p-4 border-l-4 border-rose-600 border-y border-r border-rose-200">
              <div className="flex items-center gap-2 text-rose-900 font-bold text-xs uppercase tracking-wider mb-2.5">
                <XCircle className="w-4 h-4 text-rose-600" />
                <span>{isHi ? "क्या न करें (DON'Ts - सामान्य गलतियां)" : "DON'Ts - Critical Errors to Avoid"}</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-rose-950">
                {(isHi ? currentStage.dontsHi : currentStage.dontsEn).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-rose-600 font-bold">✕</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* On-Site Verification Checklist */}
          <div className="bg-zinc-50 rounded-sm p-5 border border-zinc-200">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 text-[#18181B] font-bold text-xs uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-[#E67E22]" />
                <span>{isHi ? "साइट निरीक्षण चेकलिस्ट (Quality Inspection Points)" : "On-Site Quality Inspection Checklist"}</span>
              </div>
              <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">
                {isHi ? "साइट पर जांचने के लिए टिक करें" : "Tick to verify during inspection"}
              </span>
            </div>

            <div className="space-y-2">
              {(isHi ? currentStage.inspectionChecksHi : currentStage.inspectionChecksEn).map((check, idx) => {
                const key = `${currentStage.id}-chk-${idx}`;
                const isChecked = !!checkedItems[key];
                return (
                  <label
                    key={idx}
                    className={`flex items-start gap-3 p-3 rounded-sm border text-xs cursor-pointer transition-all ${
                      isChecked 
                        ? "bg-white border-[#E67E22] text-[#18181B] font-bold shadow-2xs" 
                        : "bg-white border-zinc-200 text-zinc-700 hover:bg-zinc-100"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleCheck(key)}
                      className="mt-0.5 rounded-sm accent-[#E67E22] w-4 h-4 cursor-pointer"
                    />
                    <span>{check}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Prev / Next Stage Navigation */}
          <div className="pt-4 border-t border-zinc-200 flex items-center justify-between">
            <button
              disabled={currentStageIndex === 0}
              onClick={() => setActiveStageId(CONSTRUCTION_STAGES[currentStageIndex - 1].id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-sm text-xs font-bold uppercase tracking-wider border transition-all ${
                currentStageIndex === 0
                  ? "opacity-40 cursor-not-allowed bg-zinc-100 text-zinc-400 border-zinc-200"
                  : "bg-white text-zinc-800 border-zinc-300 hover:bg-zinc-100"
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span>{isHi ? "पिछला चरण" : "Previous Stage"}</span>
            </button>

            <span className="text-xs font-mono font-bold text-zinc-500">
              0{currentStageIndex + 1} / 10
            </span>

            <button
              disabled={currentStageIndex === CONSTRUCTION_STAGES.length - 1}
              onClick={() => setActiveStageId(CONSTRUCTION_STAGES[currentStageIndex + 1].id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-sm text-xs font-black uppercase tracking-wider border transition-all ${
                currentStageIndex === CONSTRUCTION_STAGES.length - 1
                  ? "opacity-40 cursor-not-allowed bg-zinc-100 text-zinc-400 border-zinc-200"
                  : "bg-[#E67E22] text-white border-[#E67E22] hover:bg-[#d35400] shadow-sm"
              }`}
            >
              <span>{isHi ? "अगला चरण" : "Next Stage"}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
