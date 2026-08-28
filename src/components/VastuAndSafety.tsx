import React, { useState } from "react";
import { Language } from "../types";
import { VASTU_GUIDELINES, SAFETY_CHECKLIST_GROUPS } from "../data/constructionData";
import { 
  Compass, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Check, 
  Sun, 
  Wind, 
  Flame, 
  Droplets,
  HardHat
} from "lucide-react";

interface VastuAndSafetyProps {
  language: Language;
}

export const VastuAndSafety: React.FC<VastuAndSafetyProps> = ({ language }) => {
  const isHi = language === "hi";
  const [activeSection, setActiveSection] = useState<"vastu" | "safety" | "stripping">("vastu");
  const [selectedVastuIdx, setSelectedVastuIdx] = useState<number>(0);
  const [completedSafetyIds, setCompletedSafetyIds] = useState<Record<string, boolean>>({});

  const toggleSafetyCheck = (id: string) => {
    setCompletedSafetyIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const selectedVastu = VASTU_GUIDELINES[selectedVastuIdx];

  // IS 456 Shuttering Stripping Schedule
  const strippingSchedule = [
    {
      structuralMemberHi: "कॉलम, दीवारें और बीम के वर्टिकल साइड्स",
      structuralMemberEn: "Vertical faces of Columns, Walls & Beams",
      is456Standard: "16 से 24 घंटे (16-24 Hours)",
      purposeHi: "कंक्रीट को चोट पहुंचाए बिना साइड सपोर्ट हटाना।"
    },
    {
      structuralMemberHi: "स्लैब की बॉटम शटरिंग (नीचे बल्लियां/प्रॉप्स लगाकर)",
      structuralMemberEn: "Slab soffit formwork (props left in position)",
      is456Standard: "3 दिन (3 Days)",
      purposeHi: "स्लैब सतह को हवा और तराई के लिए खोलना।"
    },
    {
      structuralMemberHi: "बीम की बॉटम शटरिंग (नीचे प्रॉप्स लगे रहने पर)",
      structuralMemberEn: "Beam soffit formwork (props left standing)",
      is456Standard: "7 दिन (7 Days)",
      purposeHi: "बीम के तल का आंशिक सपोर्ट।"
    },
    {
      structuralMemberHi: "स्लैब के नीचे के प्रॉप्स (स्पैन 4.5 मीटर तक)",
      structuralMemberEn: "Props to slab spanning up to 4.5m",
      is456Standard: "7 दिन (7 Days)",
      purposeHi: "स्लैब का स्वयं का लोड वहन करने की क्षमता।"
    },
    {
      structuralMemberHi: "स्लैब के नीचे के प्रॉप्स (स्पैन 4.5 मीटर से अधिक)",
      structuralMemberEn: "Props to slab spanning over 4.5m",
      is456Standard: "14 दिन (14 Days)",
      purposeHi: "लंबे स्पैन पर सैगिंग (झोल) से बचाव।"
    },
    {
      structuralMemberHi: "बीम और मेहराब के नीचे के प्रॉप्स (स्पैन 6 मीटर तक)",
      structuralMemberEn: "Props to beams & arches spanning up to 6m",
      is456Standard: "14 दिन (14 Days)",
      purposeHi: "फ्लेक्सुरल स्ट्रेंथ हासिल होने तक।"
    },
    {
      structuralMemberHi: "बीम और मेहराब के नीचे के प्रॉप्स (स्पैन 6 मीटर से अधिक)",
      structuralMemberEn: "Props to beams & arches spanning over 6m",
      is456Standard: "21 दिन (21 Days)",
      purposeHi: "पूर्ण डिजाइन लोड स्ट्रेंथ सुनिश्चित करना।"
    }
  ];

  return (
    <div className="space-y-6" id="vastu-safety-container">
      
      {/* Header */}
      <div className="bg-white rounded-sm p-6 border border-zinc-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#E67E22] mb-1">
            <Compass className="w-4 h-4" />
            <span>{isHi ? "वास्तु शास्त्र, मानक व साइट सुरक्षा" : "Vastu Architecture & Site Safety Standards"}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#18181B]">
            {isHi ? "वास्तु दिशाएं, शटरिंग हटाने की समय-सारणी व सुरक्षा नियम" : "Vastu Compass, Formwork Stripping Times & Safety"}
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500 mt-1">
            {isHi 
              ? "वैज्ञानिक वास्तुकला, कमरों की सही दिशाएं, IS 456 शटरिंग डिस्मेंटल टाइम और लेबर सेफ्टी चेकलिस्ट।" 
              : "Scientific spatial orientation, room zoning, IS 456 formwork removal timeline, and OSHA site safety."}
          </p>
        </div>

        {/* Section Switcher */}
        <div className="flex bg-zinc-100 p-1 rounded-sm border border-zinc-200">
          <button
            onClick={() => setActiveSection("vastu")}
            className={`px-3 py-1.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all ${
              activeSection === "vastu" ? "bg-[#E67E22] text-white shadow-sm" : "text-zinc-700 hover:bg-zinc-200"
            }`}
          >
            {isHi ? "🧭 वास्तु दिशाएं (Vastu)" : "🧭 Vastu Compass"}
          </button>
          <button
            onClick={() => setActiveSection("stripping")}
            className={`px-3 py-1.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all ${
              activeSection === "stripping" ? "bg-[#E67E22] text-white shadow-sm" : "text-zinc-700 hover:bg-zinc-200"
            }`}
          >
            {isHi ? "⏳ शटरिंग हटाने के दिन" : "⏳ Formwork Days"}
          </button>
          <button
            onClick={() => setActiveSection("safety")}
            className={`px-3 py-1.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all ${
              activeSection === "safety" ? "bg-[#E67E22] text-white shadow-sm" : "text-zinc-700 hover:bg-zinc-200"
            }`}
          >
            {isHi ? "🦺 साइट सुरक्षा (Safety)" : "🦺 Site Safety"}
          </button>
        </div>
      </div>

      {/* SECTION 1: VASTU COMPASS */}
      {activeSection === "vastu" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left: Rooms List */}
          <div className="lg:col-span-5 space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500 mb-2">
              {isHi ? "कमरे एवं प्रमुख हिस्से चुनें" : "Select Room / Zone"}
            </h3>
            {VASTU_GUIDELINES.map((item, idx) => {
              const isSelected = selectedVastuIdx === idx;
              return (
                <div
                  key={idx}
                  onClick={() => setSelectedVastuIdx(idx)}
                  className={`p-3.5 rounded-sm border transition-all cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? "bg-white border-l-4 border-[#E67E22] border-y border-r border-zinc-300 shadow-sm"
                      : "bg-white border-zinc-200 hover:bg-zinc-50 hover:border-zinc-300"
                  }`}
                >
                  <div>
                    <h4 className="font-bold text-xs sm:text-sm text-[#18181B]">
                      {isHi ? item.roomHi : item.roomEn}
                    </h4>
                    <span className="text-[11px] font-mono font-bold text-[#E67E22]">
                      {item.idealDirection}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono font-bold bg-zinc-100 text-zinc-700 px-2 py-0.5 rounded-sm border border-zinc-200">
                    {item.score}%
                  </span>
                </div>
              );
            })}
          </div>

          {/* Right: Detailed Vastu & Scientific Analysis */}
          <div className="lg:col-span-7 bg-white rounded-sm p-6 sm:p-7 border border-zinc-200 shadow-sm space-y-6">
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#E67E22] bg-orange-50 px-2.5 py-0.5 rounded-sm border border-orange-200">
                  {isHi ? "आदर्श वास्तु व वैज्ञानिक दिशा" : "Ideal Cardinal Alignment"}
                </span>
                <span className="text-xs font-mono font-bold text-emerald-700">
                  {selectedVastu.score}% {isHi ? "सकारात्मकता स्कोर" : "Positivity Score"}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-[#18181B]">
                {isHi ? selectedVastu.roomHi : selectedVastu.roomEn}
              </h3>
              <div className="mt-2 inline-block px-3.5 py-1.5 rounded-sm bg-[#18181B] text-[#E67E22] font-bold text-xs font-mono">
                {selectedVastu.idealDirection}
              </div>
            </div>

            {/* Scientific & Traditional Reason */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500 mb-2 flex items-center gap-1.5">
                <Sun className="w-3.5 h-3.5 text-[#E67E22]" />
                <span>{isHi ? "वैज्ञानिक एवं वास्तु कारण (Scientific Rationale)" : "Scientific Rationale"}</span>
              </h4>
              <p className="text-xs sm:text-sm text-zinc-800 leading-relaxed bg-zinc-50 p-4 rounded-sm border border-zinc-200">
                {isHi ? selectedVastu.reasonHi : selectedVastu.reasonEn}
              </p>
            </div>

            {/* Precautions / Avoidances */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500 mb-2 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                <span>{isHi ? "जरूरी सावधानियां (What to Avoid)" : "Key Precautions"}</span>
              </h4>
              <p className="text-xs sm:text-sm text-rose-950 leading-relaxed bg-rose-50 p-4 rounded-sm border border-rose-200 font-semibold">
                {isHi ? selectedVastu.precautionsHi : selectedVastu.precautionsEn}
              </p>
            </div>

            {/* 8 Cardinal Directions Quick Guide */}
            <div className="bg-zinc-50 rounded-sm p-4 border border-zinc-200 text-xs">
              <span className="font-bold uppercase tracking-wider text-zinc-700 block mb-2">
                {isHi ? "8 दिशाओं के मुख्य तत्व:" : "8 Cardinal Direction Elements:"}
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                <div className="p-2.5 rounded-sm bg-white border border-zinc-200">
                  <span className="font-bold text-blue-700">ईशान (NE):</span> जल तत्व (पूजा/बोरवेल)
                </div>
                <div className="p-2.5 rounded-sm bg-white border border-zinc-200">
                  <span className="font-bold text-amber-700">आग्नेय (SE):</span> अग्नि तत्व (रसोई)
                </div>
                <div className="p-2.5 rounded-sm bg-white border border-zinc-200">
                  <span className="font-bold text-emerald-700">नैऋत्य (SW):</span> पृथ्वी तत्व (मास्टर बेडरूम)
                </div>
                <div className="p-2.5 rounded-sm bg-white border border-zinc-200">
                  <span className="font-bold text-indigo-700">वायव्य (NW):</span> वायु तत्व (गेस्ट रूम/टॉयलेट)
                </div>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* SECTION 2: FORMWORK STRIPPING TIMELINE */}
      {activeSection === "stripping" && (
        <div className="bg-white rounded-sm p-6 sm:p-8 border border-zinc-200 shadow-sm space-y-6">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-[#E67E22]" />
            <div>
              <h3 className="text-lg font-black text-[#18181B]">
                {isHi ? "IS 456:2000 शटरिंग हटाने का अनिवार्य समय (Stripping Period)" : "IS 456 Minimum Formwork Stripping Schedule"}
              </h3>
              <p className="text-xs text-zinc-500 mt-0.5">
                {isHi 
                  ? "शटरिंग समय से पहले हटाने से छत लटक जाती है (Sagging) और दरारें आ जाती हैं।" 
                  : "Premature formwork stripping causes excessive deflection and micro-cracking."}
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#18181B] text-white font-bold uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="p-3.5">{isHi ? "स्ट्रक्चरल हिस्सा (Structural Member)" : "Structural Element"}</th>
                  <th className="p-3.5">{isHi ? "IS 456 न्यूनतम अवधि" : "Minimum Stripping Time"}</th>
                  <th className="p-3.5">{isHi ? "सुरक्षा उद्देश्य" : "Safety Purpose"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {strippingSchedule.map((item, idx) => (
                  <tr key={idx} className="hover:bg-zinc-50">
                    <td className="p-3.5 font-bold text-zinc-900">
                      {isHi ? item.structuralMemberHi : item.structuralMemberEn}
                    </td>
                    <td className="p-3.5">
                      <span className="inline-block px-3 py-1 rounded-sm bg-orange-100 text-orange-950 font-bold text-xs font-mono border border-orange-200">
                        {item.is456Standard}
                      </span>
                    </td>
                    <td className="p-3.5 text-zinc-600">
                      {item.purposeHi}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-orange-50 p-4 rounded-sm border-l-4 border-[#E67E22] border-y border-r border-orange-200 text-xs text-zinc-800 space-y-1">
            <span className="font-bold uppercase tracking-wider text-orange-950">{isHi ? "विशेष ध्यान दें (OPC vs PPC):" : "Important Note (OPC vs PPC):"}</span>
            <p>
              {isHi 
                ? "यदि पोर्टलैंड पोज़ोलाना सीमेंट (PPC) का इस्तेमाल किया गया है, तो सर्दियों के मौसम में उपरोक्त दिनों में 2 से 3 अतिरिक्त दिन जोड़कर ही प्रॉप्स हटाएं।" 
                : "When using PPC cement or in cold winter weather, extend the props retention period by 2-3 additional days."}
            </p>
          </div>
        </div>
      )}

      {/* SECTION 3: SITE SAFETY & OSHA PROTOCOLS */}
      {activeSection === "safety" && (
        <div className="space-y-6">
          {SAFETY_CHECKLIST_GROUPS.map((group, gIdx) => (
            <div key={gIdx} className="bg-white rounded-sm p-6 border border-zinc-200 shadow-sm space-y-4">
              <div className="flex items-center gap-2">
                <HardHat className="w-5 h-5 text-[#E67E22]" />
                <h3 className="font-black text-sm sm:text-base text-[#18181B]">
                  {isHi ? group.categoryHi : group.categoryEn}
                </h3>
              </div>

              <div className="space-y-2">
                {group.items.map((item) => {
                  const isDone = !!completedSafetyIds[item.id];
                  return (
                    <div
                      key={item.id}
                      onClick={() => toggleSafetyCheck(item.id)}
                      className={`p-3.5 rounded-sm border text-xs cursor-pointer transition-all flex items-center justify-between ${
                        isDone
                          ? "bg-emerald-50 border-emerald-300 text-emerald-950 font-semibold"
                          : "bg-zinc-50 border-zinc-200 text-zinc-800 hover:bg-zinc-100"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-sm flex items-center justify-center border ${
                          isDone ? "bg-emerald-600 text-white border-emerald-700" : "bg-white border-zinc-300"
                        }`}>
                          {isDone && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                        <span>{isHi ? item.titleHi : item.titleEn}</span>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded-sm uppercase ${
                          item.importance === "critical" ? "bg-rose-100 text-rose-800 border border-rose-200" : "bg-orange-100 text-orange-900 border border-orange-200"
                        }`}>
                          {item.importance}
                        </span>
                        <span className="text-[10px] font-mono text-zinc-400">
                          {item.isStandard}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
