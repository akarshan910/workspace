import { WidgetConfig } from '../../types';
import { EquityMonitor } from './EquityMonitor';
import { IndexTracker } from './IndexTracker';
import { ChartWidget } from './ChartWidget';
import { NewsFeed } from './NewsFeed';
import { PortfolioSummary } from './PortfolioSummary';
import { MarketHours } from './MarketHours';
import { Alerts } from './Alerts';

interface WidgetRendererProps {
  widget: WidgetConfig;
}

export function WidgetRenderer({ widget }: WidgetRendererProps) {
  switch (widget.type) {
    case 'equity-monitor':
      return <EquityMonitor title={widget.title} />;
    case 'index-tracker':
      return <IndexTracker title={widget.title} />;
    case 'chart':
      return <ChartWidget title={widget.title} />;
    case 'news-feed':
      return <NewsFeed title={widget.title} />;
    case 'portfolio-summary':
      return <PortfolioSummary title={widget.title} />;
    case 'commodity-prices':
      return <IndexTracker title={widget.title} />;
    case 'alerts':
      return <Alerts title={widget.title} />;
    case 'market-hours':
      return <MarketHours title={widget.title} />;
    case 'performance-chart':
      return <ChartWidget title={widget.title} />;
    case 'factor-drill':
      return <PortfolioSummary title={widget.title} />;
    case 'visualize':
      return <ChartWidget title={widget.title} />;
    default:
      return (
        <div className="h-full bg-[#0f0f0f] border border-gray-800 rounded flex items-center justify-center">
          <p className="text-gray-500 text-sm">Widget type not implemented</p>
        </div>
      );
  }
}