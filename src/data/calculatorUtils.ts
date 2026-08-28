import { CalculationResult } from "../types";

export type QualityGrade = "budget" | "standard" | "premium" | "luxury";

export interface HouseEstimateParams {
  builtUpArea: number; // in sq.ft
  floors: number;
  quality: QualityGrade;
  useAAC: boolean;
}

export function calculateHouseEstimate(params: HouseEstimateParams): CalculationResult {
  const { builtUpArea, floors, quality, useAAC } = params;
  const totalArea = Math.max(100, builtUpArea * floors);

  // Base rate per sq.ft based on market standards (2025/2026)
  let baseRatePerSqFt = 1650;
  if (quality === "budget") baseRatePerSqFt = 1450;
  if (quality === "standard") baseRatePerSqFt = 1850;
  if (quality === "premium") baseRatePerSqFt = 2450;
  if (quality === "luxury") baseRatePerSqFt = 3400;

  // AAC blocks save ~4% overall structural/plaster cost
  if (useAAC) {
    baseRatePerSqFt = Math.round(baseRatePerSqFt * 0.96);
  }

  const totalEstimatedCost = totalArea * baseRatePerSqFt;

  // Material standard thumb-rules per sq.ft built-up area
  // 1. Cement: ~0.4 bags per sq.ft
  const cementBags = Math.round(totalArea * 0.4);
  const cementRate = quality === "luxury" ? 420 : 380;
  const cementCost = cementBags * cementRate;

  // 2. Steel: ~3.8 kg per sq.ft for standard residential RCC
  const steelKg = Math.round(totalArea * (quality === "luxury" ? 4.2 : 3.8));
  const steelRatePerKg = 62;
  const steelCost = Math.round(steelKg * steelRatePerKg);

  // 3. Sand / M-Sand: ~1.8 cu.ft per sq.ft
  const sandCft = Math.round(totalArea * 1.8);
  const sandRatePerCft = 45;
  const sandCost = sandCft * sandRatePerCft;

  // 4. Coarse Aggregate (10mm + 20mm): ~1.35 cu.ft per sq.ft
  const aggregateCft = Math.round(totalArea * 1.35);
  const aggregateRatePerCft = 40;
  const aggregateCost = aggregateCft * aggregateRatePerCft;

  // 5. Bricks / AAC Blocks: ~18 red bricks or ~1.1 AAC block per sq.ft built-up
  const brickQty = useAAC ? Math.round(totalArea * 1.1) : Math.round(totalArea * 18);
  const brickUnitCost = useAAC ? 68 : 9.5;
  const brickCost = Math.round(brickQty * brickUnitCost);

  // 6. Flooring, Tiles & Granite: ~1.3 sq.ft tile per sq.ft built-up
  const tileSqFt = Math.round(totalArea * 1.3);
  let tileRate = 45;
  if (quality === "standard") tileRate = 65;
  if (quality === "premium") tileRate = 110;
  if (quality === "luxury") tileRate = 220;
  const tileCost = tileSqFt * tileRate;

  // 7. Paint, Putty & Primer
  let paintBudgetRate = 28;
  if (quality === "standard") paintBudgetRate = 42;
  if (quality === "premium") paintBudgetRate = 75;
  if (quality === "luxury") paintBudgetRate = 140;
  const paintCost = Math.round(totalArea * paintBudgetRate);

  // 8. Electrical, Plumbing & Sanitary
  let mepRate = 140;
  if (quality === "standard") mepRate = 190;
  if (quality === "premium") mepRate = 290;
  if (quality === "luxury") mepRate = 450;
  const mepCost = Math.round(totalArea * mepRate);

  // 9. Doors, Windows & Hardware
  let woodworkRate = 90;
  if (quality === "standard") woodworkRate = 140;
  if (quality === "premium") woodworkRate = 240;
  if (quality === "luxury") woodworkRate = 420;
  const woodworkCost = Math.round(totalArea * woodworkRate);

  // 10. Labor Cost (Civil, Centering, Bar bending, Masonry, Plastering, Painting) ~28-32% of total
  const laborPercentage = 29;
  const laborCost = Math.round(totalEstimatedCost * (laborPercentage / 100));

  const materials = [
    {
      nameHi: "सीमेंट (Cement)",
      nameEn: "Cement",
      quantity: cementBags,
      unit: "बैग (Bags - 50kg)",
      estimatedCost: cementCost,
      percentageOfBudget: Math.round((cementCost / totalEstimatedCost) * 100)
    },
    {
      nameHi: "सरिया / स्टील (TMT Rebar)",
      nameEn: "TMT Steel Rebar",
      quantity: Math.round(steelKg / 1000 * 10) / 10,
      unit: "टन (Metric Tonnes / " + steelKg + " kg)",
      estimatedCost: steelCost,
      percentageOfBudget: Math.round((steelCost / totalEstimatedCost) * 100)
    },
    {
      nameHi: "रेत / एम-सैंड (Sand / M-Sand)",
      nameEn: "Sand / M-Sand",
      quantity: sandCft,
      unit: "घन फीट (cu.ft / cft)",
      estimatedCost: sandCost,
      percentageOfBudget: Math.round((sandCost / totalEstimatedCost) * 100)
    },
    {
      nameHi: "गिट्टी / एग्रीगेट (Coarse Aggregate)",
      nameEn: "Coarse Aggregate",
      quantity: aggregateCft,
      unit: "घन फीट (cu.ft / cft)",
      estimatedCost: aggregateCost,
      percentageOfBudget: Math.round((aggregateCost / totalEstimatedCost) * 100)
    },
    {
      nameHi: useAAC ? "एएसी ब्लॉक्स (AAC Blocks)" : "ईंटें (Red Clay Bricks)",
      nameEn: useAAC ? "AAC Blocks" : "Red Clay Bricks",
      quantity: brickQty,
      unit: useAAC ? "ब्लॉक (Blocks)" : "नग (Pieces)",
      estimatedCost: brickCost,
      percentageOfBudget: Math.round((brickCost / totalEstimatedCost) * 100)
    },
    {
      nameHi: "टाइल्स, ग्रेनाइट व मार्बल (Flooring & Tiles)",
      nameEn: "Flooring, Granite & Tiles",
      quantity: tileSqFt,
      unit: "वर्ग फीट (sq.ft)",
      estimatedCost: tileCost,
      percentageOfBudget: Math.round((tileCost / totalEstimatedCost) * 100)
    },
    {
      nameHi: "पेंट, पुट्टी और प्राइमर (Paint & Wall Finish)",
      nameEn: "Paint, Putty & Wall Finish",
      quantity: Math.round(totalArea * 0.18),
      unit: "लीटर (Litres Paint)",
      estimatedCost: paintCost,
      percentageOfBudget: Math.round((paintCost / totalEstimatedCost) * 100)
    },
    {
      nameHi: "प्लंबिंग और इलेक्ट्रिकल फिटिंग्स (MEP)",
      nameEn: "Plumbing & Electrical Material",
      quantity: 1,
      unit: "पैकेज (Complete Package)",
      estimatedCost: mepCost,
      percentageOfBudget: Math.round((mepCost / totalEstimatedCost) * 100)
    },
    {
      nameHi: "दरवाजे, खिड़कियां व हार्डवेयर (Doors & Windows)",
      nameEn: "Doors, Windows & Hardware",
      quantity: 1,
      unit: "पैकेज (Complete Package)",
      estimatedCost: woodworkCost,
      percentageOfBudget: Math.round((woodworkCost / totalEstimatedCost) * 100)
    }
  ];

  const timelineMonths = floors === 1 ? "5-7 महीने (Months)" : floors === 2 ? "7-10 महीने (Months)" : "10-14 महीने (Months)";

  return {
    totalEstimatedCost,
    costPerSqFt: baseRatePerSqFt,
    materials,
    laborCost,
    laborPercentage,
    timelineMonths
  };
}

// Concrete Mix Calculator
export interface ConcreteCalculation {
  grade: string;
  nominalRatio: string;
  volumeM3: number;
  volumeCft: number;
  cementBags: number;
  cementKg: number;
  sandCft: number;
  sandTons: number;
  aggregateCft: number;
  aggregateTons: number;
  waterLitres: number;
}

export function calculateConcreteMix(volume: number, unit: "m3" | "cft", grade: "M10" | "M15" | "M20" | "M25"): ConcreteCalculation {
  const volumeM3 = unit === "m3" ? volume : volume * 0.0283168;
  const volumeCft = unit === "cft" ? volume : volume * 35.3147;

  // Dry volume factor = 1.54 (54% increase for dry mix voids)
  const dryVolumeM3 = volumeM3 * 1.54;

  let rCement = 1, rSand = 1.5, rAgg = 3, nominalRatio = "1 : 1.5 : 3";
  let wcRatio = 0.5;

  if (grade === "M10") {
    rCement = 1; rSand = 3; rAgg = 6; nominalRatio = "1 : 3 : 6 (PCC / Flooring bed)";
    wcRatio = 0.55;
  } else if (grade === "M15") {
    rCement = 1; rSand = 2; rAgg = 4; nominalRatio = "1 : 2 : 4 (Plain Concrete)";
    wcRatio = 0.52;
  } else if (grade === "M20") {
    rCement = 1; rSand = 1.5; rAgg = 3; nominalRatio = "1 : 1.5 : 3 (Standard RCC Slab/Beam)";
    wcRatio = 0.50;
  } else if (grade === "M25") {
    rCement = 1; rSand = 1; rAgg = 2; nominalRatio = "1 : 1 : 2 (Heavy Column & Footing)";
    wcRatio = 0.45;
  }

  const sumRatio = rCement + rSand + rAgg;
  
  // Cement volume in m3
  const cementVolM3 = (rCement / sumRatio) * dryVolumeM3;
  // Cement density = 1440 kg/m3. 1 Bag = 50 kg (0.0347 m3)
  const cementKg = cementVolM3 * 1440;
  const cementBags = Math.round((cementKg / 50) * 10) / 10;

  // Sand in m3 and cft (Sand density ~1600 kg/m3)
  const sandVolM3 = (rSand / sumRatio) * dryVolumeM3;
  const sandCft = Math.round(sandVolM3 * 35.3147 * 10) / 10;
  const sandTons = Math.round((sandVolM3 * 1.6) * 100) / 100;

  // Aggregate in m3 and cft (Aggregate density ~1500 kg/m3)
  const aggVolM3 = (rAgg / sumRatio) * dryVolumeM3;
  const aggregateCft = Math.round(aggVolM3 * 35.3147 * 10) / 10;
  const aggregateTons = Math.round((aggVolM3 * 1.5) * 100) / 100;

  // Water
  const waterLitres = Math.round(cementKg * wcRatio);

  return {
    grade,
    nominalRatio,
    volumeM3: Math.round(volumeM3 * 100) / 100,
    volumeCft: Math.round(volumeCft * 10) / 10,
    cementBags,
    cementKg: Math.round(cementKg),
    sandCft,
    sandTons,
    aggregateCft,
    aggregateTons,
    waterLitres
  };
}

// Steel Rebar Calculation
export interface SteelRebarItem {
  diameterMm: number;
  lengthMeters: number;
  piecesCount: number;
  weightPerMeter: number;
  totalWeightKg: number;
}

export function calculateSteelWeight(items: { diameterMm: number; lengthMeters: number; piecesCount: number }[]) {
  const result: SteelRebarItem[] = items.map((item) => {
    // Formula: D^2 / 162.2 (kg/meter)
    const weightPerMeter = Math.round(((item.diameterMm * item.diameterMm) / 162.2) * 1000) / 1000;
    const totalLength = item.lengthMeters * item.piecesCount;
    const totalWeightKg = Math.round(totalLength * weightPerMeter * 10) / 10;
    return {
      diameterMm: item.diameterMm,
      lengthMeters: item.lengthMeters,
      piecesCount: item.piecesCount,
      weightPerMeter,
      totalWeightKg
    };
  });

  const totalKg = Math.round(result.reduce((acc, curr) => acc + curr.totalWeightKg, 0) * 10) / 10;
  const totalTonnes = Math.round((totalKg / 1000) * 1000) / 1000;
  const estimatedCost = Math.round(totalKg * 62); // ~₹62/kg for Fe500D

  return {
    items: result,
    totalKg,
    totalTonnes,
    estimatedCost
  };
}

// Brickwork Calculator
export function calculateBrickwork(params: {
  lengthFeet: number;
  heightFeet: number;
  thicknessInch: 4.5 | 9;
  deductionsSqFt: number;
  unitType: "red-brick" | "aac-block" | "fly-ash";
}) {
  const { lengthFeet, heightFeet, thicknessInch, deductionsSqFt, unitType } = params;
  const grossAreaSqFt = lengthFeet * heightFeet;
  const netAreaSqFt = Math.max(1, grossAreaSqFt - deductionsSqFt);
  const wallVolumeCft = netAreaSqFt * (thicknessInch / 12);

  let unitsRequired = 0;
  let cementBags = 0;
  let sandCft = 0;

  if (unitType === "red-brick") {
    // Standard red brick with mortar (9"x4.5"x3" nominal -> ~13.5 bricks/cft)
    unitsRequired = Math.round(wallVolumeCft * 13.5);
    // Mortar: ~0.3 cft dry mortar per cft wall
    const mortarVolumeCft = wallVolumeCft * 0.3 * 1.33; // dry factor
    if (thicknessInch === 9) {
      // 1:6 ratio
      cementBags = Math.round(((mortarVolumeCft * (1 / 7)) / 1.226) * 10) / 10;
      sandCft = Math.round(mortarVolumeCft * (6 / 7) * 10) / 10;
    } else {
      // 1:4 ratio for 4.5" partition wall
      cementBags = Math.round(((mortarVolumeCft * (1 / 5)) / 1.226) * 10) / 10;
      sandCft = Math.round(mortarVolumeCft * (4 / 5) * 10) / 10;
    }
  } else if (unitType === "aac-block") {
    // AAC Block 600x200x150mm (24"x8"x6") -> approx 0.8 block per sq.ft
    unitsRequired = Math.round(netAreaSqFt * 0.85);
    // Uses Thin-bed adhesive (1 bag of 40kg adhesive covers approx 100-120 sq.ft)
    cementBags = Math.round((netAreaSqFt / 110) * 10) / 10; // Adhesive bags
    sandCft = 0; // No sand needed for adhesive jointing
  } else {
    // Fly ash bricks
    unitsRequired = Math.round(wallVolumeCft * 14);
    const mortarVolumeCft = wallVolumeCft * 0.28 * 1.33;
    cementBags = Math.round(((mortarVolumeCft * (1 / 6)) / 1.226) * 10) / 10;
    sandCft = Math.round(mortarVolumeCft * (5 / 6) * 10) / 10;
  }

  return {
    grossAreaSqFt,
    netAreaSqFt,
    wallVolumeCft: Math.round(wallVolumeCft * 10) / 10,
    unitsRequired,
    cementBags,
    sandCft,
    unitType
  };
}
