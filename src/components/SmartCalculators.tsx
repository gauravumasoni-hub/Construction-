import React, { useState } from "react";
import { Language } from "../types";
import { 
  calculateHouseEstimate, 
  calculateConcreteMix, 
  calculateSteelWeight, 
  calculateBrickwork,
  QualityGrade 
} from "../data/calculatorUtils";
import { 
  Calculator, 
  Layers, 
  Zap, 
  DollarSign, 
  Clock, 
  Bot, 
  Plus, 
  Trash2, 
  Check, 
  TrendingUp,
  Sparkles,
  Download
} from "lucide-react";
import confetti from "canvas-confetti";

interface SmartCalculatorsProps {
  language: Language;
}

export const SmartCalculators: React.FC<SmartCalculatorsProps> = ({ language }) => {
  const isHi = language === "hi";
  const [activeCalc, setActiveCalc] = useState<"house" | "concrete" | "steel" | "brickwork">("house");

  // 1. House Estimator State
  const [plotArea, setPlotArea] = useState<number>(1200);
  const [builtUpArea, setBuiltUpArea] = useState<number>(1000);
  const [floors, setFloors] = useState<number>(1);
  const [quality, setQuality] = useState<QualityGrade>("standard");
  const [useAAC, setUseAAC] = useState<boolean>(false);
  const [aiAdvice, setAiAdvice] = useState<string>("");
  const [isAiLoading, setIsAiLoading] = useState<boolean>(false);

  // 2. Concrete Mix State
  const [concreteVol, setConcreteVol] = useState<number>(100);
  const [concreteUnit, setConcreteUnit] = useState<"cft" | "m3">("cft");
  const [concreteGrade, setConcreteGrade] = useState<"M10" | "M15" | "M20" | "M25">("M20");

  // 3. Steel Rebar State
  const [rebarRows, setRebarRows] = useState([
    { id: 1, diameterMm: 12, lengthMeters: 12, piecesCount: 40 },
    { id: 2, diameterMm: 16, lengthMeters: 12, piecesCount: 20 },
    { id: 3, diameterMm: 8, lengthMeters: 12, piecesCount: 50 },
  ]);

  // 4. Brickwork State
  const [wallLength, setWallLength] = useState<number>(30);
  const [wallHeight, setWallHeight] = useState<number>(10);
  const [wallThickness, setWallThickness] = useState<4.5 | 9>(9);
  const [deductions, setDeductions] = useState<number>(42); // 1 door + 1 window
  const [brickType, setBrickType] = useState<"red-brick" | "aac-block" | "fly-ash">("red-brick");

  // Results calculation
  const houseResult = calculateHouseEstimate({
    builtUpArea,
    floors,
    quality,
    useAAC
  });

  const concreteResult = calculateConcreteMix(concreteVol, concreteUnit, concreteGrade);
  const steelResult = calculateSteelWeight(rebarRows);
  const brickResult = calculateBrickwork({
    lengthFeet: wallLength,
    heightFeet: wallHeight,
    thicknessInch: wallThickness,
    deductionsSqFt: deductions,
    unitType: brickType
  });

  const handleAskAiEstimation = async () => {
    setIsAiLoading(true);
    setAiAdvice("");
    try {
      const response = await fetch("/api/construction-ai/estimate-advice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plotArea,
          builtUpArea: builtUpArea * floors,
          floors,
          qualityTier: quality,
          language
        })
      });
      const data = await response.json();
      if (data.success && data.advice) {
        setAiAdvice(data.advice);
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
      } else {
        setAiAdvice("तकनीकी कारणों से सुझाव नहीं मिल सका। कृपया पुनः प्रयास करें।");
      }
    } catch (e: any) {
      setAiAdvice("नेटवर्क त्रुटि। कृपया बाद में प्रयास करें।");
    } finally {
      setIsAiLoading(false);
    }
  };

  const addRebarRow = () => {
    setRebarRows([...rebarRows, { id: Date.now(), diameterMm: 10, lengthMeters: 12, piecesCount: 10 }]);
  };

  const removeRebarRow = (id: number) => {
    if (rebarRows.length > 1) {
      setRebarRows(rebarRows.filter((r) => r.id !== id));
    }
  };

  const updateRebarRow = (id: number, field: string, value: number) => {
    setRebarRows(rebarRows.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
  };

  return (
    <div className="space-y-6" id="smart-calculators-container">
      
      {/* Header */}
      <div className="bg-white rounded-sm p-6 border border-zinc-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#E67E22] mb-1">
            <Calculator className="w-4 h-4" />
            <span>{isHi ? "सटीक निर्माण कैलकुलेटर व मात्रा अनुमान" : "Civil Quantity & Cost Estimation Engine"}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#18181B]">
            {isHi ? "स्मार्ट निर्माण लागत, कंक्रीट मिक्स व सरिया कैलकुलेटर" : "Smart Cost, Concrete Mix & Rebar Calculators"}
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500 mt-1">
            {isHi 
              ? "BIS मानकों और थम्ब-रूल्स के आधार पर सीमेंट बैग, सरिया टन, कंक्रीट मिक्स व दीवार चिनाई का सटीक हिसाब।" 
              : "Standard thumb-rules and BIS specifications for house cost, RCC mix designs, and steel cut weights."}
          </p>
        </div>

        {/* Sub-Calculator Switcher */}
        <div className="flex flex-wrap gap-1.5 bg-zinc-100 p-1 rounded-sm border border-zinc-200">
          <button
            onClick={() => setActiveCalc("house")}
            className={`px-3 py-1.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all ${
              activeCalc === "house" ? "bg-[#E67E22] text-white shadow-sm" : "text-zinc-700 hover:bg-zinc-200"
            }`}
          >
            {isHi ? "🏠 सम्पूर्ण मकान लागत" : "🏠 House Cost"}
          </button>
          <button
            onClick={() => setActiveCalc("concrete")}
            className={`px-3 py-1.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all ${
              activeCalc === "concrete" ? "bg-[#E67E22] text-white shadow-sm" : "text-zinc-700 hover:bg-zinc-200"
            }`}
          >
            {isHi ? "🧱 कंक्रीट मिक्स (M20/M25)" : "🧱 Concrete Mix"}
          </button>
          <button
            onClick={() => setActiveCalc("steel")}
            className={`px-3 py-1.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all ${
              activeCalc === "steel" ? "bg-[#E67E22] text-white shadow-sm" : "text-zinc-700 hover:bg-zinc-200"
            }`}
          >
            {isHi ? "⚙️ सरिया वजन व खर्च" : "⚙️ Steel Weight"}
          </button>
          <button
            onClick={() => setActiveCalc("brickwork")}
            className={`px-3 py-1.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all ${
              activeCalc === "brickwork" ? "bg-[#E67E22] text-white shadow-sm" : "text-zinc-700 hover:bg-zinc-200"
            }`}
          >
            {isHi ? "🧱 दीवार व ईंटें" : "🧱 Brickwork"}
          </button>
        </div>
      </div>

      {/* 1. HOUSE ESTIMATOR */}
      {activeCalc === "house" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Inputs Panel (5 cols) */}
          <div className="lg:col-span-5 bg-white rounded-sm p-6 border border-zinc-200 shadow-sm space-y-5">
            <h3 className="font-black text-sm uppercase tracking-wider text-[#18181B] border-b border-zinc-100 pb-3 flex items-center justify-between">
              <span>{isHi ? "मकान का विवरण दर्ज करें" : "Project Parameters"}</span>
              <span className="text-[10px] font-mono font-bold text-zinc-600 bg-zinc-100 px-2 py-0.5 rounded-sm border border-zinc-200">
                2026 RATES
              </span>
            </h3>

            {/* Built-Up Area */}
            <div>
              <div className="flex justify-between text-xs font-semibold text-zinc-700 mb-1.5">
                <span>{isHi ? "प्रति मंजिल कवर्ड एरिया (Built-up Area / Floor)" : "Built-Up Area Per Floor"}</span>
                <span className="font-mono font-bold text-[#E67E22]">{builtUpArea} sq.ft</span>
              </div>
              <input
                type="range"
                min="300"
                max="5000"
                step="50"
                value={builtUpArea}
                onChange={(e) => setBuiltUpArea(Number(e.target.value))}
                className="w-full accent-[#E67E22] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-zinc-400 mt-1">
                <span>300 sq.ft</span>
                <span>2,500 sq.ft</span>
                <span>5,000 sq.ft</span>
              </div>
            </div>

            {/* Number of Floors */}
            <div>
              <label className="text-xs font-semibold text-zinc-700 block mb-1.5">
                {isHi ? "मंजिलों की संख्या (Number of Floors)" : "Floors (Levels)"}
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[1, 2, 3, 4].map((f) => (
                  <button
                    key={f}
                    onClick={() => setFloors(f)}
                    className={`py-2 rounded-sm text-xs font-bold uppercase tracking-wider transition-all border ${
                      floors === f
                        ? "bg-[#E67E22] text-white border-[#E67E22] shadow-sm"
                        : "bg-zinc-50 text-zinc-700 border-zinc-200 hover:bg-zinc-100"
                    }`}
                  >
                    {f === 1 ? (isHi ? "G (1 Floor)" : "G (1 Level)") : `G + ${f - 1}`}
                  </button>
                ))}
              </div>
            </div>

            {/* Construction Quality Grade */}
            <div>
              <label className="text-xs font-semibold text-zinc-700 block mb-1.5">
                {isHi ? "निर्माण गुणवत्ता श्रेणी (Quality Tier)" : "Construction Quality"}
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: "budget", nameHi: "बजट (₹1,450/sqft)", nameEn: "Budget (₹1,450/sqft)" },
                  { id: "standard", nameHi: "स्टैंडर्ड (₹1,850/sqft)", nameEn: "Standard (₹1,850/sqft)" },
                  { id: "premium", nameHi: "प्रीमियम (₹2,450/sqft)", nameEn: "Premium (₹2,450/sqft)" },
                  { id: "luxury", nameHi: "लक्जरी (₹3,400/sqft)", nameEn: "Luxury (₹3,400/sqft)" },
                ].map((q) => (
                  <button
                    key={q.id}
                    onClick={() => setQuality(q.id as QualityGrade)}
                    className={`p-2.5 rounded-sm text-xs font-bold text-left transition-all border ${
                      quality === q.id
                        ? "bg-white text-[#18181B] border-l-4 border-[#E67E22] border-y border-r border-zinc-300 shadow-sm"
                        : "bg-zinc-50 text-zinc-700 border-zinc-200 hover:bg-zinc-100"
                    }`}
                  >
                    {isHi ? q.nameHi : q.nameEn}
                  </button>
                ))}
              </div>
            </div>

            {/* AAC Block Toggle */}
            <label className="flex items-center gap-3 p-3 rounded-sm bg-zinc-50 border border-zinc-200 cursor-pointer text-xs">
              <input
                type="checkbox"
                checked={useAAC}
                onChange={(e) => setUseAAC(e.target.checked)}
                className="rounded text-[#E67E22] focus:ring-[#E67E22] w-4 h-4 accent-[#E67E22]"
              />
              <div>
                <div className="font-bold text-zinc-900">
                  {isHi ? "AAC ब्लॉक्स का उपयोग करें (4% बचत)" : "Use AAC Lightweight Blocks (4% Saving)"}
                </div>
                <div className="text-[11px] text-zinc-500">
                  {isHi ? "लाल ईंटों की जगह हल्के और तापरोधी AAC ब्लॉक" : "Thermal insulation and faster construction"}
                </div>
              </div>
            </label>

            {/* AI Advisor Button */}
            <button
              onClick={handleAskAiEstimation}
              disabled={isAiLoading}
              className="w-full py-2.5 rounded-sm bg-[#E67E22] hover:bg-[#d35400] text-white font-bold text-xs uppercase tracking-wider shadow-sm flex items-center justify-center gap-2 transition-all"
            >
              <Bot className="w-4 h-4" />
              <span>
                {isAiLoading 
                  ? (isHi ? "AI विश्लेषण हो रहा है..." : "Analyzing with AI...") 
                  : (isHi ? "AI से लागत बचत के नुस्खे लें" : "Get AI Cost Optimization Tips")}
              </span>
            </button>
          </div>

          {/* Results Summary & Breakdown (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Top Cost Hero Card */}
            <div className="bg-[#18181B] text-white rounded-sm p-6 sm:p-7 border-2 border-zinc-800 shadow-md">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-800 pb-4">
                <div>
                  <span className="text-xs text-[#E67E22] font-mono font-bold uppercase tracking-wider">
                    {isHi ? `कुल निर्मित क्षेत्रफल: ${builtUpArea * floors} वर्ग फीट` : `Total Built Area: ${builtUpArea * floors} sq.ft`}
                  </span>
                  <div className="text-3xl sm:text-4xl font-black text-white mt-1 font-mono">
                    ₹{houseResult.totalEstimatedCost.toLocaleString("en-IN")}
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <div className="text-[10px] uppercase tracking-wider text-zinc-400">{isHi ? "दर प्रति वर्ग फीट" : "Rate Per Sq.Ft"}</div>
                  <div className="text-xl font-bold text-emerald-400 font-mono">
                    ₹{houseResult.costPerSqFt} <span className="text-xs text-zinc-400 font-normal">/ sq.ft</span>
                  </div>
                  <div className="text-[11px] text-[#E67E22] mt-0.5 font-mono">
                    {isHi ? `समय: ~${houseResult.timelineMonths}` : `Timeline: ~${houseResult.timelineMonths}`}
                  </div>
                </div>
              </div>

              {/* Quick Split: Labor vs Materials */}
              <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                <div className="bg-zinc-900 p-3 rounded-sm border border-zinc-800">
                  <div className="text-zinc-400 text-[10px] uppercase tracking-wider">{isHi ? "सामग्री खर्च (Materials ~71%)" : "Materials (~71%)"}</div>
                  <div className="text-base font-bold text-white mt-0.5 font-mono">
                    ₹{(houseResult.totalEstimatedCost - houseResult.laborCost).toLocaleString("en-IN")}
                  </div>
                </div>
                <div className="bg-zinc-900 p-3 rounded-sm border border-zinc-800">
                  <div className="text-zinc-400 text-[10px] uppercase tracking-wider">{isHi ? `लेबर खर्च (${houseResult.laborPercentage}%)` : `Labor Cost (${houseResult.laborPercentage}%)`}</div>
                  <div className="text-base font-bold text-[#E67E22] mt-0.5 font-mono">
                    ₹{houseResult.laborCost.toLocaleString("en-IN")}
                  </div>
                </div>
              </div>
            </div>

            {/* Detailed Materials Breakdown */}
            <div className="bg-white rounded-sm p-6 border border-zinc-200 shadow-sm space-y-4">
              <h4 className="font-black text-xs uppercase tracking-[0.2em] text-[#18181B]">
                {isHi ? "सामग्री मात्रा एवं बजट विभाजन (Bill of Quantities)" : "Material Quantities & Budget Distribution"}
              </h4>

              <div className="space-y-3">
                {houseResult.materials.map((m, idx) => (
                  <div key={idx} className="p-3 rounded-sm bg-zinc-50 border border-zinc-200 text-xs">
                    <div className="flex items-center justify-between font-bold text-[#18181B] mb-1">
                      <span>{isHi ? m.nameHi : m.nameEn}</span>
                      <span className="font-mono text-zinc-900">₹{m.estimatedCost.toLocaleString("en-IN")}</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-zinc-500 mb-1.5">
                      <span>{isHi ? "अनुमानित मात्रा:" : "Required Qty:"} <strong className="text-emerald-700 font-mono">{m.quantity} {m.unit}</strong></span>
                      <span className="font-mono">{m.percentageOfBudget}% of budget</span>
                    </div>
                    {/* Progress Bar */}
                    <div className="w-full h-1.5 bg-zinc-200 rounded-sm overflow-hidden">
                      <div 
                        className="h-full bg-[#E67E22]" 
                        style={{ width: `${Math.min(100, m.percentageOfBudget * 3.5)}%` }} 
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Advisor Response Box */}
            {aiAdvice && (
              <div className="bg-zinc-50 rounded-sm p-6 border-l-4 border-[#E67E22] border-y border-r border-zinc-200 shadow-sm space-y-3">
                <div className="flex items-center gap-2 text-[#18181B] font-bold text-sm">
                  <Bot className="w-4 h-4 text-[#E67E22]" />
                  <span>{isHi ? "AI निर्माण गुरु - लागत बचत व तकनीकी सलाह" : "AI Chief Estimator - Cost Saving Recommendations"}</span>
                </div>
                <div className="text-xs sm:text-sm text-zinc-800 leading-relaxed whitespace-pre-line bg-white p-4 rounded-sm border border-zinc-200">
                  {aiAdvice}
                </div>
              </div>
            )}

          </div>

        </div>
      )}

      {/* 2. CONCRETE MIX CALCULATOR */}
      {activeCalc === "concrete" && (
        <div className="bg-white rounded-sm p-6 sm:p-8 border border-zinc-200 shadow-sm space-y-6">
          <div>
            <h3 className="text-lg font-black text-[#18181B]">
              {isHi ? "कंक्रीट मिक्स प्रोपोर्शन कैलकुलेटर (IS 10262 / IS 456)" : "Concrete Mix Design Ratio Calculator"}
            </h3>
            <p className="text-xs text-zinc-500 mt-1">
              {isHi ? "कंक्रीट ढलाई में 54% ड्राई वॉल्यूम फैक्टर (1.54) के अनुसार सीमेंट, रेत, गिट्टी व पानी की सटीक मात्रा।" : "Accurate dry volume conversion (1.54 multiplier) for cement bags, sand, aggregates & water."}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-semibold text-zinc-700 block mb-1">
                {isHi ? "कंक्रीट का आयतन (Volume)" : "Wet Concrete Volume"}
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  min="1"
                  value={concreteVol}
                  onChange={(e) => setConcreteVol(Math.max(1, Number(e.target.value)))}
                  className="w-full px-3 py-2 rounded-sm bg-zinc-50 border border-zinc-300 text-xs font-bold text-zinc-900 focus:outline-none focus:border-[#E67E22]"
                />
                <select
                  value={concreteUnit}
                  onChange={(e) => setConcreteUnit(e.target.value as "cft" | "m3")}
                  className="px-3 py-2 rounded-sm bg-zinc-100 border border-zinc-300 text-xs font-bold text-zinc-800"
                >
                  <option value="cft">cft (घन फीट)</option>
                  <option value="m3">m³ (घन मीटर)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-zinc-700 block mb-1">
                {isHi ? "कंक्रीट ग्रेड (Mix Grade)" : "Concrete Grade"}
              </label>
              <select
                value={concreteGrade}
                onChange={(e) => setConcreteGrade(e.target.value as any)}
                className="w-full px-3 py-2 rounded-sm bg-zinc-50 border border-zinc-300 text-xs font-bold text-zinc-900"
              >
                <option value="M10">M10 (1:3:6) - PCC / फ्लोरिंग बेस</option>
                <option value="M15">M15 (1:2:4) - प्लेन कंक्रीट</option>
                <option value="M20">M20 (1:1.5:3) - सामान्य छत व बीम</option>
                <option value="M25">M25 (1:1:2) - हैवी कॉलम व फुटिंग</option>
              </select>
            </div>

            <div className="bg-zinc-50 p-3 rounded-sm border-l-4 border-[#E67E22] border-y border-r border-zinc-200 flex flex-col justify-center">
              <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">
                {isHi ? "अनुपात (Cement : Sand : Agg)" : "Nominal Ratio"}
              </span>
              <span className="text-xs font-mono font-bold text-zinc-900 mt-0.5">
                {concreteResult.nominalRatio}
              </span>
            </div>
          </div>

          {/* Concrete Results Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-sm bg-[#18181B] text-white border border-zinc-800 text-center">
              <div className="text-xs text-[#E67E22] font-semibold">{isHi ? "सीमेंट (Cement)" : "Cement"}</div>
              <div className="text-2xl font-black text-white mt-1 font-mono">{concreteResult.cementBags}</div>
              <div className="text-[11px] text-zinc-400 mt-0.5">{isHi ? "बैग (50 kg)" : "Bags (~" + concreteResult.cementKg + " kg)"}</div>
            </div>

            <div className="p-4 rounded-sm bg-zinc-50 border border-zinc-200 text-center">
              <div className="text-xs text-zinc-600 font-semibold">{isHi ? "रेत / एम-सैंड" : "Sand / M-Sand"}</div>
              <div className="text-2xl font-black text-zinc-900 mt-1 font-mono">{concreteResult.sandCft}</div>
              <div className="text-[11px] text-zinc-500 mt-0.5">cft (~{concreteResult.sandTons} Tons)</div>
            </div>

            <div className="p-4 rounded-sm bg-zinc-50 border border-zinc-200 text-center">
              <div className="text-xs text-zinc-600 font-semibold">{isHi ? "गिट्टी (Aggregate 20mm)" : "Aggregate"}</div>
              <div className="text-2xl font-black text-zinc-900 mt-1 font-mono">{concreteResult.aggregateCft}</div>
              <div className="text-[11px] text-zinc-500 mt-0.5">cft (~{concreteResult.aggregateTons} Tons)</div>
            </div>

            <div className="p-4 rounded-sm bg-zinc-50 border-l-4 border-emerald-600 border-y border-r border-zinc-200 text-center">
              <div className="text-xs text-emerald-800 font-semibold">{isHi ? "पानी (Water W/C)" : "Water"}</div>
              <div className="text-2xl font-black text-emerald-950 mt-1 font-mono">{concreteResult.waterLitres}</div>
              <div className="text-[11px] text-emerald-700 mt-0.5">{isHi ? "लीटर (W/C ~0.50)" : "Litres"}</div>
            </div>
          </div>
        </div>
      )}

      {/* 3. STEEL REBAR CALCULATOR */}
      {activeCalc === "steel" && (
        <div className="bg-white rounded-sm p-6 sm:p-8 border border-zinc-200 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-black text-[#18181B]">
                {isHi ? "सरिया वजन व कटिंग लिस्ट कैलकुलेटर (Formula: D²/162.2)" : "TMT Steel Rebar Weight & Cutting Schedule"}
              </h3>
              <p className="text-xs text-zinc-500 mt-0.5">
                {isHi ? "विभिन्न डाया (8mm, 10mm, 12mm, 16mm, 20mm) के सरियों का कुल वजन और अनुमानित बजट।" : "Accurate section weight per meter based on standard IS 1786 formula."}
              </p>
            </div>

            <button
              onClick={addRebarRow}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-[#E67E22] hover:bg-[#d35400] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-sm self-start sm:self-auto"
            >
              <Plus className="w-4 h-4" />
              <span>{isHi ? "नया सरिया साइज जोड़ें" : "Add Diameter"}</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-zinc-100 text-zinc-700 font-bold uppercase text-[10px] tracking-wider border-b border-zinc-200">
                <tr>
                  <th className="p-3">{isHi ? "डाया (Diameter)" : "Diameter"}</th>
                  <th className="p-3">{isHi ? "लंबाई (Length / Bar)" : "Length / Bar"}</th>
                  <th className="p-3">{isHi ? "नग (Pieces)" : "Pcs"}</th>
                  <th className="p-3">{isHi ? "वजन/मीटर" : "Kg / Meter"}</th>
                  <th className="p-3">{isHi ? "कुल वजन (Kg)" : "Total Kg"}</th>
                  <th className="p-3 text-center">{isHi ? "हटाएं" : "Action"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {steelResult.items.map((item, idx) => (
                  <tr key={idx} className="hover:bg-zinc-50">
                    <td className="p-3">
                      <select
                        value={item.diameterMm}
                        onChange={(e) => updateRebarRow(rebarRows[idx].id, "diameterMm", Number(e.target.value))}
                        className="p-1.5 rounded-sm bg-white border border-zinc-300 font-bold text-zinc-900"
                      >
                        {[8, 10, 12, 16, 20, 25, 32].map((d) => (
                          <option key={d} value={d}>{d} mm</option>
                        ))}
                      </select>
                    </td>
                    <td className="p-3">
                      <input
                        type="number"
                        min="1"
                        value={item.lengthMeters}
                        onChange={(e) => updateRebarRow(rebarRows[idx].id, "lengthMeters", Number(e.target.value))}
                        className="w-20 p-1.5 rounded-sm bg-white border border-zinc-300 font-bold text-zinc-900"
                      /> m
                    </td>
                    <td className="p-3">
                      <input
                        type="number"
                        min="1"
                        value={item.piecesCount}
                        onChange={(e) => updateRebarRow(rebarRows[idx].id, "piecesCount", Number(e.target.value))}
                        className="w-20 p-1.5 rounded-sm bg-white border border-zinc-300 font-bold text-zinc-900"
                      />
                    </td>
                    <td className="p-3 text-zinc-600 font-mono">
                      {item.weightPerMeter} kg/m
                    </td>
                    <td className="p-3 font-bold font-mono text-emerald-800">
                      {item.totalWeightKg} kg
                    </td>
                    <td className="p-3 text-center">
                      <button
                        onClick={() => removeRebarRow(rebarRows[idx].id)}
                        className="p-1 text-zinc-400 hover:text-rose-600 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Steel Grand Summary Banner */}
          <div className="bg-[#18181B] text-white rounded-sm p-5 border-2 border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs text-zinc-400 uppercase tracking-wider">{isHi ? "कुल सरिया वजन (Total Rebar Weight)" : "Total Steel Weight"}</div>
              <div className="text-2xl sm:text-3xl font-black text-white font-mono mt-0.5">
                {steelResult.totalKg.toLocaleString("en-IN")} kg{" "}
                <span className="text-[#E67E22] text-lg font-bold">({steelResult.totalTonnes} MT / टन)</span>
              </div>
            </div>

            <div className="text-left sm:text-right">
              <div className="text-xs text-zinc-400 uppercase tracking-wider">{isHi ? "अनुमानित लागत (@₹62/kg)" : "Estimated Budget (@₹62/kg)"}</div>
              <div className="text-2xl font-bold font-mono text-emerald-400">
                ₹{steelResult.estimatedCost.toLocaleString("en-IN")}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. BRICKWORK CALCULATOR */}
      {activeCalc === "brickwork" && (
        <div className="bg-white rounded-sm p-6 sm:p-8 border border-zinc-200 shadow-sm space-y-6">
          <div>
            <h3 className="text-lg font-black text-[#18181B]">
              {isHi ? "दीवार चिनाई, ईंटें एवं मसाला कैलकुलेटर" : "Masonry Wall, Brick Units & Mortar Estimator"}
            </h3>
            <p className="text-xs text-zinc-500 mt-0.5">
              {isHi ? "दीवार की लंबाई, ऊंचाई, मोटाई और खिड़की-दरवाजों की कटौती के बाद आवश्यक ईंटें, सीमेंट और रेत।" : "Computes net bricks/blocks, cement bags and sand volume accounting for openings."}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="text-xs font-semibold text-zinc-700 block mb-1">
                {isHi ? "दीवार की लंबाई (Length - Feet)" : "Wall Length (Feet)"}
              </label>
              <input
                type="number"
                min="1"
                value={wallLength}
                onChange={(e) => setWallLength(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-sm bg-zinc-50 border border-zinc-300 text-xs font-bold text-zinc-900"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-zinc-700 block mb-1">
                {isHi ? "दीवार की ऊंचाई (Height - Feet)" : "Wall Height (Feet)"}
              </label>
              <input
                type="number"
                min="1"
                value={wallHeight}
                onChange={(e) => setWallHeight(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-sm bg-zinc-50 border border-zinc-300 text-xs font-bold text-zinc-900"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-zinc-700 block mb-1">
                {isHi ? "दीवार की मोटाई (Thickness)" : "Wall Thickness"}
              </label>
              <select
                value={wallThickness}
                onChange={(e) => setWallThickness(Number(e.target.value) as 4.5 | 9)}
                className="w-full px-3 py-2 rounded-sm bg-zinc-50 border border-zinc-300 text-xs font-bold text-zinc-900"
              >
                <option value={9}>9 इंच (9 Inch - Outer Main Wall)</option>
                <option value={4.5}>4.5 इंच (4.5 Inch - Partition Wall)</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-zinc-700 block mb-1">
                {isHi ? "दरवाजे/खिड़की कटौती (Deduction sqft)" : "Openings Deduction (sqft)"}
              </label>
              <input
                type="number"
                min="0"
                value={deductions}
                onChange={(e) => setDeductions(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-sm bg-zinc-50 border border-zinc-300 text-xs font-bold text-zinc-900"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-zinc-700 block mb-1.5">
              {isHi ? "चिनाई इकाई चुनें (Unit Material Type)" : "Unit Type"}
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: "red-brick", nameHi: "लाल ईंटें (Red Clay Bricks)", nameEn: "Red Clay Bricks" },
                { id: "aac-block", nameHi: "AAC ब्लॉक (600x200x150mm)", nameEn: "AAC Block" },
                { id: "fly-ash", nameHi: "फ्लाई ऐश ईंटें (Fly-Ash Bricks)", nameEn: "Fly-Ash Bricks" },
              ].map((b) => (
                <button
                  key={b.id}
                  onClick={() => setBrickType(b.id as any)}
                  className={`p-2.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all border ${
                    brickType === b.id
                      ? "bg-[#E67E22] text-white border-[#E67E22] shadow-sm"
                      : "bg-zinc-50 text-zinc-700 border-zinc-200 hover:bg-zinc-100"
                  }`}
                >
                  {isHi ? b.nameHi : b.nameEn}
                </button>
              ))}
            </div>
          </div>

          {/* Results Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="p-4 rounded-sm bg-[#18181B] text-white border border-zinc-800 text-center">
              <div className="text-xs text-[#E67E22] font-semibold">
                {brickType === "aac-block" ? (isHi ? "आवश्यक AAC ब्लॉक्स" : "AAC Blocks Needed") : (isHi ? "आवश्यक ईंटें (Bricks)" : "Bricks Needed")}
              </div>
              <div className="text-3xl font-black text-white mt-1 font-mono">
                {brickResult.unitsRequired.toLocaleString("en-IN")}
              </div>
              <div className="text-[11px] text-zinc-400 mt-0.5">{isHi ? "नग / पीसेज" : "Units"}</div>
            </div>

            <div className="p-4 rounded-sm bg-zinc-50 border border-zinc-200 text-center">
              <div className="text-xs text-zinc-600 font-semibold">
                {brickType === "aac-block" ? (isHi ? "एडहेसिव बैग्स (40kg)" : "Adhesive Bags") : (isHi ? "सीमेंट (Cement 50kg)" : "Cement Bags")}
              </div>
              <div className="text-3xl font-black text-zinc-900 mt-1 font-mono">
                {brickResult.cementBags}
              </div>
              <div className="text-[11px] text-zinc-500 mt-0.5">{isHi ? "बैग्स" : "Bags"}</div>
            </div>

            <div className="p-4 rounded-sm bg-zinc-50 border border-zinc-200 text-center">
              <div className="text-xs text-zinc-600 font-semibold">{isHi ? "रेत / एम-सैंड (Sand)" : "Sand Volume"}</div>
              <div className="text-3xl font-black text-zinc-900 mt-1 font-mono">
                {brickResult.sandCft}
              </div>
              <div className="text-[11px] text-zinc-500 mt-0.5">cft (घन फीट)</div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
