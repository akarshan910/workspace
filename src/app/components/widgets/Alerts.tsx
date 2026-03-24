import { Maximize2, Download, Bell, Plus } from 'lucide-react';
import { Button } from '../ui/button';
import { toast } from 'sonner';

const mockAlerts = [
  {
    id: 1,
    symbol: 'AAPL',
    condition: 'Price > $185',
    currentPrice: 182.45,
    target: 185,
    active: true,
  },
  {
    id: 2,
    symbol: 'NVDA',
    condition: 'Price < $850',
    currentPrice: 875.28,
    target: 850,
    active: true,
  },
  {
    id: 3,
    symbol: 'MSFT',
    condition: 'Price > $420',
    currentPrice: 412.78,
    target: 420,
    active: true,
  },
];

interface AlertsProps {
  title: string;
}

export function Alerts({ title }: AlertsProps) {
  const handleDownload = () => {
    toast.success('Download will be started soon');
  };

  return (
    <div className="h-full bg-[#0f0f0f] border border-gray-800 rounded flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-gray-800 flex-shrink-0">
        <h3 className="text-sm font-medium text-white truncate">{title}</h3>
        <div className="flex items-center gap-1 flex-shrink-0">
          <Button variant="ghost" size="sm" className="h-6 px-2 text-xs text-blue-400 hidden sm:inline-flex">
            <Plus className="w-3 h-3 mr-1" />
            Add Alert
          </Button>
          <Button variant="ghost" size="icon" className="w-6 h-6 sm:hidden">
            <Plus className="w-3 h-3 text-blue-400" />
          </Button>
          <Button variant="ghost" size="icon" className="w-6 h-6" onClick={handleDownload}>
            <Download className="w-3 h-3 text-gray-400" />
          </Button>
          <Button variant="ghost" size="icon" className="w-6 h-6">
            <Maximize2 className="w-3 h-3 text-gray-400" />
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-3 space-y-2">
          {mockAlerts.map((alert) => (
            <div
              key={alert.id}
              className="p-3 bg-[#1a1a1a] border border-gray-800 rounded hover:border-gray-700 transition-colors"
            >
              <div className="flex items-start justify-between mb-2 gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <Bell className={`w-4 h-4 flex-shrink-0 ${alert.active ? 'text-yellow-500' : 'text-gray-500'}`} />
                  <span className="text-sm font-medium text-white truncate">{alert.symbol}</span>
                </div>
                <div
                  className={`px-2 py-0.5 rounded text-[10px] whitespace-nowrap flex-shrink-0 ${
                    alert.active
                      ? 'bg-green-600/20 text-green-400'
                      : 'bg-gray-600/20 text-gray-400'
                  }`}
                >
                  {alert.active ? 'Active' : 'Inactive'}
                </div>
              </div>
              <div className="text-xs text-gray-400 mb-1 truncate">{alert.condition}</div>
              <div className="flex items-center justify-between text-xs gap-2">
                <span className="text-gray-500 truncate">Current: ${alert.currentPrice}</span>
                <span className="text-gray-500 whitespace-nowrap">Target: ${alert.target}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}