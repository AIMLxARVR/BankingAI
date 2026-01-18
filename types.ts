
export interface RoadmapPhase {
  id: string;
  title: string;
  timeline: string;
  objectives: string[];
}

export interface ComparisonRow {
  category: string;
  lbfl: string;
  pbl: string;
}

export interface RegulatoryFramework {
  title: string;
  reference: string;
  applicability: string;
}
