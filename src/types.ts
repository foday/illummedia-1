export interface GeoScanReport {
  llmCitationProbability: number;
  searchCredibility: "HIGH" | "MEDIUM" | "LOW" | string;
  coCitationStrength: number;
  semanticMappingScore: number;
  gapsIdentified: string[];
  recommendations: string[];
  entityGraphAlignment: string;
  summary: string;
}

export interface VideoModule {
  id: string;
  moduleNum: number;
  duration: string;
  title: string;
  description: string;
  chapterNotes: string;
  currentVisualTarget: string;
  scenes: {
    title: string;
    description: string;
    progressPercent: number;
    visualComponent: string; // represent what is animated
  }[];
}

export type ActiveSection = "hero" | "understand" | "collaborate" | "about" | "contact" | "faq";
