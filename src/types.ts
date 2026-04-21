export type OrganizationStatus = 'active' | 'suspended' | 'verified' | 'pending';

export interface Organization {
  id: string;
  name: string;
  status: OrganizationStatus;
  totalCollected: number;
  fgfsCommissions: number;
  trustScore: number;
  activeCampaigns: number;
  growth: number;
  conversion: number;
}

export interface Donor {
  id: string;
  name: string;
  totalDonated: number;
  frequency: 'daily' | 'weekly' | 'monthly' | 'one-time';
  lastActivity: string;
  segment: 'VIP' | 'Active' | 'Inactive';
  ltv: number;
  churnProbability: number;
}

export interface Campaign {
  id: string;
  title: string;
  orgName: string;
  amount: number;
  goal: number;
  progression: number;
  trustScore: number;
  fraudProbability: number;
  successProbability: number;
  category: string;
  status: 'active' | 'suspect' | 'boosted' | 'completed';
}

export interface Transaction {
  id: string;
  timestamp: string;
  amount: number;
  type: 'donation' | 'withdrawal' | 'fee';
  status: 'completed' | 'pending' | 'failed';
  location: string;
  riskScore: number;
}

export interface AIInsight {
  id: string;
  title: string;
  description: string;
  type: 'optimization' | 'risk' | 'opportunity';
  impact: 'high' | 'medium' | 'low';
  actionLabel?: string;
}

export interface RecommendedAction {
  id: string;
  title: string;
  context: string;
  action: string;
  impactLabel: string;
  status: 'pending' | 'executed' | 'ignored';
}

export interface SystemNode {
  id: string;
  label: string;
  status: 'active' | 'standby' | 'alert';
  load: number;
  type: 'experience' | 'core' | 'fintech' | 'data' | 'ai' | 'control';
  description: string;
}

export interface SystemEvent {
  id: string;
  type: string;
  source: string;
  payload: string;
  timestamp: string;
  severity: 'info' | 'warning' | 'critical';
}
