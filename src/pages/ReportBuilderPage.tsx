import { motion } from 'framer-motion';
import { Eye, Download, Save, Trash2, ChevronUp, ChevronDown, FileText, BarChart3, Table, Lightbulb, Minus } from 'lucide-react';
import { GlassCard, GlassButton, GlassModal } from '@/components/ui';
import { useReportStore } from '@/stores';
import { cn } from '@/utils';

const sectionIcons: Record<string, any> = { header: FileText, text: FileText, chart: BarChart3, table: Table, insight: Lightbulb, metrics: BarChart3, divider: Minus };

export function ReportBuilderPage() {
  const { currentReport, templates, selectedSectionId, selectSection, previewMode, togglePreview,
    addSection, deleteSection, reorderSections, exportDialogOpen, setExportDialogOpen, saveReport, createNewReport } = useReportStore();
  if (!currentReport) {
    return (
      <GlassCard className="text-center py-16">
        <FileText size={48} className="mx-auto text-nexus-muted mb-4" />
        <h3 className="text-lg font-semibold text-nexus-text mb-2">No Report Selected</h3>
        <p className="text-sm text-nexus-muted mb-6">Create a new report to get started.</p>
        <GlassButton onClick={createNewReport}>Create New Report</GlassButton>
      </GlassCard>
    );
  }
  return (
    <div className="flex gap-6 h-[calc(100vh-180px)]">
      <div className="hidden lg:block w-[220px] shrink-0">
        <GlassCard className="h-full overflow-y-auto">
          <h3 className="text-sm font-semibold text-nexus-text mb-3">Add Section</h3>
          <div className="space-y-2">
            {templates.map(t => {
              const Icon = sectionIcons[t.type] || FileText;
              return (
                <button key={t.id} onClick={() => addSection(t.id)}
                  className="w-full flex items-center gap-2.5 p-2.5 rounded-xl border border-white/10 hover:bg-white/5 text-left transition-colors">
                  <Icon size={16} className="text-nexus-muted shrink-0" />
                  <div><p className="text-xs font-medium text-nexus-text">{t.name}</p><p className="text-[10px] text-nexus-muted">{t.description}</p></div>
                </button>
              );
            })}
          </div>
        </GlassCard>
      </div>
      <div className="flex-1 flex flex-col min-w-0">
        <div className="flex items-center justify-between mb-4">
          <input type="text" defaultValue={currentReport.title} className="bg-transparent text-xl font-bold text-nexus-text border-none outline-none" />
          <div className="flex items-center gap-2">
            <GlassButton variant="ghost" size="sm" icon={Save} onClick={saveReport}>Save</GlassButton>
            <GlassButton variant="ghost" size="sm" icon={Eye} onClick={togglePreview}>{previewMode ? 'Edit' : 'Preview'}</GlassButton>
            <GlassButton size="sm" icon={Download} onClick={() => setExportDialogOpen(true)}>Export</GlassButton>
          </div>
        </div>
        <GlassCard className="flex-1 overflow-y-auto" padding="lg">
          <div className="max-w-3xl mx-auto space-y-4">
            {currentReport.sections.map((section, idx) => {
              const Icon = sectionIcons[section.type] || FileText;
              const isSelected = selectedSectionId === section.id;
              return (
                <motion.div key={section.id} layout
                  className={cn('group relative p-4 rounded-xl border transition-all cursor-pointer',
                    isSelected ? 'border-nexus-primary/50 bg-nexus-primary/5' : 'border-white/5 hover:border-white/10')}
                  onClick={() => selectSection(section.id)}>
                  <div className="absolute -left-8 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col gap-1">
                    {idx > 0 && <button onClick={e => { e.stopPropagation(); reorderSections(idx, idx - 1); }} className="p-0.5 text-nexus-muted hover:text-nexus-text"><ChevronUp size={14} /></button>}
                    {idx < currentReport.sections.length - 1 && <button onClick={e => { e.stopPropagation(); reorderSections(idx, idx + 1); }} className="p-0.5 text-nexus-muted hover:text-nexus-text"><ChevronDown size={14} /></button>}
                  </div>
                  <div className="absolute -right-8 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={e => { e.stopPropagation(); deleteSection(section.id); }} className="p-0.5 text-nexus-muted hover:text-nexus-danger"><Trash2 size={14} /></button>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <Icon size={14} className="text-nexus-muted" />
                    <span className="text-xs text-nexus-muted capitalize">{section.type} Section</span>
                  </div>
                  {section.type === 'header' && <h2 className="text-lg font-semibold text-nexus-text">{(section.content as any).text}</h2>}
                  {section.type === 'chart' && <div className="h-32 bg-white/5 rounded-lg flex items-center justify-center"><BarChart3 size={32} className="text-nexus-muted/30" /></div>}
                  {section.type === 'divider' && <hr className="border-white/10" />}
                </motion.div>
              );
            })}
          </div>
        </GlassCard>
        <div className="flex items-center justify-between mt-2 text-xs text-nexus-muted">
          <span>{currentReport.sections.length} sections</span>
          <span>Last saved: {new Date(currentReport.updatedAt).toLocaleString()}</span>
        </div>
      </div>
      <GlassModal isOpen={exportDialogOpen} onClose={() => setExportDialogOpen(false)} title="Export Report" size="md">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {['PDF', 'PowerPoint', 'Word', 'PNG', 'Share Link'].map(fmt => (
            <button key={fmt} onClick={() => setExportDialogOpen(false)}
              className="p-4 rounded-xl border border-white/10 hover:bg-white/5 hover:border-nexus-primary/30 transition-all text-center">
              <Download size={24} className="mx-auto text-nexus-muted mb-2" />
              <p className="text-sm font-medium text-nexus-text">{fmt}</p>
            </button>
          ))}
        </div>
      </GlassModal>
    </div>
  );
}