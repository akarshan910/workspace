import { TrendingUp, TrendingDown, Maximize2, Download } from 'lucide-react';
import { Button } from '../ui/button';
import { toast } from 'sonner';

const mockData = [
  { name: 'Apple Inc.', symbol: 'AAPL', price: 182.45, change: 2.34, changePercent: 1.3, volume: '58.2M' },
  { name: 'Microsoft Corp.', symbol: 'MSFT', price: 412.78, change: -3.21, changePercent: -0.77, volume: '23.1M' },
  { name: 'NVIDIA Corp.', symbol: 'NVDA', price: 875.28, change: 12.45, changePercent: 1.44, volume: '42.8M' },
  { name: 'Amazon.com Inc.', symbol: 'AMZN', price: 178.32, change: 4.12, changePercent: 2.36, volume: '38.9M' },
  { name: 'Tesla Inc.', symbol: 'TSLA', price: 201.56, change: -5.67, changePercent: -2.74, volume: '92.4M' },
];

interface EquityMonitorProps {
  title: string;
}

export function EquityMonitor({ title }: EquityMonitorProps) {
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
      <div className="flex-1 overflow-auto">
        <table className="w-full text-xs">
          <thead className="sticky top-0 bg-[#0a0a0a]">
            <tr className="text-gray-400 border-b border-gray-800">
              <th className="text-left py-2 px-3 font-medium">Symbol</th>
              <th className="text-right py-2 px-2 font-medium hidden sm:table-cell">Price</th>
              <th className="text-right py-2 px-2 font-medium">Change</th>
              <th className="text-right py-2 px-2 font-medium">%</th>
              <th className="text-right py-2 px-3 font-medium hidden md:table-cell">Volume</th>
            </tr>
          </thead>
          <tbody>
            {mockData.map((stock) => (
              <tr key={stock.symbol} className="border-b border-gray-800/50 hover:bg-[#1a1a1a] cursor-pointer transition-colors">
                <td className="py-2 px-3">
                  <div className="text-white font-medium">{stock.symbol}</div>
                  <div className="text-gray-500 text-[10px] hidden lg:block truncate">{stock.name}</div>
                </td>
                <td className="text-right py-2 px-2 text-white hidden sm:table-cell">${stock.price.toFixed(2)}</td>
                <td className={`text-right py-2 px-2 ${stock.change > 0 ? 'text-green-500' : 'text-red-500'}`}>
                  {stock.change > 0 ? '+' : ''}{stock.change.toFixed(2)}
                </td>
                <td className={`text-right py-2 px-2 ${stock.changePercent > 0 ? 'text-green-500' : 'text-red-500'}`}>
                  <div className="flex items-center justify-end gap-1">
                    {stock.changePercent > 0 ? (
                      <TrendingUp className="w-3 h-3" />
                    ) : (
                      <TrendingDown className="w-3 h-3" />
                    )}
                    {Math.abs(stock.changePercent).toFixed(2)}%
                  </div>
                </td>
                <td className="text-right py-2 px-3 text-gray-400 hidden md:table-cell">{stock.volume}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}