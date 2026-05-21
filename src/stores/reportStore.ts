import { create } from 'zustand';
import type { Report, ReportSection, SectionTemplate, SectionContent } from '@/types';
import { sectionTemplates, sampleReports } from '@/services/mockData';

interface ReportState {
  currentReport: Report | null;
  reports: Report[];
  templates: SectionTemplate[];
  selectedSectionId: string | null;
  previewMode: boolean;
  exportDialogOpen: boolean;
  addSection: (templateId: string, afterIndex?: number) => void;
  updateSection: (id: string, updates: Partial<ReportSection>) => void;
  deleteSection: (id: string) => void;
  reorderSections: (fromIndex: number, toIndex: number) => void;
  selectSection: (id: string | null) => void;
  togglePreview: () => void;
  setExportDialogOpen: (open: boolean) => void;
  createNewReport: () => void;
  loadReport: (id: string) => void;
  saveReport: () => Promise<void>;
}

let sectionCounter = 100;

export const useReportStore = create<ReportState>((set, get) => ({
  currentReport: sampleReports[0] || null,
  reports: sampleReports,
  templates: sectionTemplates,
  selectedSectionId: null,
  previewMode: false,
  exportDialogOpen: false,
  addSection: (templateId, afterIndex) => {
    const template = get().templates.find(t => t.id === templateId);
    if (!template || !get().currentReport) return;
    sectionCounter++;
    const newSection: ReportSection = {
      id: `s-new-${sectionCounter}`,
      type: template.type,
      title: template.name,
      content: template.defaultContent,
      order: afterIndex !== undefined ? afterIndex + 1 : get().currentReport!.sections.length,
      settings: { visible: true, locked: false },
    };
    set((state) => {
      const sections = [...(state.currentReport?.sections || [])];
      if (afterIndex !== undefined) {
        sections.splice(afterIndex + 1, 0, newSection);
      } else {
        sections.push(newSection);
      }
      // Reorder
      sections.forEach((s, i) => { s.order = i; });
      return { currentReport: state.currentReport ? { ...state.currentReport, sections } : null };
    });
  },
  updateSection: (id, updates) => set((state) => {
    if (!state.currentReport) return state;
    return {
      currentReport: {
        ...state.currentReport,
        sections: state.currentReport.sections.map(s => s.id === id ? { ...s, ...updates } : s),
      },
    };
  }),
  deleteSection: (id) => set((state) => {
    if (!state.currentReport) return state;
    const sections = state.currentReport.sections.filter(s => s.id !== id);
    sections.forEach((s, i) => { s.order = i; });
    return {
      currentReport: { ...state.currentReport, sections },
      selectedSectionId: state.selectedSectionId === id ? null : state.selectedSectionId,
    };
  }),
  reorderSections: (fromIndex, toIndex) => set((state) => {
    if (!state.currentReport) return state;
    const sections = [...state.currentReport.sections];
    const [moved] = sections.splice(fromIndex, 1);
    sections.splice(toIndex, 0, moved);
    sections.forEach((s, i) => { s.order = i; });
    return { currentReport: { ...state.currentReport, sections } };
  }),
  selectSection: (id) => set({ selectedSectionId: id }),
  togglePreview: () => set((state) => ({ previewMode: !state.previewMode })),
  setExportDialogOpen: (open) => set({ exportDialogOpen: open }),
  createNewReport: () => {
    sectionCounter++;
    const newReport: Report = {
      id: `rpt-new-${sectionCounter}`,
      title: 'Untitled Report',
      sections: [
        { id: `s-new-${sectionCounter + 1}`, type: 'header', title: undefined, content: { type: 'header', text: 'Untitled Report', level: 1 }, order: 0, settings: { visible: true, locked: false } },
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: 'draft',
      author: { id: 'u-001', name: 'Sarah Chen', email: 'sarah@nexusai.com', role: 'analyst' },
    };
    set({ currentReport: newReport, selectedSectionId: null, previewMode: false });
  },
  loadReport: (id) => {
    const report = get().reports.find(r => r.id === id) || null;
    set({ currentReport: report, selectedSectionId: null, previewMode: false });
  },
  saveReport: async () => {
    await new Promise(r => setTimeout(r, 500));
    set((state) => {
      if (!state.currentReport) return state;
      const updated = { ...state.currentReport, updatedAt: new Date().toISOString() };
      const reports = state.reports.map(r => r.id === updated.id ? updated : r);
      if (!reports.find(r => r.id === updated.id)) reports.push(updated);
      return { currentReport: updated, reports };
    });
  },
}));
