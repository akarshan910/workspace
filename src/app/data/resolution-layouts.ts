import { WidgetConfig } from '../types';

export interface ResolutionLayout {
  id: string;
  name: string;
  resolution: string;
  description: string;
  panels: number;
  gridConfig: {
    cols: number;
    rows: number;
  };
  widgetLayout: Omit<WidgetConfig, 'id' | 'type' | 'title'>[];
}

export const resolutionLayouts: ResolutionLayout[] = [
  {
    id: '1024x768',
    name: 'View 1',
    resolution: '1024 × 768',
    description: 'Standard single monitor layout with 4 panels',
    panels: 4,
    gridConfig: { cols: 8, rows: 6 },
    widgetLayout: [
      { layout: { x: 0, y: 0, w: 4, h: 3 }, state: 'unconfigured' },
      { layout: { x: 4, y: 0, w: 4, h: 3 }, state: 'unconfigured' },
      { layout: { x: 0, y: 3, w: 4, h: 3 }, state: 'unconfigured' },
      { layout: { x: 4, y: 3, w: 4, h: 3 }, state: 'unconfigured' },
    ],
  },
  {
    id: '1280x768',
    name: 'View 2',
    resolution: '1280 × 768',
    description: 'Widescreen layout with 6 panels',
    panels: 6,
    gridConfig: { cols: 12, rows: 6 },
    widgetLayout: [
      { layout: { x: 0, y: 0, w: 4, h: 3 }, state: 'unconfigured' },
      { layout: { x: 4, y: 0, w: 4, h: 3 }, state: 'unconfigured' },
      { layout: { x: 8, y: 0, w: 4, h: 3 }, state: 'unconfigured' },
      { layout: { x: 0, y: 3, w: 4, h: 3 }, state: 'unconfigured' },
      { layout: { x: 4, y: 3, w: 4, h: 3 }, state: 'unconfigured' },
      { layout: { x: 8, y: 3, w: 4, h: 3 }, state: 'unconfigured' },
    ],
  },
  {
    id: '1280x1024',
    name: 'View 3',
    resolution: '1280 × 1024',
    description: 'Tall layout with 6 panels in 2 columns',
    panels: 6,
    gridConfig: { cols: 8, rows: 9 },
    widgetLayout: [
      { layout: { x: 0, y: 0, w: 4, h: 3 }, state: 'unconfigured' },
      { layout: { x: 4, y: 0, w: 4, h: 3 }, state: 'unconfigured' },
      { layout: { x: 0, y: 3, w: 4, h: 3 }, state: 'unconfigured' },
      { layout: { x: 4, y: 3, w: 4, h: 3 }, state: 'unconfigured' },
      { layout: { x: 0, y: 6, w: 4, h: 3 }, state: 'unconfigured' },
      { layout: { x: 4, y: 6, w: 4, h: 3 }, state: 'unconfigured' },
    ],
  },
  {
    id: '1360x768',
    name: 'View 4',
    resolution: '1360 × 768',
    description: 'Wide layout with 8 panels',
    panels: 8,
    gridConfig: { cols: 12, rows: 8 },
    widgetLayout: [
      { layout: { x: 0, y: 0, w: 3, h: 4 }, state: 'unconfigured' },
      { layout: { x: 3, y: 0, w: 3, h: 4 }, state: 'unconfigured' },
      { layout: { x: 6, y: 0, w: 3, h: 4 }, state: 'unconfigured' },
      { layout: { x: 9, y: 0, w: 3, h: 4 }, state: 'unconfigured' },
      { layout: { x: 0, y: 4, w: 3, h: 4 }, state: 'unconfigured' },
      { layout: { x: 3, y: 4, w: 3, h: 4 }, state: 'unconfigured' },
      { layout: { x: 6, y: 4, w: 3, h: 4 }, state: 'unconfigured' },
      { layout: { x: 9, y: 4, w: 3, h: 4 }, state: 'unconfigured' },
    ],
  },
  {
    id: '1920x1080',
    name: 'View 5',
    resolution: '1920 × 1080',
    description: 'Full HD layout with 9 panels',
    panels: 9,
    gridConfig: { cols: 12, rows: 9 },
    widgetLayout: [
      { layout: { x: 0, y: 0, w: 4, h: 3 }, state: 'unconfigured' },
      { layout: { x: 4, y: 0, w: 4, h: 3 }, state: 'unconfigured' },
      { layout: { x: 8, y: 0, w: 4, h: 3 }, state: 'unconfigured' },
      { layout: { x: 0, y: 3, w: 4, h: 3 }, state: 'unconfigured' },
      { layout: { x: 4, y: 3, w: 4, h: 3 }, state: 'unconfigured' },
      { layout: { x: 8, y: 3, w: 4, h: 3 }, state: 'unconfigured' },
      { layout: { x: 0, y: 6, w: 4, h: 3 }, state: 'unconfigured' },
      { layout: { x: 4, y: 6, w: 4, h: 3 }, state: 'unconfigured' },
      { layout: { x: 8, y: 6, w: 4, h: 3 }, state: 'unconfigured' },
    ],
  },
  {
    id: '2560x1440',
    name: 'View 6',
    resolution: '2560 × 1440',
    description: 'Ultra-wide layout with 12 panels',
    panels: 12,
    gridConfig: { cols: 16, rows: 9 },
    widgetLayout: [
      { layout: { x: 0, y: 0, w: 4, h: 3 }, state: 'unconfigured' },
      { layout: { x: 4, y: 0, w: 4, h: 3 }, state: 'unconfigured' },
      { layout: { x: 8, y: 0, w: 4, h: 3 }, state: 'unconfigured' },
      { layout: { x: 12, y: 0, w: 4, h: 3 }, state: 'unconfigured' },
      { layout: { x: 0, y: 3, w: 4, h: 3 }, state: 'unconfigured' },
      { layout: { x: 4, y: 3, w: 4, h: 3 }, state: 'unconfigured' },
      { layout: { x: 8, y: 3, w: 4, h: 3 }, state: 'unconfigured' },
      { layout: { x: 12, y: 3, w: 4, h: 3 }, state: 'unconfigured' },
      { layout: { x: 0, y: 6, w: 4, h: 3 }, state: 'unconfigured' },
      { layout: { x: 4, y: 6, w: 4, h: 3 }, state: 'unconfigured' },
      { layout: { x: 8, y: 6, w: 4, h: 3 }, state: 'unconfigured' },
      { layout: { x: 12, y: 6, w: 4, h: 3 }, state: 'unconfigured' },
    ],
  },
  {
    id: 'compact',
    name: 'Compact View',
    resolution: '1024 × 768',
    description: 'Simple 2-panel layout for small screens',
    panels: 2,
    gridConfig: { cols: 8, rows: 6 },
    widgetLayout: [
      { layout: { x: 0, y: 0, w: 8, h: 3 }, state: 'unconfigured' },
      { layout: { x: 0, y: 3, w: 8, h: 3 }, state: 'unconfigured' },
    ],
  },
  {
    id: 'dual-monitor',
    name: 'Dual Monitor View',
    resolution: '3840 × 1080',
    description: 'Extended layout for dual monitor setup with 16 panels',
    panels: 16,
    gridConfig: { cols: 16, rows: 8 },
    widgetLayout: [
      { layout: { x: 0, y: 0, w: 4, h: 4 }, state: 'unconfigured' },
      { layout: { x: 4, y: 0, w: 4, h: 4 }, state: 'unconfigured' },
      { layout: { x: 8, y: 0, w: 4, h: 4 }, state: 'unconfigured' },
      { layout: { x: 12, y: 0, w: 4, h: 4 }, state: 'unconfigured' },
      { layout: { x: 0, y: 4, w: 4, h: 4 }, state: 'unconfigured' },
      { layout: { x: 4, y: 4, w: 4, h: 4 }, state: 'unconfigured' },
      { layout: { x: 8, y: 4, w: 4, h: 4 }, state: 'unconfigured' },
      { layout: { x: 12, y: 4, w: 4, h: 4 }, state: 'unconfigured' },
    ],
  },
];
