import { Organization, Donor, Campaign, Transaction, AIInsight, RecommendedAction, SystemNode, SystemEvent } from '../types';

export const mockOrganizations: Organization[] = [
  { id: '1', name: 'Guerison Foundation', status: 'verified', totalCollected: 12500000, fgfsCommissions: 625000, trustScore: 98, activeCampaigns: 12, growth: 15, conversion: 8.2 },
  { id: '2', name: 'Hope for Africa', status: 'active', totalCollected: 4200000, fgfsCommissions: 210000, trustScore: 85, activeCampaigns: 5, growth: -2, conversion: 4.5 },
  { id: '3', name: 'Youth Edu Pro', status: 'pending', totalCollected: 0, fgfsCommissions: 0, trustScore: 45, activeCampaigns: 0, growth: 0, conversion: 0 },
  { id: '4', name: 'EcoWatch Ivory Coast', status: 'verified', totalCollected: 8900000, fgfsCommissions: 445000, trustScore: 92, activeCampaigns: 8, growth: 22, conversion: 12.1 },
  { id: '5', name: 'Maternité pour tous', status: 'suspended', totalCollected: 1500000, fgfsCommissions: 75000, trustScore: 22, activeCampaigns: 2, growth: -45, conversion: 1.2 },
];

export const mockDonors: Donor[] = [
  { id: 'd1', name: 'Jean-Marc Kouassi', totalDonated: 450000, frequency: 'monthly', lastActivity: '2024-03-20', segment: 'VIP', ltv: 5200000, churnProbability: 5 },
  { id: 'd2', name: 'Awa Traoré', totalDonated: 25000, frequency: 'one-time', lastActivity: '2024-03-15', segment: 'Active', ltv: 85000, churnProbability: 25 },
  { id: 'd3', name: 'Philippe Dupont', totalDonated: 1200000, frequency: 'weekly', lastActivity: '2024-03-21', segment: 'VIP', ltv: 18500000, churnProbability: 2 },
  { id: 'd4', name: 'Marie Curie', totalDonated: 5000, frequency: 'daily', lastActivity: '2023-12-01', segment: 'Inactive', ltv: 45000, churnProbability: 95 },
];

export const mockCampaigns: Campaign[] = [
  { id: 'c1', title: 'Urgence Inondations', orgName: 'Guerison Foundation', amount: 8500000, goal: 10000000, progression: 85, trustScore: 99, fraudProbability: 0.1, successProbability: 92, category: 'URGENCE', status: 'boosted' },
  { id: 'c2', title: 'Forages au Nord', orgName: 'Hope for Africa', amount: 1200000, goal: 5000000, progression: 24, trustScore: 78, fraudProbability: 2.5, successProbability: 45, category: 'EAU', status: 'active' },
  { id: 'c3', title: 'Fake Support Fund', orgName: 'Unknown', amount: 450000, goal: 1000000, progression: 45, trustScore: 12, fraudProbability: 88, successProbability: 5, category: 'FRAUD', status: 'suspect' },
  { id: 'c4', title: 'Soutien Scolarité 2024', orgName: 'Youth Edu Pro', amount: 0, goal: 2000000, progression: 0, trustScore: 65, fraudProbability: 0.5, successProbability: 35, category: 'EDUCATION', status: 'active' },
];

export const mockTransactions: Transaction[] = [
  { id: 't1', timestamp: '2024-03-21 14:24', amount: 10000, type: 'donation', status: 'completed', location: 'Abidjan', riskScore: 0.5 },
  { id: 't2', timestamp: '2024-03-21 14:15', amount: 50000, type: 'donation', status: 'completed', location: 'Dakar', riskScore: 1.2 },
  { id: 't3', timestamp: '2024-03-21 13:45', amount: 1500000, type: 'withdrawal', status: 'pending', location: 'Paris', riskScore: 78 },
  { id: 't4', timestamp: '2024-03-21 12:30', amount: 2500, type: 'fee', status: 'completed', location: 'System', riskScore: 0.1 },
];

export const mockInsights: AIInsight[] = [
  { id: 'i1', title: 'Opportunité Santé', description: 'Augmenter visibilité santé car forte demande détectée sur les 24h.', type: 'optimization', impact: 'high', actionLabel: 'Boost Global Santé' },
  { id: 'i2', title: 'Alerte Fraude', description: 'Risque détecté sur 2 campagnes dans la zone Nord.', type: 'risk', impact: 'high', actionLabel: 'Quarantine Campaigns' },
  { id: 'i3', title: 'Optimisation Conversion', description: 'Le segment VIP est 15% plus actif suite au dernier mailing.', type: 'opportunity', impact: 'medium', actionLabel: 'Deploy VIP Reward' },
];

export const mockActions: RecommendedAction[] = [
  { id: 'a1', title: 'Campaign Underperforming', context: 'Korhogo support fund slow growth (12% vs target 40%)', action: 'Activate massive boost + notification push', impactLabel: '+25% Expected', status: 'pending' },
  { id: 'a2', title: 'High Conversion Signal', context: 'Education sector converting 32% above average in Abidjan', action: 'Reallocate 20% home visibility to Education', impactLabel: 'Social ROI +15%', status: 'pending' },
  { id: 'a3', title: 'Probable Churn Detected', context: '450 monthly donors failed engagement in 48h', action: 'Trigger smart re-engagement AI mail', impactLabel: 'Save 3M FCFA/mo', status: 'pending' },
];

export const mockSystemNodes: SystemNode[] = [
  { id: 'n1', label: 'Experience Layer', status: 'active', load: 45, type: 'experience', description: 'Lynn, Dashboards, and Public Interfaces' },
  { id: 'n2', label: 'FGFS Core', status: 'active', load: 32, type: 'core', description: 'Multi-tenant engine & Entity management' },
  { id: 'n3', label: 'Fiko Pay', status: 'active', load: 68, type: 'fintech', description: 'Ledger, Wallets, and Transaction handling' },
  { id: 'n4', label: 'Data Central', status: 'active', load: 85, type: 'data', description: 'Firestore Real-time & BigQuery Storage' },
  { id: 'n5', label: 'FGFS Neural Brain', status: 'active', load: 92, type: 'ai', description: 'Vertex AI, vertexing, and Neural Logic' },
  { id: 'n6', label: 'Neural Control', status: 'active', load: 15, type: 'control', description: 'System Automation & Control Tower' },
];

export const mockSystemEvents: SystemEvent[] = [
  { id: 'e1', type: 'donation.created', source: 'Lynn_v2', payload: '15,000 FCFA -> Urgence Inondations', timestamp: '14:24:05', severity: 'info' },
  { id: 'e2', type: 'fraud.detected', source: 'Neural_Brain', payload: 'Pattern match on node_342 (High Risk)', timestamp: '14:22:12', severity: 'critical' },
  { id: 'e3', type: 'campaign.published', source: 'Core_Engine', payload: 'NGO_Alpha created "Soutien Nord"', timestamp: '14:18:55', severity: 'info' },
  { id: 'e4', type: 'withdrawal.requested', source: 'Fiko_Pay', payload: 'NGO_Beta requested 500,000 FCFA', timestamp: '14:15:30', severity: 'warning' },
];
