export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: string;
  company: string;
  timezone: string;
  language: string;
}

export interface APIKey {
  id: string;
  name: string;
  keyPreview: string;
  createdAt: string;
  lastUsedAt?: string;
  permissions: string[];
}

export interface UserPreferences {
  theme: 'dark' | 'light' | 'system';
  accentColor: string;
  fontSize: 'sm' | 'md' | 'lg';
  sidebarCollapsed: boolean;
  notifications: NotificationSettings;
}

export interface NotificationSettings {
  email: boolean;
  insights: boolean;
  anomalies: boolean;
  reports: boolean;
  weeklyDigest: boolean;
}

export interface BillingPlan {
  id: string;
  name: string;
  price: number;
  period: 'month' | 'year';
  features: string[];
  limits: {
    analyses: number;
    insights: number;
    reports: number;
    storage: number;
  };
}

export interface BillingInfo {
  currentPlan: BillingPlan;
  usage: {
    analyses: number;
    insights: number;
    reports: number;
    storage: number;
  };
  nextBillingDate: string;
  paymentMethod: {
    type: 'card';
    last4: string;
    brand: string;
  };
}
