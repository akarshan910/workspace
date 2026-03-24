// Core types for Arcana Workspace

export type AccessType = 'view' | 'edit' | 'admin';

export interface SharedUser {
  email: string;
  accessType: AccessType;
  addedAt: string;
}

export type WidgetType = 
  | 'equity-monitor'
  | 'index-tracker'
  | 'commodity-prices'
  | 'chart'
  | 'news-feed'
  | 'alerts'
  | 'market-hours'
  | 'portfolio-summary'
  | 'performance-chart'
  | 'factor-drill'
  | 'visualize'
  | 'market-depth'
  | 'watchlist'
  | 'economic-calendar'
  | 'research'
  | 'heatmap'
  | 'price-chart'
  | 'portfolio'
  | 'performance';

export type WidgetState = 'unconfigured' | 'configured';
export type WorkspaceState = 'draft' | 'saved';
export type PageState = 'draft' | 'saved';

export interface WidgetConfig {
  id: string;
  type: WidgetType;
  title: string;
  layout: {
    x: number;
    y: number;
    w: number;
    h: number;
  };
  config?: Record<string, any>;
  state?: WidgetState; // unconfigured or configured
  grouping?: string; // for linked widgets (V2)
}

export interface Page {
  id: string;
  name: string;
  widgets: WidgetConfig[];
  state?: PageState; // draft or saved
  isDraft?: boolean; // deprecated, use state
  canvasDimensions?: {
    cols: number;
    rows: number;
  }; // optional canvas grid dimensions
}

export interface Workspace {
  id: string;
  name: string;
  pages: Page[];
  globalSettings?: {
    security?: string;
    benchmark?: string;
    filterType?: 'security' | 'benchmark' | 'index';
    filterValue?: string;
  };
  isDraft: boolean;
  isActive: boolean;
  state?: WorkspaceState; // draft or saved
  version?: number; // version tracking
  hasUnsavedChanges?: boolean; // track unsaved changes separately
  templateId?: string; // if created from template
  sharedUsers?: SharedUser[]; // users with access to this workspace
}

export interface WorkspaceTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  defaultPages: Omit<Page, 'id'>[];
  requiredGlobalSettings?: string[];
}

export type WidgetCategory = 
  | 'Market Data'
  | 'Portfolio'
  | 'Analysis'
  | 'News & Alerts'
  | 'Research';

export interface WidgetDefinition {
  type: WidgetType;
  name: string;
  category: WidgetCategory;
  description: string;
  defaultSize: { w: number; h: number };
  minSize: { w: number; h: number };
}