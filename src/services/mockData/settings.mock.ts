import type { UserProfile, APIKey, UserPreferences, BillingInfo } from '@/types';

export const mockUserProfile: UserProfile = {
  id: 'u-001', name: 'Sarah Chen', email: 'sarah@nexusai.com', role: 'Senior Data Analyst',
  company: 'NexusAI Inc.', timezone: 'America/New_York', language: 'en',
};

export const mockAPIKeys: APIKey[] = [
  { id: 'key-001', name: 'Production API Key', keyPreview: 'sk-...abc123', createdAt: '2026-03-15T10:00:00Z', lastUsedAt: '2026-05-21T08:30:00Z', permissions: ['read', 'write', 'analyze'] },
  { id: 'key-002', name: 'Development Key', keyPreview: 'sk-...def456', createdAt: '2026-04-20T14:00:00Z', lastUsedAt: '2026-05-20T22:00:00Z', permissions: ['read', 'analyze'] },
  { id: 'key-003', name: 'CI/CD Pipeline', keyPreview: 'sk-...ghi789', createdAt: '2026-05-01T09:00:00Z', lastUsedAt: undefined, permissions: ['read'] },
];

export const mockPreferences: UserPreferences = {
  theme: 'dark', accentColor: '#3B82F6', fontSize: 'md', sidebarCollapsed: false,
  notifications: { email: true, insights: true, anomalies: true, reports: true, weeklyDigest: false },
};

export const mockBillingInfo: BillingInfo = {
  currentPlan: {
    id: 'plan-pro', name: 'Professional', price: 79, period: 'month',
    features: ['Unlimited analyses', '50 AI insights/day', '25 reports', '10GB storage', 'Priority support', 'API access'],
    limits: { analyses: -1, insights: 50, reports: 25, storage: 10 },
  },
  usage: { analyses: 847, insights: 32, reports: 12, storage: 4.2 },
  nextBillingDate: '2026-06-15T00:00:00Z',
  paymentMethod: { type: 'card', last4: '4242', brand: 'Visa' },
};
