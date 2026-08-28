import React, { useState } from "react";
import { Language, MaterialInfo } from "../types";
import { MATERIALS_GUIDE } from "../data/constructionData";
import { 
  PackageCheck, 
  FlaskConical, 
  ShieldAlert, 
  CheckCircle2, 
  FileText, 
  AlertTriangle,
  Award,
  Layers,
  Sparkles
} from "lucide-react";

interface MaterialGuideProps {
  language: Language;
}

export const MaterialGuide: React.FC<MaterialGuideProps> = ({ language }) => {
  const isHi = language === "hi";
  const [selectedMatId, setSelectedMatId] = useState<string>("mat-cement");
  const [activeTab, setActiveTab] = useState<"overview" | "tests" | "fraud">("overview");

  const currentMat = MATERIALS_GUIDE.find((m) => m.id === selectedMatId) || MATERIALS_GUIDE[0];

  return (
    <div className="space-y-6" id="materials-guide-container">
      
      {/* Header Banner */}
      <div className="bg-white rounded-sm p-6 border border-zinc-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#E67E22] mb-1">
            <PackageCheck className="w-4 h-4" />
            <span>{isHi ? "सामग्री चयन व गुणवत्ता मानक" : "Civil Materials Selection & Quality Hub"}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#18181B]">
            {isHi ? "सीमेंट, सरिया, रेत और ईंटों का सम्पूर्ण ज्ञान व साइट टेस्ट" : "Cement, Steel Rebar, Sand & Brick Quality Tests"}
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500 mt-1">
            {isHi 
              ? "सही ग्रेड का चुनाव, IS कोड्स, मौके पर 5-मिनट के फील्ड टेस्ट और सप्लायर की धांधली से बचने के नियम।" 
              : "Grade specifications, IS standards, 5-minute on-site testing protocols, and counterfeit detection."}
          </p>
        </div>
      </div>

      {/* Material Selector Horizontal Tabs */}
      <div className="flex flex-wrap gap-2">
        {MATERIALS_GUIDE.map((mat) => {
          const isSelected = mat.id === selectedMatId;
          return (
            <button
              key={mat.id}
              onClick={() => setSelectedMatId(mat.id)}
              className={`px-4 py-2 rounded-sm text-xs font-bold uppercase tracking-wider transition-all border ${
                isSelected
                  ? "bg-[#E67E22] text-white border-[#E67E22] shadow-sm"
                  : "bg-white text-zinc-700 border-zinc-200 hover:bg-zinc-50 hover:border-zinc-300"
              }`}
            >
              {isHi ? mat.nameHi : mat.nameEn}
            </button>
          );
        })}
      </div>

      {/* Main Material Detail Card */}
      <div className="bg-white rounded-sm border border-zinc-200 shadow-sm overflow-hidden">
        
        {/* Banner Header */}
        <div className="bg-[#18181B] text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-[#E67E22]">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#E67E22] font-mono">
              {currentMat.isStandardCode}
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-white mt-1">
              {isHi ? currentMat.nameHi : currentMat.nameEn}
            </h3>
            <p className="text-xs text-zinc-300 mt-1 font-mono">
              {isHi ? "अनुमानित बाजार भाव:" : "Current Price Index:"} <span className="text-[#E67E22] font-bold">{currentMat.priceRange}</span>
            </p>
          </div>

          {/* Sub Tab Switches */}
          <div className="flex items-center bg-zinc-800 p-1 rounded-sm border border-zinc-700">
            <button
              onClick={() => setActiveTab("overview")}
              className={`px-3 py-1.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === "overview" ? "bg-[#E67E22] text-white shadow-sm" : "text-zinc-300 hover:text-white"
              }`}
            >
              {isHi ? "ग्रेड व उपयोग" : "Grades & Usage"}
            </button>
            <button
              onClick={() => setActiveTab("tests")}
              className={`px-3 py-1.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === "tests" ? "bg-[#E67E22] text-white shadow-sm" : "text-zinc-300 hover:text-white"
              }`}
            >
              {isHi ? "क्वालिटी टेस्ट" : "Field Tests"}
            </button>
            <button
              onClick={() => setActiveTab("fraud")}
              className={`px-3 py-1.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === "fraud" ? "bg-[#E67E22] text-white shadow-sm" : "text-zinc-300 hover:text-white"
              }`}
            >
              {isHi ? "धांधली से बचाव" : "Fraud Prevention"}
            </button>
          </div>
        </div>

        {/* Tab 1: Grades & Usage */}
        {activeTab === "overview" && (
          <div className="p-6 sm:p-8 space-y-6">
            
            {/* Standard Grades */}
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 mb-3">
                {isHi ? "मानक ग्रेड्स (Standard BIS Grades)" : "Standard BIS Grades"}
              </h4>
              <div className="flex flex-wrap gap-2">
                {currentMat.standardGrades.map((grade, idx) => (
                  <span key={idx} className="px-3 py-1.5 bg-zinc-50 text-[#18181B] border border-zinc-200 rounded-sm text-xs font-mono font-bold">
                    {grade}
                  </span>
                ))}
              </div>
            </div>

            {/* Best Use Cases */}
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 mb-3">
                {isHi ? "किस काम के लिए कौन सा ग्रेड सबसे सही है?" : "Recommended Structural Applications"}
              </h4>
              <div className="space-y-2">
                {(isHi ? currentMat.bestUseCasesHi : currentMat.bestUseCasesEn).map((useCase, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3.5 rounded-sm bg-zinc-50 border border-zinc-200 text-xs sm:text-sm text-[#18181B]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{useCase}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Brands in India */}
            <div className="bg-zinc-50 rounded-sm p-4 border border-zinc-200">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 mb-2 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-[#E67E22]" />
                <span>{isHi ? "भारत के प्रमुख व भरोसेमंद ब्रांड्स (Top Trusted Brands)" : "Leading Trusted Brands"}</span>
              </h4>
              <div className="flex flex-wrap gap-2">
                {currentMat.topBrandsIndia.map((brand, idx) => (
                  <span key={idx} className="bg-white px-3 py-1 rounded-sm text-xs font-semibold text-[#18181B] border border-zinc-300 font-mono">
                    {brand}
                  </span>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* Tab 2: Field Quality Tests */}
        {activeTab === "tests" && (
          <div className="p-6 sm:p-8 space-y-6">
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 mb-1">
                {isHi ? "साइट पर 5-मिनट में करें ये गुणवत्ता परीक्षण (No Lab Required)" : "5-Minute On-Site Field Testing Protocols"}
              </h4>
              <p className="text-xs text-zinc-500 mb-4">
                {isHi ? "सामग्री डिलीवरी लेते समय खुद जांचें ताकि कमजोर माल से मकान का नुकसान न हो।" : "Perform these simple tests immediately upon site delivery before unloading."}
              </p>
            </div>

            <div className="space-y-4">
              {(isHi ? currentMat.qualityTestsHi : currentMat.qualityTestsEn).map((t, idx) => (
                <div key={idx} className="p-4 rounded-sm bg-zinc-50 border border-zinc-200 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-sm bg-[#E67E22] text-white font-mono font-bold text-xs flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <h5 className="font-black text-sm text-[#18181B]">
                      {t.testName}
                    </h5>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs pt-1">
                    <div className="bg-white p-3 rounded-sm border border-zinc-200">
                      <span className="font-bold text-zinc-400 uppercase text-[10px] tracking-wider block mb-1">
                        {isHi ? "विधि (Procedure)" : "Procedure"}
                      </span>
                      <span className="text-zinc-800 leading-relaxed">{t.procedure}</span>
                    </div>

                    <div className="bg-white p-3 rounded-sm border-l-4 border-emerald-600 border-y border-r border-zinc-200">
                      <span className="font-bold text-emerald-800 uppercase text-[10px] tracking-wider block mb-1">
                        {isHi ? "स्वीकार्य मानक (Standard / Pass Criteria)" : "Pass Criteria"}
                      </span>
                      <span className="text-emerald-950 font-semibold leading-relaxed">{t.acceptableStandard}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Fraud Prevention */}
        {activeTab === "fraud" && (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="bg-zinc-50 rounded-sm p-4 border-l-4 border-[#E67E22] border-y border-r border-zinc-200">
              <div className="flex items-center gap-2 text-[#18181B] font-bold text-sm mb-1">
                <AlertTriangle className="w-4 h-4 text-[#E67E22]" />
                <span>{isHi ? "सप्लायर्स की सामान्य धांधलियां और उनसे कैसे बचें?" : "Common Vendor Malpractices & Countermeasures"}</span>
              </div>
              <p className="text-xs text-zinc-600">
                {isHi 
                  ? "निर्माण सामग्री खरीदते समय सबसे ज्यादा धोखाधड़ी वजन, एक्सपायरी डेट और मिलावट में होती है।" 
                  : "Watch out for weight skimming, expired bags, moisture rigging, and counterfeit rebar."}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-4 rounded-sm bg-zinc-50 border-l-4 border-rose-600 border-y border-r border-zinc-200 space-y-1">
                <span className="font-bold text-rose-900 flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />
                  {isHi ? "1. एक्सपायर्ड / पुरानी सीमेंट बोरियां" : "1. Expired / Stale Cement Bags"}
                </span>
                <p className="text-zinc-600">
                  {isHi 
                    ? "सीमेंट बोरी पर वीक नंबर (जैसे W32 2026) लिखा होता है। 90 दिन (3 माह) से पुरानी बोरी कभी न लें क्योंकि उसकी ताकत 30% तक घट जाती है।" 
                    : "Always check week stamp on packaging (e.g. W32 2026). Reject bags older than 90 days as strength degrades by 30%."}
                </p>
              </div>

              <div className="p-4 rounded-sm bg-zinc-50 border-l-4 border-rose-600 border-y border-r border-zinc-200 space-y-1">
                <span className="font-bold text-rose-900 flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />
                  {isHi ? "2. सरिए के वजन में चोरी (Rebar Gauge Cheating)" : "2. Rebar Section Weight Skimming"}
                </span>
                <p className="text-zinc-600">
                  {isHi 
                    ? "लोकल रि-रोल्ड सरिया नामी ब्रांड्स से 15% हल्का होता है। 1 मीटर सरिया काटकर तोलें—12mm का वजन ~0.888 kg/m और 16mm का ~1.58 kg/m होना चाहिए।" 
                    : "Cut 1 meter rebar on-site and weigh: 12mm must be ~0.888 kg/m, 16mm must be ~1.58 kg/m per IS 1786."}
                </p>
              </div>

              <div className="p-4 rounded-sm bg-zinc-50 border-l-4 border-rose-600 border-y border-r border-zinc-200 space-y-1">
                <span className="font-bold text-rose-900 flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />
                  {isHi ? "3. रेत में पानी छिड़ककर वॉल्यूम बढ़ाना (Sand Bulking)" : "3. Sand Wet Bulking Deception"}
                </span>
                <p className="text-zinc-600">
                  {isHi 
                    ? "गीली रेत 15-25% फूल जाती है (Bulking)। ट्रॉली खाली करवाते समय बीच से सूखी रेत का स्तर नापें और सिल्ट (मिट्टी) टेस्ट करें।" 
                    : "Moisture increases sand apparent volume by 20% (bulking). Measure dry core volume and enforce max 6% silt limit."}
                </p>
              </div>

              <div className="p-4 rounded-sm bg-zinc-50 border-l-4 border-rose-600 border-y border-r border-zinc-200 space-y-1">
                <span className="font-bold text-rose-900 flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />
                  {isHi ? "4. ईंटों की काउंटिंग में हेराफेरी" : "4. Brick Loading Shortfalls"}
                </span>
                <p className="text-zinc-600">
                  {isHi 
                    ? "ट्रॉली में ईंटों को स्टैक (चट्टे) में लगवाकर लंबाई x चौड़ाई x ऊंचाई से सटीक गिनती करें। टूटी-फूटी (Jhama/Pila) ईंटों की कटौती करें।" 
                    : "Stack bricks in uniform piles upon delivery and compute volume mathematically rather than trusting driver tally."}
                </p>
              </div>
            </div>
          </div>
        )}

      </div>

    </div>
  );
};
