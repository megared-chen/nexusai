import type { User } from './common.types';
import type { ChartConfig } from './analysis.types';

export type SectionType = 'header' | 'text' | 'chart' | 'table' | 'insight' | 'metrics' | 'divider';

export interface Report {
  id: string;
  title: string;
  description?: string;
  sections: ReportSection[];
  createdAt: string;
  updatedAt: string;
  status: 'draft' | 'published';
  author: User;
}

export interface ReportSection {
  id: string;
  type: SectionType;
  title?: string;
  content: SectionContent;
  order: number;
  settings: SectionSettings;
}

export type SectionContent =
  | { type: 'header'; text: string; level: 1 | 2 | 3 }
  | { type: 'text'; html: string }
  | { type: 'chart'; chartConfig: ChartConfig; chartType: string }
  | { type: 'table'; data: Record<string, unknown>[]; columns: string[] }
  | { type: 'insight'; insightId: string }
  | { type: 'metrics'; metricIds: string[] }
  | { type: 'divider'; style: 'line' | 'space' | 'dots' };

export interface SectionSettings {
  visible: boolean;
  locked: boolean;
  backgroundColor?: string;
}

export interface SectionTemplate {
  id: string;
  type: SectionType;
  name: string;
  description: string;
  icon: string;
  defaultContent: SectionContent;
}

export type ExportFormat = 'pdf' | 'pptx' | 'docx' | 'png' | 'link';
