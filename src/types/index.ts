export type PageView = 'home' | 'about' | 'diseases' | 'stories' | 'data' | 'partners' | 'governance';

export interface StateData {
  id: string;
  name: string;
  capital: string;
  zone: string;
  leprosyCases: number;
  leprosyMB: number;
  leprosyPB: number;
  leprosyG2D: number; // Grade 2 disability %
  leprosyCureRate: number; // %
  buruliCases: number;
  buruliCat1: number; // Category 1 lesions (<5cm)
  buruliCat2: number; // Category 2 lesions (5-15cm)
  buruliCat3: number; // Category 3 lesions (>15cm / osteomyelitis)
  buruliPcrRate: number; // % lab confirmed
  activeFacilities: number;
  sentinelLabs: number;
  avgLabTurnaroundDays: number;
  lastUpdated: string;
  status: 'Validated' | 'Pending Review' | 'Active Ingestion';
}

export interface NationalSummary {
  totalLeprosy: number;
  totalBuruli: number;
  totalScreened: number;
  overallG2DRate: number;
  overallPcrRate: number;
  overallTreatmentSuccess: number;
  activePilotStates: number;
  sentinelSites: number;
  recordsSubmitted: number;
  recordsChecked: number;
  recordsConfirmed: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ikoli';
  text: string;
  timestamp: string;
  citation?: {
    metric: string;
    source: string;
    state?: string;
    figure?: string | number;
  };
  suggestedFollowUps?: string[];
}

export interface FieldStory {
  id: string;
  title: string;
  subtitle: string;
  author: string;
  role: string;
  location: string;
  date: string;
  readTime: string;
  image: string;
  category: 'Community' | 'Health Worker' | 'Laboratory' | 'Dignity';
  summary: string;
  fullStory: string[];
  quote: string;
}
