import { Maximize2, Download } from 'lucide-react';
import { Button } from '../ui/button';
import { toast } from 'sonner';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, ComposedChart } from 'recharts';
import { useState, useEffect } from 'react';

const mockChartData = Array.from({ length: 60 }, (_, i) => ({
  time: i,
  price: 850 + Math.sin(i / 5) * 50 + Math.random() * 30,
  volume: Math.random() * 1000,
}));

interface ChartWidgetProps {
  title: string;
}

export function ChartWidget({ title }: ChartWidgetProps) {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    // Delay rendering the chart to ensure container has dimensions
    const timer = setTimeout(() => setMounted(true), 200);
    return () => clearTimeout(timer);
  }, []);
  
  const handleDownload = () => {
    toast.success('Download will be started soon');
  };

  return (
    <div className="h-full bg-[#0f0f0f] border border-gray-800 rounded flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-gray-800 flex-shrink-0">
        <h3 className="text-sm font-medium text-white truncate">{title}</h3>
        <div className="flex items-center gap-1 flex-shrink-0">
          <Button variant="ghost" size="sm" className="h-6 px-2 text-[10px] text-gray-400 hidden sm:inline-flex">
            1D
          </Button>
          <Button variant="ghost" size="sm" className="h-6 px-2 text-[10px] text-gray-400 hidden sm:inline-flex">
            1W
          </Button>
          <Button variant="ghost" size="sm" className="h-6 px-2 text-[10px] text-blue-400 bg-blue-500/10">
            1M
          </Button>
          <Button variant="ghost" size="sm" className="h-6 px-2 text-[10px] text-gray-400 hidden md:inline-flex">
            3M
          </Button>
          <Button variant="ghost" size="sm" className="h-6 px-2 text-[10px] text-gray-400 hidden lg:inline-flex">
            1Y
          </Button>
          <div className="w-px h-4 bg-gray-700 mx-1" />
          <Button variant="ghost" size="icon" className="w-6 h-6" onClick={handleDownload}>
            <Download className="w-3 h-3 text-gray-400" />
          </Button>
          <Button variant="ghost" size="icon" className="w-6 h-6">
            <Maximize2 className="w-3 h-3 text-gray-400" />
          </Button>
        </div>
      </div>

      {/* Chart */}
      <div className="flex-1 p-3 relative" style={{ minHeight: 0 }}>
        {mounted ? (
          <div className="w-full h-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={mockChartData}>
                <defs>
                  <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis 
                  dataKey="time" 
                  stroke="#666"
                  tick={{ fontSize: 10 }}
                  tickFormatter={(value) => `${value}m`}
                />
                <YAxis 
                  stroke="#666"
                  tick={{ fontSize: 10 }}
                  domain={['auto', 'auto']}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1a1a1a',
                    border: '1px solid #333',
                    borderRadius: '4px',
                    fontSize: '12px',
                  }}
                  labelStyle={{ color: '#999' }}
                />
                <Area
                  type="monotone"
                  dataKey="price"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  fill="url(#colorPrice)"
                />
                <Line
                  type="monotone"
                  dataKey="price"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={false}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-gray-500 text-sm">Loading chart...</div>
          </div>
        )}
      </div>
    </div>
  );
}