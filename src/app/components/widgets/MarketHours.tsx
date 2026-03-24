import { Maximize2, Download, Clock } from 'lucide-react';
import { Button } from '../ui/button';
import { toast } from 'sonner';

const mockMarkets = [
  { name: 'New York', timezone: 'EST', status: 'Open', time: '14:32', statusColor: 'text-green-500' },
  { name: 'London', timezone: 'GMT', status: 'Closed', time: '19:32', statusColor: 'text-gray-500' },
  { name: 'Tokyo', timezone: 'JST', status: 'Closed', time: '03:32', statusColor: 'text-gray-500' },
  { name: 'Hong Kong', timezone: 'HKT', status: 'Closed', time: '02:32', statusColor: 'text-gray-500' },
];

interface MarketHoursProps {
  title: string;
}

export function MarketHours({ title }: MarketHoursProps) {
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
        {mockMarkets.map((market) => (
          <div
            key={market.name}
            className="p-3 bg-[#1a1a1a] border border-gray-800 rounded hover:border-gray-700 transition-colors"
          >
            <div className="flex items-center justify-between mb-2 gap-2">
              <div className="min-w-0">
                <div className="text-sm font-medium text-white truncate">{market.name}</div>
                <div className="text-xs text-gray-500">{market.timezone}</div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <Clock className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-300 whitespace-nowrap">{market.time}</span>
              </div>
            </div>
            <div className={`text-xs font-medium ${market.statusColor}`}>
              {market.status}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}