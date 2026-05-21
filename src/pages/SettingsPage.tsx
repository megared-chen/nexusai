import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Key, Bell, CreditCard, Copy, Trash2, Plus, Check } from 'lucide-react';
import { GlassCard, GlassButton, GlassInput, GlassTabs } from '@/components/ui';
import { mockUserProfile, mockAPIKeys, mockPreferences, mockBillingInfo } from '@/services/mockData';
import { cn, formatCurrency } from '@/utils';

const tabs = [
  { id: 'profile', label: 'Profile', icon: <User size={16} /> },
  { id: 'api-keys', label: 'API Keys', icon: <Key size={16} /> },
  { id: 'notifications', label: 'Notifications', icon: <Bell size={16} /> },
  { id: 'billing', label: 'Billing', icon: <CreditCard size={16} /> },
];

export function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');
  const [profile] = useState(mockUserProfile);
  const [copied, setCopied] = useState('');
  const copyKey = (id: string) => { setCopied(id); setTimeout(() => setCopied(''), 2000); };
  return (
    <div className="flex flex-col lg:flex-row gap-6">
      <div className="lg:w-48 shrink-0">
        <GlassTabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} className="lg:flex-col" />
      </div>
      <div className="flex-1">
        {activeTab === 'profile' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <GlassCard>
              <h3 className="text-lg font-semibold text-nexus-text mb-6">Profile Settings</h3>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-nexus-primary to-nexus-secondary flex items-center justify-center text-white text-xl font-bold">SC</div>
                <div>
                  <p className="text-sm font-medium text-nexus-text">{profile.name}</p>
                  <p className="text-xs text-nexus-muted">{profile.email}</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <GlassInput label="Full Name" defaultValue={profile.name} />
                <GlassInput label="Email" defaultValue={profile.email} type="email" />
                <GlassInput label="Role" defaultValue={profile.role} />
                <GlassInput label="Company" defaultValue={profile.company} />
              </div>
              <div className="flex justify-end mt-6"><GlassButton>Save Changes</GlassButton></div>
            </GlassCard>
          </motion.div>
        )}
        {activeTab === 'api-keys' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <GlassCard>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-nexus-text">API Keys</h3>
                <GlassButton size="sm" icon={Plus}>Generate New Key</GlassButton>
              </div>
              <div className="space-y-3">
                {mockAPIKeys.map(key => (
                  <div key={key.id} className="flex items-center justify-between p-4 rounded-xl border border-white/10 hover:bg-white/5 transition-colors">
                    <div>
                      <p className="text-sm font-medium text-nexus-text">{key.name}</p>
                      <p className="text-xs text-nexus-muted font-mono mt-0.5">{key.keyPreview}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => copyKey(key.id)} className="p-2 rounded-lg hover:bg-white/10 text-nexus-muted">
                        {copied === key.id ? <Check size={16} className="text-nexus-success" /> : <Copy size={16} />}
                      </button>
                      <button className="p-2 rounded-lg hover:bg-white/10 text-nexus-muted hover:text-nexus-danger"><Trash2 size={16} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        )}
        {activeTab === 'notifications' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <GlassCard>
              <h3 className="text-lg font-semibold text-nexus-text mb-6">Notification Preferences</h3>
              <div className="space-y-4">
                {Object.entries(mockPreferences.notifications).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
                    <div>
                      <p className="text-sm font-medium text-nexus-text capitalize">{key.replace(/([A-Z])/g, ' $1')}</p>
                    </div>
                    <button className={cn('w-11 h-6 rounded-full transition-colors relative', value ? 'bg-nexus-primary' : 'bg-white/10')}>
                      <div className={cn('w-5 h-5 rounded-full bg-white transition-transform absolute top-0.5', value ? 'translate-x-5' : 'translate-x-0.5')} />
                    </button>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        )}
        {activeTab === 'billing' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <GlassCard>
              <h3 className="text-lg font-semibold text-nexus-text mb-4">Current Plan</h3>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-xl font-bold text-nexus-text">{mockBillingInfo.currentPlan.name}</p>
                  <p className="text-sm text-nexus-muted">{formatCurrency(mockBillingInfo.currentPlan.price)}/month</p>
                </div>
                <GlassButton variant="secondary" size="sm">Upgrade Plan</GlassButton>
              </div>
            </GlassCard>
          </motion.div>
        )}
      </div>
    </div>
  );
}