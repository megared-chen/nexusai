import { Hexagon } from 'lucide-react';

const links = {
  Product: ['Features', 'Pricing', 'Integrations', 'Changelog'],
  Resources: ['Documentation', 'API Reference', 'Blog', 'Community'],
  Company: ['About', 'Careers', 'Contact', 'Press'],
  Legal: ['Privacy', 'Terms', 'Security', 'GDPR'],
};

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Hexagon className="text-nexus-primary" size={24} />
              <span className="text-lg font-bold text-nexus-text">NexusAI</span>
            </div>
            <p className="text-sm text-nexus-muted">AI-powered data intelligence platform for modern teams.</p>
          </div>
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-nexus-text mb-4">{category}</h4>
              <ul className="space-y-2">
                {items.map(item => (
                  <li key={item}><a href="#" className="text-sm text-nexus-muted hover:text-nexus-text transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-nexus-muted">2026 NexusAI Inc. All rights reserved.</p>
          <div className="flex gap-4">
            {['Twitter', 'LinkedIn', 'GitHub'].map(s => (
              <a key={s} href="#" className="text-xs text-nexus-muted hover:text-nexus-text transition-colors">{s}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
