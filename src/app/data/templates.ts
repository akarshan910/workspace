import { WorkspaceTemplate } from '../types';

export const templates: WorkspaceTemplate[] = [
  {
    id: 'portfolio-analysis',
    name: 'Portfolio Analysis',
    description: 'Comprehensive workspace for portfolio managers and analysts featuring real-time performance tracking, holdings monitoring, factor analysis, and customizable visualizations. Monitor portfolio P&L, benchmark comparisons, asset allocation, and risk metrics across multiple views designed for institutional portfolio management.',
    category: 'Portfolio',
    requiredGlobalSettings: ['benchmark'],
    defaultPages: [
      {
        name: 'Overview',
        canvasDimensions: { cols: 8, rows: 6 },
        widgets: [
          {
            id: 'ps-1',
            type: 'portfolio-summary',
            title: 'Summary',
            layout: { x: 0, y: 0, w: 3, h: 3 },
          },
          {
            id: 'pc-1',
            type: 'performance-chart',
            title: 'Performance',
            layout: { x: 3, y: 0, w: 5, h: 3 },
          },
          {
            id: 'em-1',
            type: 'equity-monitor',
            title: 'Holdings',
            layout: { x: 0, y: 3, w: 4, h: 3 },
          },
        ],
      },
      {
        name: 'Analysis',
        canvasDimensions: { cols: 8, rows: 4 },
        widgets: [
          {
            id: 'fd-1',
            type: 'factor-drill',
            title: 'Factor Drill Down',
            layout: { x: 0, y: 0, w: 4, h: 4 },
          },
          {
            id: 'viz-1',
            type: 'visualize',
            title: 'Visualize',
            layout: { x: 4, y: 0, w: 4, h: 4 },
          },
        ],
      },
    ],
  },
  {
    id: 'single-stock',
    name: 'Single Stock Analysis',
    description: 'Complete equity research environment for deep-dive security analysis. Features real-time price monitoring, technical charting with indicators, news and earnings tracking, fundamental metrics, factor analysis, and competitive positioning. Perfect for equity researchers, traders, and portfolio managers conducting thorough single-name analysis.',
    category: 'Research',
    requiredGlobalSettings: ['security'],
    defaultPages: [
      {
        name: 'Overview',
        canvasDimensions: { cols: 8, rows: 6 },
        widgets: [
          {
            id: 'em-1',
            type: 'equity-monitor',
            title: 'Price Monitor',
            layout: { x: 0, y: 0, w: 3, h: 2 },
          },
          {
            id: 'chart-1',
            type: 'chart',
            title: 'Price Chart',
            layout: { x: 3, y: 0, w: 5, h: 4 },
          },
          {
            id: 'news-1',
            type: 'news-feed',
            title: 'Company News',
            layout: { x: 0, y: 2, w: 3, h: 4 },
          },
        ],
      },
      {
        name: 'Technical Analysis',
        canvasDimensions: { cols: 12, rows: 6 },
        widgets: [
          {
            id: 'chart-2',
            type: 'chart',
            title: 'Technical Chart',
            layout: { x: 0, y: 0, w: 6, h: 4 },
          },
          {
            id: 'pc-1',
            type: 'performance-chart',
            title: 'Performance vs Market',
            layout: { x: 6, y: 0, w: 6, h: 4 },
          },
          {
            id: 'em-2',
            type: 'equity-monitor',
            title: 'Trade Data',
            layout: { x: 0, y: 4, w: 6, h: 2 },
          },
        ],
      },
      {
        name: 'Fundamental Analysis',
        canvasDimensions: { cols: 12, rows: 7 },
        widgets: [
          {
            id: 'fd-1',
            type: 'factor-drill',
            title: 'Factor Exposures',
            layout: { x: 0, y: 0, w: 6, h: 4 },
          },
          {
            id: 'viz-1',
            type: 'visualize',
            title: 'Sector Comparison',
            layout: { x: 6, y: 0, w: 6, h: 4 },
          },
          {
            id: 'ps-2',
            type: 'portfolio-summary',
            title: 'Financial Metrics',
            layout: { x: 0, y: 4, w: 4, h: 3 },
          },
          {
            id: 'news-2',
            type: 'news-feed',
            title: 'Analyst Reports',
            layout: { x: 4, y: 4, w: 4, h: 3 },
          },
        ],
      },
    ],
  },
  {
    id: 'market-monitor',
    name: 'Market Monitor',
    description: 'Multi-asset class market surveillance workspace covering global equities, fixed income, commodities, and foreign exchange. Track major indices, commodity prices, market hours across time zones, and breaking news in one integrated view. Ideal for traders and analysts who need comprehensive market oversight.',
    category: 'Market Data',
    defaultPages: [
      {
        name: 'Global Markets',
        canvasDimensions: { cols: 8, rows: 6 },
        widgets: [
          {
            id: 'it-1',
            type: 'index-tracker',
            title: 'Major Indices',
            layout: { x: 0, y: 0, w: 3, h: 2 },
          },
          {
            id: 'cp-1',
            type: 'commodity-prices',
            title: 'Commodities',
            layout: { x: 3, y: 0, w: 3, h: 2 },
          },
          {
            id: 'mh-1',
            type: 'market-hours',
            title: 'Market Hours',
            layout: { x: 6, y: 0, w: 2, h: 2 },
          },
          {
            id: 'chart-1',
            type: 'chart',
            title: 'Chart',
            layout: { x: 0, y: 2, w: 5, h: 4 },
          },
          {
            id: 'news-1',
            type: 'news-feed',
            title: 'Market News',
            layout: { x: 5, y: 2, w: 3, h: 4 },
          },
        ],
      },
    ],
  },
  {
    id: 'news-focus',
    name: 'News & Alerts',
    description: 'Real-time information management workspace optimized for staying ahead of market-moving events. Combines breaking news from premium sources, customizable price alerts, and watchlist monitoring in a streamlined layout. Essential for active traders and analysts who need instant awareness of important developments.',
    category: 'News & Alerts',
    defaultPages: [
      {
        name: 'Main',
        canvasDimensions: { cols: 8, rows: 5 },
        widgets: [
          {
            id: 'news-1',
            type: 'news-feed',
            title: 'Breaking News',
            layout: { x: 0, y: 0, w: 4, h: 5 },
          },
          {
            id: 'alerts-1',
            type: 'alerts',
            title: 'Price Alerts',
            layout: { x: 4, y: 0, w: 4, h: 3 },
          },
          {
            id: 'em-1',
            type: 'equity-monitor',
            title: 'Watchlist',
            layout: { x: 4, y: 3, w: 4, h: 2 },
          },
        ],
      },
    ],
  },
];