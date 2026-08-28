import React from "react";
import { Language } from "../types";
import { LATEST_NEWS_FEED } from "../data/constructionData";
import { 
  Newspaper, 
  TrendingUp, 
  TrendingDown, 
  Calendar, 
  Tag, 
  ArrowUpRight,
  Sparkles,
  Building2,
  DollarSign
} from "lucide-react";

interface ConstructionNewsProps {
  language: Language;
}

export const ConstructionNews: React.FC<ConstructionNewsProps> = ({ language }) => {
  const isHi = language === "hi";

  // City-wise material price index benchmark
  const cityPriceIndices = [
    {
      cityHi: "दिल्ली NCR",
      cityEn: "Delhi NCR",
      cementBag: "₹360 - ₹380",
      steelKg: "₹57.5",
      sandCft: "₹48",
      trend: "up"
    },
    {
      cityHi: "मुंबई / पुणे",
      cityEn: "Mumbai / Pune",
      cementBag: "₹385 - ₹410",
      steelKg: "₹59.0",
      sandCft: "₹56 (M-Sand ₹42)",
      trend: "stable"
    },
    {
      cityHi: "बेंगलुरु / हैदराबाद",
      cityEn: "Bengaluru / Hyd",
      cementBag: "₹390 - ₹420",
      steelKg: "₹61.0",
      sandCft: "M-Sand ₹38",
      trend: "stable"
    },
    {
      cityHi: "लखनऊ / कानपुर / पटना",
      cityEn: "UP / Bihar",
      cementBag: "₹350 - ₹375",
      steelKg: "₹56.0",
      sandCft: "₹58 (Lal Morang)",
      trend: "up"
    },
    {
      cityHi: "जयपुर / अहमदाबाद",
      cityEn: "Jaipur / Ahmedabad",
      cementBag: "₹345 - ₹370",
      steelKg: "₹58.0",
      sandCft: "₹42 (Banas Sand)",
      trend: "down"
    }
  ];

  return (
    <div className="space-y-6" id="construction-news-container">
      
      {/* Header */}
      <div className="bg-white rounded-sm p-6 border border-zinc-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#E67E22] mb-1">
            <Newspaper className="w-4 h-4" />
            <span>{isHi ? "बाजार दरें, नीतियां व नवाचार" : "Market Rates, Regulations & Tech Innovations"}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#18181B]">
            {isHi ? "ताजा निर्माण समाचार, सामग्री दरें व नए नियम (2026 Updates)" : "Latest Construction Updates, Rates & Policy Shifts"}
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500 mt-1">
            {isHi 
              ? "सीमेंट और सरिए के रेट ट्रेंड्स, BIS के नए कोड्स और सस्टेनेबल ग्रीन बिल्डिंग तकनीकें।" 
              : "Live material price indices, BIS structural updates, and green construction mandates."}
          </p>
        </div>
      </div>

      {/* Live Market Price Indices by Region */}
      <div className="bg-[#18181B] text-white rounded-sm p-6 border-2 border-zinc-800 shadow-md space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-[#E67E22]" />
            <h3 className="font-black text-sm sm:text-base text-white">
              {isHi ? "प्रमुख शहरों में सामग्री दर सूचकांक (2026 Average Benchmark)" : "City-wise Construction Material Price Index"}
            </h3>
          </div>
          <span className="text-[10px] font-mono text-[#E67E22] font-bold uppercase tracking-wider bg-zinc-800 px-2.5 py-1 rounded-sm border border-zinc-700">
            {isHi ? "साप्ताहिक अपडेट" : "Weekly Index"}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-zinc-800 text-zinc-300 font-bold uppercase text-[10px] tracking-wider">
              <tr>
                <th className="p-3">{isHi ? "क्षेत्र / शहर" : "City / Region"}</th>
                <th className="p-3">{isHi ? "सीमेंट (OPC 53/PPC)" : "Cement (Per Bag)"}</th>
                <th className="p-3">{isHi ? "सरिया (Fe 500D)" : "Rebar (Per Kg)"}</th>
                <th className="p-3">{isHi ? "रेत / बजरी (Per cft)" : "Sand (Per cft)"}</th>
                <th className="p-3">{isHi ? "ट्रेंड" : "Trend"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800 font-mono">
              {cityPriceIndices.map((row, idx) => (
                <tr key={idx} className="hover:bg-zinc-800/60">
                  <td className="p-3 font-bold text-white font-sans">
                    {isHi ? row.cityHi : row.cityEn}
                  </td>
                  <td className="p-3 text-[#E67E22] font-bold">
                    {row.cementBag}
                  </td>
                  <td className="p-3 text-emerald-400 font-bold">
                    ₹{row.steelKg} / kg
                  </td>
                  <td className="p-3 text-zinc-300">
                    {row.sandCft}
                  </td>
                  <td className="p-3 font-sans">
                    {row.trend === "up" && (
                      <span className="inline-flex items-center gap-1 text-rose-400 text-[11px] font-bold font-mono">
                        <TrendingUp className="w-3.5 h-3.5" /> +2%
                      </span>
                    )}
                    {row.trend === "down" && (
                      <span className="inline-flex items-center gap-1 text-emerald-400 text-[11px] font-bold font-mono">
                        <TrendingDown className="w-3.5 h-3.5" /> -1.5%
                      </span>
                    )}
                    {row.trend === "stable" && (
                      <span className="inline-flex items-center gap-1 text-zinc-400 text-[11px] font-semibold">
                        • {isHi ? "स्थिर" : "Stable"}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* News Feed Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {LATEST_NEWS_FEED.map((news) => (
          <div
            key={news.id}
            className="bg-white rounded-sm p-6 border border-zinc-200 shadow-sm hover:border-[#E67E22] transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-orange-950 bg-orange-50 border border-orange-200 px-2.5 py-0.5 rounded-sm">
                  {isHi ? news.categoryHi : news.categoryEn}
                </span>
                <div className="flex items-center gap-1 text-[11px] text-zinc-400 font-mono font-semibold">
                  <Calendar className="w-3.5 h-3.5 text-[#E67E22]" />
                  <span>{news.date}</span>
                </div>
              </div>

              <h3 className="font-bold text-base text-[#18181B] leading-snug">
                {isHi ? news.titleHi : news.titleEn}
              </h3>

              <p className="text-xs sm:text-sm text-zinc-600 mt-2 leading-relaxed">
                {isHi ? news.summaryHi : news.summaryEn}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-zinc-100 flex items-center justify-between text-xs font-semibold text-zinc-500">
              <span className="text-[11px]">{isHi ? "स्रोत:" : "Source:"} <strong className="text-zinc-700">{news.source}</strong></span>
              <span className="text-[#E67E22] flex items-center gap-0.5 font-bold uppercase tracking-wider text-[11px]">
                {isHi ? "सत्यापित अपडेट" : "Verified Update"}
              </span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
