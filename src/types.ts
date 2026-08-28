export type Language = "hi" | "en";

export type NavTab = 
  | "overview"
  | "stages"
  | "latest-tech"
  | "materials"
  | "calculators"
  | "vastu-safety"
  | "ai-consultant"
  | "market-news";

export interface ConstructionStage {
  id: string;
  stageNumber: number;
  titleHi: string;
  titleEn: string;
  shortDescHi: string;
  shortDescEn: string;
  detailsHi: string[];
  detailsEn: string[];
  durationEstimate: string;
  isCodes: string[];
  dosHi: string[];
  dosEn: string[];
  dontsHi: string[];
  dontsEn: string[];
  keyMaterials: string[];
  curingRequirement?: string;
  inspectionChecksHi: string[];
  inspectionChecksEn: string[];
}

export interface ModernTech {
  id: string;
  titleHi: string;
  titleEn: string;
  taglineHi: string;
  taglineEn: string;
  category: "materials" | "automation" | "sustainability" | "digital";
  yearIntroduced: string;
  efficiencyGain: string;
  costImpact: string;
  descriptionHi: string;
  descriptionEn: string;
  keyBenefitsHi: string[];
  keyBenefitsEn: string[];
  realWorldExample: string;
  pros: string[];
  cons: string[];
}

export interface MaterialInfo {
  id: string;
  nameHi: string;
  nameEn: string;
  category: "cement" | "steel" | "sand" | "bricks" | "aggregate" | "chemicals" | "pipes-tiles";
  standardGrades: string[];
  bestUseCasesHi: string[];
  bestUseCasesEn: string[];
  qualityTestsHi: { testName: string; procedure: string; acceptableStandard: string }[];
  qualityTestsEn: { testName: string; procedure: string; acceptableStandard: string }[];
  topBrandsIndia: string[];
  priceRange: string;
  isStandardCode: string;
}

export interface CalculationResult {
  totalEstimatedCost: number;
  costPerSqFt: number;
  materials: {
    nameHi: string;
    nameEn: string;
    quantity: number;
    unit: string;
    estimatedCost: number;
    percentageOfBudget: number;
  }[];
  laborCost: number;
  laborPercentage: number;
  timelineMonths: string;
}

export interface VastuItem {
  roomHi: string;
  roomEn: string;
  idealDirection: string;
  reasonHi: string;
  reasonEn: string;
  precautionsHi: string;
  precautionsEn: string;
  score: number;
}

export interface SafetyChecklistGroup {
  categoryHi: string;
  categoryEn: string;
  items: {
    id: string;
    titleHi: string;
    titleEn: string;
    importance: "critical" | "high" | "medium";
    isStandard: string;
  }[];
}

export interface NewsItem {
  id: string;
  titleHi: string;
  titleEn: string;
  date: string;
  categoryHi: string;
  categoryEn: string;
  summaryHi: string;
  summaryEn: string;
  impactHi: string;
  impactEn: string;
  source: string;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
  category?: string;
}

export interface AiConsultationMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

