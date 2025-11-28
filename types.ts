
export interface TeamMember {
  name: string;
  role: string;
  skills: string;
  image?: string;
  linkedin?: string;
}

export interface CropPotential {
  name: string;
  yieldPerHectare: number; // tons
  marketPricePerTon: number; // USD
  totalRevenue: number;
  suitabilityScore: number; // 0-1
}

export interface SoilData {
  nitrogen: number; // 0-1 (Low to High)
  phosphorus: number;
  potassium: number;
  phLevel: number;
  type: 'Чернозем' | 'Суглинок' | 'Песчаник' | 'Глинистая';
}

export interface MapPlot {
  id: number;
  riskScore: number; // 0 to 1 (1 is high risk)
  moisture: number; // 0 to 100%
  ndvi: number; // -1 to 1
  altitude: number; // meters above sea level
  windSpeed: number; // m/s
  soil: SoilData;
  potentialCrops: CropPotential[];
  recommendedBudget: number;
  budgetBreakdown: {
    irrigation: number;
    fertilizer: number;
    logistics: number; // Based on altitude/terrain
    seeds: number;
  };
}

export interface RoadmapItem {
  phase: string;
  duration: string;
  title: string;
  description: string;
  kpi: string;
}
