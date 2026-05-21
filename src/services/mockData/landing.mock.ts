export interface PricingPlan {
  name: string;
  price: number;
  period: 'month' | 'year';
  description: string;
  features: string[];
  highlighted?: boolean;
  cta: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
  gradient: string;
}

export const pricingPlans: PricingPlan[] = [
  {
    name: 'Starter', price: 29, period: 'month',
    description: 'Perfect for individuals and small teams getting started with data analytics.',
    features: ['5 analyses/month', '10 AI insights/day', '3 reports', '1GB storage', 'Email support', 'Basic charts'],
    cta: 'Start Free Trial',
  },
  {
    name: 'Professional', price: 79, period: 'month',
    description: 'For growing teams that need advanced analytics and more capacity.',
    features: ['Unlimited analyses', '50 AI insights/day', '25 reports', '10GB storage', 'Priority support', 'Advanced charts', 'API access', 'Team collaboration'],
    highlighted: true, cta: 'Start Free Trial',
  },
  {
    name: 'Enterprise', price: 199, period: 'month',
    description: 'For organizations requiring maximum power, security, and support.',
    features: ['Everything in Professional', 'Unlimited insights', 'Unlimited reports', '100GB storage', 'Dedicated support', 'Custom models', 'SSO/SAML', 'SLA guarantee', 'On-premise option'],
    cta: 'Contact Sales',
  },
];

export const testimonials: Testimonial[] = [
  { id: 't-001', quote: 'NexusAI transformed how we analyze customer data. The AI insights are remarkably accurate and have directly contributed to a 23% increase in retention.', author: 'Sarah Chen', role: 'VP of Analytics', company: 'TechCorp', avatar: '' },
  { id: 't-002', quote: 'The report builder alone saved our team 15 hours per week. Combined with the AI insights, it feels like having an extra analyst on the team.', author: 'Marcus Johnson', role: 'Data Lead', company: 'FinanceHub', avatar: '' },
  { id: 't-003', quote: 'We evaluated 12 platforms before choosing NexusAI. The anomaly detection caught a critical issue that would have cost us $500K.', author: 'Priya Patel', role: 'CTO', company: 'RetailMax', avatar: '' },
  { id: 't-004', quote: 'The speed and accuracy of the predictive models are outstanding. We can now forecast demand with 94% accuracy.', author: 'James Wilson', role: 'Operations Director', company: 'LogiFlow', avatar: '' },
  { id: 't-005', quote: 'NexusAI made data-driven decision making accessible to our entire organization, not just the data team.', author: 'Elena Rodriguez', role: 'CEO', company: 'GrowthLab', avatar: '' },
];

export const features: Feature[] = [
  { icon: 'Brain', title: 'AI-Powered Analysis', description: 'Advanced machine learning algorithms automatically detect patterns, trends, and anomalies in your data.', gradient: 'from-blue-500 to-cyan-500' },
  { icon: 'Zap', title: 'Real-Time Insights', description: 'Get instant insights as your data updates. No more waiting for batch processing or manual reports.', gradient: 'from-violet-500 to-purple-500' },
  { icon: 'FileBarChart', title: 'Smart Report Builder', description: 'Drag-and-drop report builder with AI-suggested sections and automatic data binding.', gradient: 'from-amber-500 to-orange-500' },
  { icon: 'Shield', title: 'Enterprise Security', description: 'SOC 2 compliant with end-to-end encryption, SSO, and role-based access control.', gradient: 'from-green-500 to-emerald-500' },
  { icon: 'Puzzle', title: 'Seamless Integrations', description: 'Connect to 100+ data sources including databases, APIs, spreadsheets, and cloud storage.', gradient: 'from-pink-500 to-rose-500' },
  { icon: 'Users', title: 'Team Collaboration', description: 'Share insights, annotate findings, and collaborate in real-time with your team.', gradient: 'from-teal-500 to-cyan-500' },
];
