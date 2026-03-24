import { Maximize2, Download } from 'lucide-react';
import { Button } from '../ui/button';
import { toast } from 'sonner';

const mockData = [
  { name: 'S&P 500', symbol: 'SPX', value: 5127.79, change: 23.45, changePercent: 0.46 },
  { name: 'Dow Jones', symbol: 'DJI', value: 38790.43, change: -124.32, changePercent: -0.32 },
  { name: 'NASDAQ', symbol: 'IXIC', value: 16103.45, change: 87.23, changePercent: 0.54 },
  { name: 'Russell 2000', symbol: 'RUT', value: 2042.18, change: 12.45, changePercent: 0.61 },
];

interface IndexTrackerProps {
  title: string;
}

export function IndexTracker({ title }: IndexTrackerProps) {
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
      <div className="flex-1 p-3 space-y-2 overflow-auto">
        {mockData.map((index) => (
          <div
            key={index.name}
            className="p-3 bg-[#1a1a1a] border border-gray-800 rounded hover:border-gray-700 transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-gray-400 truncate mr-2">{index.name}</span>
              <span
                className={`text-xs font-medium whitespace-nowrap ${
                  index.changePercent > 0 ? 'text-green-500' : 'text-red-500'
                }`}
              >
                {index.changePercent > 0 ? '+' : ''}
                {index.changePercent.toFixed(2)}%
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-base font-medium text-white truncate mr-2">
                {index.value.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </span>
              <span
                className={`text-xs whitespace-nowrap ${
                  index.change > 0 ? 'text-green-500' : 'text-red-500'
                }`}
              >
                {index.change > 0 ? '+' : ''}
                {index.change.toFixed(2)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}