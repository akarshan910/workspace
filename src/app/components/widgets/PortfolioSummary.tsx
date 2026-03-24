import { Maximize2, Download, TrendingUp } from 'lucide-react';
import { Button } from '../ui/button';
import { toast } from 'sonner';

interface PortfolioSummaryProps {
  title: string;
}

export function PortfolioSummary({ title }: PortfolioSummaryProps) {
  const handleDownload = () => {
    toast.success('Download will be started soon');
  };

  return (
    <div className="h-full bg-[#0f0f0f] border border-gray-800 rounded flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-gray-800 flex-shrink-0">
        <h3 className="text-sm font-medium text-white truncate">{title}</h3>
        <div className="flex items-center gap-1 flex-shrink-0">
          <Button variant="ghost" size="icon" className="w-6 h-6" onClick={handleDownload}>
            <Download className="w-3 h-3 text-gray-400" />
          </Button>
          <Button variant="ghost" size="icon" className="w-6 h-6">
            <Maximize2 className="w-3 h-3 text-gray-400" />
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-4 space-y-4 overflow-auto">
        {/* Main Metric */}
        <div className="p-3 bg-blue-600/10 border border-blue-600/30 rounded">
          <div className="text-xs text-gray-400 mb-1">% Idio (absolute)</div>
          <div className="text-2xl font-bold text-blue-400">83.2%</div>
        </div>

        {/* Grid Metrics */}
        <div className="grid grid-cols-2 gap-2">
          <div className="p-2 bg-[#1a1a1a] border border-gray-800 rounded">
            <div className="text-[10px] text-gray-400 mb-1 line-clamp-2">% Idio/History of Book Var</div>
            <div className="text-sm font-medium text-white">83.2%</div>
          </div>
          <div className="p-2 bg-[#1a1a1a] border border-gray-800 rounded">
            <div className="text-[10px] text-gray-400 mb-1">Total Gross ($M)</div>
            <div className="text-sm font-medium text-white">$21</div>
          </div>
          <div className="p-2 bg-[#1a1a1a] border border-gray-800 rounded">
            <div className="text-[10px] text-gray-400 mb-1">Predicted Beta ($M)</div>
            <div className="text-sm font-medium text-white">0.04x</div>
          </div>
          <div className="p-2 bg-[#1a1a1a] border border-gray-800 rounded">
            <div className="text-[10px] text-gray-400 mb-1">Net Length (%)</div>
            <div className="text-sm font-medium text-white">$774.6</div>
          </div>
        </div>

        {/* Additional Metrics */}
        <div className="space-y-2">
          <div className="flex justify-between items-center gap-2">
            <span className="text-xs text-gray-400 truncate">Portfolio Var (% annual)</span>
            <span className="text-xs text-white font-medium whitespace-nowrap">6.5%</span>
          </div>
          <div className="flex justify-between items-center gap-2">
            <span className="text-xs text-gray-400 truncate">Effective | Total Longs</span>
            <span className="text-xs text-white font-medium whitespace-nowrap">8.6 | 9</span>
          </div>
          <div className="flex justify-between items-center gap-2">
            <span className="text-xs text-gray-400 truncate">Effective | Total Shorts</span>
            <span className="text-xs text-white font-medium whitespace-nowrap">8.6 | 9</span>
          </div>
          <div className="flex justify-between items-center gap-2">
            <span className="text-xs text-gray-400 truncate">Top 10 Positions % Total Variance</span>
            <span className="text-xs text-white font-medium whitespace-nowrap">80%</span>
          </div>
          <div className="flex justify-between items-center gap-2">
            <span className="text-xs text-gray-400 truncate">Top 10 Positions % Book Var</span>
            <span className="text-xs text-white font-medium whitespace-nowrap">80%</span>
          </div>
          <div className="flex justify-between items-center gap-2">
            <span className="text-xs text-gray-400 truncate">Portfolio Beta</span>
            <span className="text-xs text-white font-medium whitespace-nowrap">NA</span>
          </div>
        </div>
      </div>
    </div>
  );
}