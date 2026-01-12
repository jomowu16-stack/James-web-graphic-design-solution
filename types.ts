
export interface AssessmentData {
  url: string;
  email: string;
  focusArea: 'ui-ux' | 'branding' | 'conversions' | 'mobile';
}

export interface AnalysisResult {
  score: number;
  insight: string;
  topActionItems: string[];
}
