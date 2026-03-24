import { Workspace, WidgetConfig } from '../types';

export function createOptimizedWorkspace(): Workspace {
  const screenWidth = window.innerWidth;
  const screenHeight = window.innerHeight;
  
  // Determine layout based on screen size
  let widgets: Omit<WidgetConfig, 'id'>[] = [];
  
  if (screenWidth >= 1920) {
    // Large desktop - 4x3 grid layout
    widgets = [
      { type: 'equity-monitor', title: 'Equity Monitor', layout: { x: 0, y: 0, w: 6, h: 4 } },
      { type: 'chart', title: 'Price Chart', layout: { x: 6, y: 0, w: 6, h: 4 } },
      { type: 'news-feed', title: 'Market News', layout: { x: 0, y: 4, w: 4, h: 4 } },
      { type: 'portfolio-summary', title: 'Portfolio', layout: { x: 4, y: 4, w: 4, h: 4 } },
      { type: 'alerts', title: 'Alerts', layout: { x: 8, y: 4, w: 4, h: 4 } },
    ];
  } else if (screenWidth >= 1280) {
    // Medium desktop - 3x2 grid layout
    widgets = [
      { type: 'equity-monitor', title: 'Equity Monitor', layout: { x: 0, y: 0, w: 6, h: 4 } },
      { type: 'chart', title: 'Price Chart', layout: { x: 6, y: 0, w: 6, h: 4 } },
      { type: 'news-feed', title: 'Market News', layout: { x: 0, y: 4, w: 6, h: 4 } },
      { type: 'portfolio-summary', title: 'Portfolio', layout: { x: 6, y: 4, w: 6, h: 4 } },
    ];
  } else if (screenWidth >= 768) {
    // Tablet - 2x2 grid layout
    widgets = [
      { type: 'equity-monitor', title: 'Equity Monitor', layout: { x: 0, y: 0, w: 6, h: 4 } },
      { type: 'chart', title: 'Price Chart', layout: { x: 6, y: 0, w: 6, h: 4 } },
      { type: 'news-feed', title: 'Market News', layout: { x: 0, y: 4, w: 12, h: 4 } },
    ];
  } else {
    // Mobile - single column layout
    widgets = [
      { type: 'equity-monitor', title: 'Equity Monitor', layout: { x: 0, y: 0, w: 12, h: 4 } },
      { type: 'chart', title: 'Price Chart', layout: { x: 0, y: 4, w: 12, h: 4 } },
      { type: 'news-feed', title: 'Market News', layout: { x: 0, y: 8, w: 12, h: 4 } },
    ];
  }
  
  const workspace: Workspace = {
    id: `ws-${Date.now()}`,
    name: 'Optimized Workspace',
    pages: [
      {
        id: `page-${Date.now()}`,
        name: 'Dashboard',
        widgets: widgets.map((w, i) => ({
          ...w,
          id: `widget-${Date.now()}-${i}`,
          state: 'unconfigured',
        })),
        state: 'draft',
      },
    ],
    isDraft: true,
    isActive: true,
    hasUnsavedChanges: true,
    state: 'draft',
    version: 1,
  };
  
  return workspace;
}
