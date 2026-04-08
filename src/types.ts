export interface RiskProfile {
  age: number;
  income: number;
  goals: string;
  risk_tolerance: 'Low' | 'Medium' | 'High';
  user_email: string;
}

export interface MarketAsset {
  name: string;
  price: number;
  change: string;
}

export interface Recommendation {
  asset: string;
  type: string;
  reason: string;
}

export interface Allocation {
  name: string;
  weight: number;
}

export interface ProjectionData {
  year: number;
  value: number;
  upper: number;
  lower: number;
}
