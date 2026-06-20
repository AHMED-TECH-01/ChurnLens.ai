export interface User {
  email: string;
  fullName: string;
  company: string;
  plan: 'Starter' | 'Pro' | 'Enterprise';
  isAdmin: boolean;
  avatarUrl?: string;
}

export interface CustomerCancellation {
  id: string;
  name: string;
  email: string;
  plan: string;
  amount: number;
  date: string;
  cancelDate?: string;
  reason: string;
  aiCategory: string;
  riskScore: number; // 0 to 100
  sentiment: 'positive' | 'neutral' | 'negative' | 'mixed';
  resolved: boolean;
  note: string;
  rawFeedback?: string;
  recommendation?: string;
}

export interface RefundItem {
  id: string;
  customerName: string;
  email: string;
  amount: number;
  date: string;
  reason: string;
  fraudRisk: 'low' | 'medium' | 'high';
  status: 'approved' | 'auto-blocked' | 'flagged';
  countryMismatch: boolean;
  vpnUsed: boolean;
  rapidCycleCount: number;
}

export interface Invoice {
  id: string;
  date: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Failed';
}

export interface Integration {
  id: string;
  name: string;
  description: string;
  connected: boolean;
  syncsCount?: number;
  lastSynced?: string;
}

export interface TeamMember {
  email: string;
  role: 'Owner' | 'Admin' | 'Member';
  status: 'Active' | 'Pending';
}

export interface APIKey {
  id: string;
  key: string;
  label: string;
  created: string;
}

export interface ChurnPrediction {
  id: string;
  customerName: string;
  email: string;
  plan: string;
  riskPercent: number;
  trend: 'increasing' | 'stable' | 'decreasing';
  lastActivity: string;
  recommendation: string;
  notes?: string;
}

export interface FeatureFlag {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
}

export interface SaaSPlan {
  id: string;
  name: string;
  price: string;
  features: string[];
}
