import { ChevronRight, ChevronDown, Plus, TrendingUp, Bell, DollarSign, LineChart, BarChart3, PieChart, Calendar, FileText, AlertCircle, Activity, Newspaper } from 'lucide-react';
import { useState, useEffect } from 'react';
import { ScrollArea } from './ui/scroll-area';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { WidgetType, WorkspaceTemplate } from '../types';
import { widgetDefinitions } from '../data/widget-definitions';
import { templates } from '../data/templates';

interface WidgetBrowserProps {
  open: boolean;
  onClose: () => void;
  onSelectWidget: (type: WidgetType) => void;
  onSelectTemplate: (template: WorkspaceTemplate) => void;
}

type ComponentItem = {
  id: string;
  name: string;
  category: string;
  description: string;
  type: 'widget' | 'template';
  rating: number;
  isNew?: boolean;
  data: any;
};

export function WidgetBrowser({
  open,
  onClose,
  onSelectWidget,
  onSelectTemplate,
}: WidgetBrowserProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedItem, setSelectedItem] = useState<ComponentItem | null>(null);
  const [templatesExpanded, setTemplatesExpanded] = useState(false);

  // Combine widgets and templates into a unified list
  const allComponents: ComponentItem[] = [
    ...widgetDefinitions.map((w) => ({
      id: w.type,
      name: w.name,
      category: w.category,
      description: w.description,
      type: 'widget' as const,
      rating: 3,
      isNew: false,
      data: w,
    })),
    ...templates.map((t) => ({
      id: t.id,
      name: t.name,
      category: 'Templates',
      templateCategory: t.category,
      description: t.description,
      type: 'template' as const,
      rating: 3,
      isNew: Math.random() > 0.7,
      data: t,
    })),
  ];

  // Extract unique widget categories
  const widgetCategories = Array.from(
    new Set(widgetDefinitions.map((w) => w.category))
  ).sort();

  // Get template names for the Templates category
  const templateNames = templates.map((t) => t.name);

  // Build categories list with Templates
  const categories = [
    'All',
    'Top 25',
    'New!',
    ...widgetCategories,
    'Templates',
  ];

  // Filter components based on selected category
  const filteredComponents = allComponents.filter((component) => {
    const matchesSearch =
      component.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      component.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (selectedCategory === 'All') return matchesSearch;
    if (selectedCategory === 'Top 25') return matchesSearch && component.rating >= 3;
    if (selectedCategory === 'New!') return matchesSearch && component.isNew;
    if (selectedCategory === 'Templates') return matchesSearch && component.type === 'template';
    
    // Check if it's a template name
    if (templateNames.includes(selectedCategory)) {
      return matchesSearch && component.type === 'template' && component.name === selectedCategory;
    }
    
    // Widget categories
    return matchesSearch && component.category === selectedCategory;
  });

  // Auto-select first item when filtered list changes
  useEffect(() => {
    if (filteredComponents.length > 0 && !selectedItem) {
      setSelectedItem(filteredComponents[0]);
    }
  }, [filteredComponents, selectedItem]);

  const handleLaunchComponent = () => {
    if (!selectedItem) return;
    
    if (selectedItem.type === 'widget') {
      onSelectWidget(selectedItem.id as WidgetType);
    } else {
      onSelectTemplate(selectedItem.data);
    }
    onClose();
  };

  const handleAddComponent = (component: ComponentItem, e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (component.type === 'widget') {
      onSelectWidget(component.id as WidgetType);
    } else {
      onSelectTemplate(component.data);
    }
    onClose();
  };

  const handleSearch = () => {
    // Search functionality (already handled by filtering)
  };

  const handleClearSearch = () => {
    setSearchQuery('');
  };

  // Render widget preview based on widget type
  const renderWidgetPreview = (widgetType: string) => {
    const baseClasses = "w-full h-full bg-[#0f0f0f] border-2 border-gray-700 overflow-hidden";
    
    switch(widgetType) {
      case 'equity-monitor':
        return (
          <div className={baseClasses}>
            {/* Header Bar */}
            <div className="bg-gradient-to-b from-gray-700 to-gray-800 px-3 py-1.5 flex items-center justify-between border-b border-gray-600">
              <span className="text-[11px] font-bold text-white">Monitor [1/25]</span>
              <div className="flex gap-2">
                <span className="text-[10px] text-gray-300">Options</span>
                <span className="text-[10px] text-gray-300">✕</span>
              </div>
            </div>
            
            {/* Menu Bar */}
            <div className="bg-gray-800 px-3 py-1 border-b border-gray-700">
              <span className="text-blue-400 text-[11px] font-medium">Menu</span>
            </div>
            
            {/* Table Header */}
            <div className="bg-gray-900 grid grid-cols-4 gap-2 px-3 py-1.5 border-b border-gray-700">
              <div className="text-blue-400 text-[11px] font-bold flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                Ticker
              </div>
              <div className="text-blue-400 text-[11px] font-bold text-right">Curr Px</div>
              <div className="text-blue-400 text-[11px] font-bold text-right">Time</div>
              <div className="text-blue-400 text-[11px] font-bold text-right">Pct Chg on Day</div>
            </div>
            
            {/* Table Rows */}
            <div className="bg-black">
              {[
                { ticker: 'A UN', price: '148.22', time: '13:02', change: '-1.77%', positive: false, icon: '📊' },
                { ticker: 'AA UN', price: '15.89', time: '13:02', change: '-.13%', positive: false, icon: '📈' },
                { ticker: 'AAPL UW', price: '1354.5901', time: '13:02', change: '+.17%', positive: true, icon: '📈' },
                { ticker: 'ABC UN', price: '142.64', time: '13:02', change: '+.78%', positive: true, icon: '📊', hasIndicator: true },
                { ticker: 'ABT UN', price: '53.23', time: '13:02', change: '+.09%', positive: true, icon: '📊' },
                { ticker: 'ACE UN', price: '65.47', time: '13:02', change: '+1.52%', positive: true, icon: '📊', hasIndicator: true },
                { ticker: 'ACN UN', price: '61.08', time: '13:02', change: '-.67%', positive: false, icon: '📊' },
              ].map((row, i) => (
                <div key={i} className="grid grid-cols-4 gap-2 px-3 py-1 border-b border-gray-900 hover:bg-gray-900/50">
                  <div className="text-orange-400 text-[11px] font-bold flex items-center gap-1">
                    <span className="text-[10px]">{row.icon}</span>
                    {row.ticker}
                  </div>
                  <div className={`text-[11px] font-mono text-right font-bold ${row.positive ? 'text-green-500' : 'text-red-500'}`}>
                    {row.price}
                  </div>
                  <div className="text-orange-400 text-[11px] font-mono text-right">
                    {row.time}
                  </div>
                  <div className="text-right flex items-center justify-end gap-1">
                    {row.hasIndicator && (
                      <span className={`w-1.5 h-3 ${row.positive ? 'bg-green-500' : 'bg-red-500'}`}></span>
                    )}
                    <span className={`text-[11px] font-mono font-bold ${row.positive ? 'text-green-500' : 'text-red-500'}`}>
                      {row.change}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      
      case 'price-chart':
        return (
          <div className={baseClasses}>
            <div className="bg-gradient-to-b from-gray-700 to-gray-800 px-3 py-1.5 flex items-center justify-between border-b border-gray-600">
              <span className="text-[11px] font-bold text-white">GP - AAPL US Equity</span>
              <span className="text-[10px] text-gray-300">✕</span>
            </div>
            <div className="bg-black p-3 h-full">
              <div className="flex justify-between mb-2">
                <div>
                  <div className="text-green-500 text-lg font-mono font-bold">175.43</div>
                  <div className="text-green-500 text-[10px]">+2.34 (+1.35%)</div>
                </div>
                <div className="text-right text-[9px] text-gray-500">
                  <div>High: 176.25</div>
                  <div>Low: 173.10</div>
                  <div>Vol: 45.2M</div>
                </div>
              </div>
              <div className="relative h-32 border-l border-b border-gray-700">
                {/* Price line chart simulation */}
                <svg className="w-full h-full" viewBox="0 0 300 120">
                  <polyline
                    points="0,80 30,75 60,85 90,70 120,65 150,75 180,60 210,55 240,65 270,50 300,45"
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="2"
                  />
                  <polyline
                    points="0,80 30,75 60,85 90,70 120,65 150,75 180,60 210,55 240,65 270,50 300,45 300,120 0,120"
                    fill="url(#gradient)"
                    opacity="0.3"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8"/>
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity="0"/>
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute bottom-0 left-0 right-0 flex justify-between text-[8px] text-gray-600 px-1">
                  <span>9:30</span>
                  <span>11:00</span>
                  <span>13:00</span>
                  <span>15:00</span>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'news-feed':
        return (
          <div className={baseClasses}>
            <div className="bg-gradient-to-b from-gray-700 to-gray-800 px-3 py-1.5 flex items-center justify-between border-b border-gray-600">
              <span className="text-[11px] font-bold text-white">News - AAPL US Equity</span>
              <span className="text-[10px] text-gray-300">✕</span>
            </div>
            <div className="bg-black p-2">
              {[
                { time: '13:45', source: 'RTRS', headline: 'Apple announces new AI features for iPhone', color: 'text-orange-400' },
                { time: '12:30', source: 'BBG', headline: 'Tech sector rallies on strong earnings reports', color: 'text-orange-400' },
                { time: '11:15', source: 'WSJ', headline: 'Federal Reserve signals potential rate pause', color: 'text-white' },
                { time: '10:00', source: 'CNBC', headline: 'AAPL reaches new 52-week high on volume spike', color: 'text-white' },
                { time: '09:45', source: 'FT', headline: 'Semiconductor shortage shows signs of easing', color: 'text-gray-400' },
                { time: '09:30', source: 'RTRS', headline: 'Asian markets close higher on US tech strength', color: 'text-gray-400' },
              ].map((item, i) => (
                <div key={i} className="border-l-2 border-blue-500 pl-2 mb-2 hover:bg-gray-900/50 cursor-pointer">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[9px] text-gray-500">{item.time}</span>
                    <span className="text-[9px] text-blue-400 font-bold">{item.source}</span>
                  </div>
                  <div className={`text-[10px] ${item.color} leading-tight`}>
                    {item.headline}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      
      case 'alerts':
        return (
          <div className={baseClasses}>
            <div className="bg-gradient-to-b from-gray-700 to-gray-800 px-3 py-1.5 flex items-center justify-between border-b border-gray-600">
              <span className="text-[11px] font-bold text-white">Alert Manager</span>
              <span className="text-[10px] text-gray-300">✕</span>
            </div>
            <div className="bg-black p-2">
              {[
                { type: 'PRICE', ticker: 'TSLA', condition: 'Above 250.00', status: 'TRIGGERED', severity: 'high' },
                { type: 'VOLUME', ticker: 'NVDA', condition: 'Above 50M', status: 'TRIGGERED', severity: 'medium' },
                { type: 'NEWS', ticker: 'AAPL', condition: 'Earnings Keyword', status: 'ACTIVE', severity: 'low' },
                { type: 'PRICE', ticker: 'MSFT', condition: 'Below 380.00', status: 'ACTIVE', severity: 'low' },
                { type: 'CHANGE', ticker: 'GOOGL', condition: '+/- 5%', status: 'ACTIVE', severity: 'low' },
              ].map((alert, i) => (
                <div key={i} className={`border-l-4 ${
                  alert.severity === 'high' ? 'border-red-500' : 
                  alert.severity === 'medium' ? 'border-yellow-500' : 'border-blue-500'
                } pl-2 mb-2 bg-gray-900/30 p-2`}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-orange-400 text-[11px] font-bold">{alert.ticker}</span>
                    <span className={`text-[9px] px-1.5 py-0.5 rounded ${
                      alert.status === 'TRIGGERED' ? 'bg-red-600 text-white' : 'bg-gray-700 text-gray-300'
                    }`}>
                      {alert.status}
                    </span>
                  </div>
                  <div className="text-[10px] text-gray-400">{alert.type}: {alert.condition}</div>
                </div>
              ))}
            </div>
          </div>
        );
      
      case 'portfolio':
        return (
          <div className={baseClasses}>
            <div className="bg-gradient-to-b from-gray-700 to-gray-800 px-3 py-1.5 flex items-center justify-between border-b border-gray-600">
              <span className="text-[11px] font-bold text-white">Portfolio - Tech Growth</span>
              <span className="text-[10px] text-gray-300">✕</span>
            </div>
            <div className="bg-black p-3">
              <div className="mb-3 pb-2 border-b border-gray-800">
                <div className="text-green-500 text-xl font-mono font-bold">$1,245,670.85</div>
                <div className="text-green-500 text-[10px]">+$62,430.15 (+5.27%) Today</div>
              </div>
              <div className="grid grid-cols-4 gap-2 text-[9px] mb-2">
                <div className="text-blue-400 font-bold">Symbol</div>
                <div className="text-blue-400 font-bold text-right">Shares</div>
                <div className="text-blue-400 font-bold text-right">Value</div>
                <div className="text-blue-400 font-bold text-right">P&L</div>
              </div>
              {[
                { symbol: 'AAPL', shares: '500', value: '$87,715', pl: '+12.4%', positive: true },
                { symbol: 'MSFT', shares: '300', value: '$114,900', pl: '+8.7%', positive: true },
                { symbol: 'GOOGL', shares: '800', value: '$112,400', pl: '-2.1%', positive: false },
                { symbol: 'NVDA', shares: '250', value: '$131,250', pl: '+45.3%', positive: true },
                { symbol: 'META', shares: '400', value: '$126,800', pl: '+18.9%', positive: true },
              ].map((row, i) => (
                <div key={i} className="grid grid-cols-4 gap-2 text-[10px] py-1 hover:bg-gray-900/50">
                  <div className="text-orange-400 font-bold">{row.symbol}</div>
                  <div className="text-white text-right font-mono">{row.shares}</div>
                  <div className="text-white text-right font-mono">{row.value}</div>
                  <div className={`text-right font-mono ${row.positive ? 'text-green-500' : 'text-red-500'}`}>
                    {row.pl}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      
      case 'market-depth':
        return (
          <div className={baseClasses}>
            <div className="bg-gradient-to-b from-gray-700 to-gray-800 px-3 py-1.5 flex items-center justify-between border-b border-gray-600">
              <span className="text-[11px] font-bold text-white">Depth of Market - AAPL</span>
              <span className="text-[10px] text-gray-300">✕</span>
            </div>
            <div className="bg-black p-2">
              <div className="grid grid-cols-5 gap-1 text-[9px] mb-1 pb-1 border-b border-gray-800">
                <div className="text-blue-400 font-bold col-span-2 text-right">Bid Size</div>
                <div className="text-blue-400 font-bold text-center">Price</div>
                <div className="text-blue-400 font-bold col-span-2">Ask Size</div>
              </div>
              {[
                { bidSize: '1,200', bidPrice: '174.95', askPrice: '175.00', askSize: '800' },
                { bidSize: '2,500', bidPrice: '174.94', askPrice: '175.01', askSize: '1,100' },
                { bidSize: '3,400', bidPrice: '174.93', askPrice: '175.02', askSize: '2,300' },
                { bidSize: '1,800', bidPrice: '174.92', askPrice: '175.03', askSize: '1,500' },
                { bidSize: '4,100', bidPrice: '174.91', askPrice: '175.04', askSize: '3,200' },
                { bidSize: '2,900', bidPrice: '174.90', askPrice: '175.05', askSize: '2,100' },
                { bidSize: '5,200', bidPrice: '174.89', askPrice: '175.06', askSize: '4,500' },
              ].map((row, i) => (
                <div key={i} className="grid grid-cols-5 gap-1 text-[10px] py-0.5 font-mono">
                  <div className="text-red-400 text-right">{row.bidSize}</div>
                  <div className="text-red-400 text-right font-bold">{row.bidPrice}</div>
                  <div className="text-gray-600 text-center">|</div>
                  <div className="text-green-400 font-bold">{row.askPrice}</div>
                  <div className="text-green-400">{row.askSize}</div>
                </div>
              ))}
            </div>
          </div>
        );
      
      case 'watchlist':
        return (
          <div className={baseClasses}>
            <div className="bg-gradient-to-b from-gray-700 to-gray-800 px-3 py-1.5 flex items-center justify-between border-b border-gray-600">
              <span className="text-[11px] font-bold text-white">Watchlist - My Stocks</span>
              <span className="text-[10px] text-gray-300">✕</span>
            </div>
            <div className="bg-black">
              <div className="grid grid-cols-5 gap-2 px-2 py-1 text-[9px] bg-gray-900 border-b border-gray-700">
                <div className="text-blue-400 font-bold">Ticker</div>
                <div className="text-blue-400 font-bold text-right">Last</div>
                <div className="text-blue-400 font-bold text-right">Chg</div>
                <div className="text-blue-400 font-bold text-right">%Chg</div>
                <div className="text-blue-400 font-bold text-right">Volume</div>
              </div>
              {[
                { ticker: 'AAPL', last: '175.43', chg: '+2.34', pct: '+1.35%', vol: '45.2M', positive: true },
                { ticker: 'MSFT', last: '383.00', chg: '+3.21', pct: '+0.85%', vol: '23.1M', positive: true },
                { ticker: 'GOOGL', last: '140.75', chg: '-1.12', pct: '-0.79%', vol: '18.7M', positive: false },
                { ticker: 'AMZN', last: '178.35', chg: '+4.55', pct: '+2.62%', vol: '31.4M', positive: true },
                { ticker: 'TSLA', last: '248.50', chg: '-5.25', pct: '-2.07%', vol: '89.3M', positive: false },
                { ticker: 'META', last: '317.00', chg: '+6.80', pct: '+2.19%', vol: '15.8M', positive: true },
                { ticker: 'NVDA', last: '525.00', chg: '+15.40', pct: '+3.02%', vol: '42.6M', positive: true },
              ].map((row, i) => (
                <div key={i} className="grid grid-cols-5 gap-2 px-2 py-1 text-[10px] font-mono border-b border-gray-900 hover:bg-gray-900/50">
                  <div className="text-orange-400 font-bold">{row.ticker}</div>
                  <div className="text-white text-right">{row.last}</div>
                  <div className={`text-right ${row.positive ? 'text-green-500' : 'text-red-500'}`}>{row.chg}</div>
                  <div className={`text-right ${row.positive ? 'text-green-500' : 'text-red-500'}`}>{row.pct}</div>
                  <div className="text-gray-400 text-right">{row.vol}</div>
                </div>
              ))}
            </div>
          </div>
        );
      
      case 'economic-calendar':
        return (
          <div className={baseClasses}>
            <div className="bg-gradient-to-b from-gray-700 to-gray-800 px-3 py-1.5 flex items-center justify-between border-b border-gray-600">
              <span className="text-[11px] font-bold text-white">Economic Calendar</span>
              <span className="text-[10px] text-gray-300">✕</span>
            </div>
            <div className="bg-black p-2">
              {[
                { time: '08:30', event: 'US CPI m/m', importance: 'high', forecast: '0.3%', previous: '0.2%' },
                { time: '10:00', event: 'US Retail Sales m/m', importance: 'high', forecast: '0.5%', previous: '0.7%' },
                { time: '14:00', event: 'FOMC Meeting Minutes', importance: 'high', forecast: '-', previous: '-' },
                { time: '15:30', event: 'Crude Oil Inventories', importance: 'medium', forecast: '-2.1M', previous: '-1.5M' },
              ].map((item, i) => (
                <div key={i} className="mb-2 pb-2 border-b border-gray-900">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-orange-400 text-[11px] font-bold">{item.time}</span>
                      <span className={`w-2 h-2 rounded-full ${
                        item.importance === 'high' ? 'bg-red-500' : 'bg-yellow-500'
                      }`}></span>
                    </div>
                  </div>
                  <div className="text-white text-[10px] mb-1">{item.event}</div>
                  <div className="flex gap-3 text-[9px]">
                    <span className="text-gray-500">Forecast: <span className="text-blue-400">{item.forecast}</span></span>
                    <span className="text-gray-500">Previous: <span className="text-gray-400">{item.previous}</span></span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      
      case 'research':
        return (
          <div className={baseClasses}>
            <div className="bg-gradient-to-b from-gray-700 to-gray-800 px-3 py-1.5 flex items-center justify-between border-b border-gray-600">
              <span className="text-[11px] font-bold text-white">Research & Reports</span>
              <span className="text-[10px] text-gray-300">✕</span>
            </div>
            <div className="bg-black p-2">
              {[
                { title: 'Apple Inc. - Q4 2024 Earnings Analysis', analyst: 'Goldman Sachs', rating: 'BUY', date: '2/9/2026' },
                { title: 'Tech Sector Outlook: AI Revolution Continues', analyst: 'Morgan Stanley', rating: 'OUTPERFORM', date: '2/8/2026' },
                { title: 'Federal Reserve Policy Impact on Equity Markets', analyst: 'JPMorgan', rating: 'NEUTRAL', date: '2/7/2026' },
                { title: 'Semiconductor Industry: Supply Chain Update', analyst: 'Bank of America', rating: 'BUY', date: '2/6/2026' },
              ].map((item, i) => (
                <div key={i} className="mb-2 pb-2 border-b border-gray-900 hover:bg-gray-900/50 cursor-pointer">
                  <div className="text-blue-400 text-[10px] underline mb-1">{item.title}</div>
                  <div className="flex items-center justify-between text-[9px]">
                    <span className="text-gray-400">{item.analyst}</span>
                    <div className="flex items-center gap-2">
                      <span className={`px-1.5 py-0.5 rounded ${
                        item.rating === 'BUY' ? 'bg-green-600 text-white' :
                        item.rating === 'OUTPERFORM' ? 'bg-blue-600 text-white' :
                        'bg-gray-600 text-white'
                      }`}>
                        {item.rating}
                      </span>
                      <span className="text-gray-500">{item.date}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      
      case 'heatmap':
        return (
          <div className={baseClasses}>
            <div className="bg-gradient-to-b from-gray-700 to-gray-800 px-3 py-1.5 flex items-center justify-between border-b border-gray-600">
              <span className="text-[11px] font-bold text-white">Market Heatmap - S&P 500</span>
              <span className="text-[10px] text-gray-300">✕</span>
            </div>
            <div className="bg-black p-2">
              <div className="grid grid-cols-4 gap-1 mb-2">
                {[
                  { name: 'AAPL', change: '+2.3%', color: 'bg-green-700' },
                  { name: 'MSFT', change: '+0.9%', color: 'bg-green-600' },
                  { name: 'GOOGL', change: '-0.8%', color: 'bg-red-600' },
                  { name: 'AMZN', change: '+2.6%', color: 'bg-green-700' },
                  { name: 'TSLA', change: '-2.1%', color: 'bg-red-700' },
                  { name: 'META', change: '+2.2%', color: 'bg-green-700' },
                  { name: 'NVDA', change: '+3.0%', color: 'bg-green-800' },
                  { name: 'JPM', change: '+0.5%', color: 'bg-green-600' },
                  { name: 'V', change: '+1.1%', color: 'bg-green-600' },
                  { name: 'WMT', change: '-0.3%', color: 'bg-red-600' },
                  { name: 'JNJ', change: '+0.2%', color: 'bg-green-500' },
                  { name: 'XOM', change: '+1.8%', color: 'bg-green-600' },
                ].map((stock, i) => (
                  <div key={i} className={`${stock.color} p-2 flex flex-col justify-between h-14`}>
                    <div className="text-white text-[10px] font-bold">{stock.name}</div>
                    <div className="text-white text-[9px]">{stock.change}</div>
                  </div>
                ))}
              </div>
              <div className="text-[9px] text-gray-500 flex items-center justify-between">
                <span>Updated: 16:00 EST</span>
                <div className="flex items-center gap-1">
                  <span className="w-3 h-3 bg-green-800"></span>
                  <span>+3%</span>
                  <span className="w-3 h-3 bg-green-600 ml-2"></span>
                  <span>+1%</span>
                  <span className="w-3 h-3 bg-red-600 ml-2"></span>
                  <span>-1%</span>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'performance':
        return (
          <div className={baseClasses}>
            <div className="bg-gradient-to-b from-gray-700 to-gray-800 px-3 py-1.5 flex items-center justify-between border-b border-gray-600">
              <span className="text-[11px] font-bold text-white">Performance Analysis - AAPL</span>
              <span className="text-[10px] text-gray-300">✕</span>
            </div>
            <div className="bg-black p-3">
              <div className="mb-3">
                <div className="text-white text-lg font-mono font-bold">Apple Inc.</div>
                <div className="text-gray-400 text-[10px]">AAPL US Equity</div>
              </div>
              <div className="space-y-2">
                {[
                  { period: '1 Day', value: '+1.23%', prev: '175.43', positive: true },
                  { period: '1 Week', value: '+3.45%', prev: '169.54', positive: true },
                  { period: '1 Month', value: '-0.87%', prev: '177.00', positive: false },
                  { period: '3 Months', value: '+12.34%', prev: '156.20', positive: true },
                  { period: 'YTD', value: '+8.67%', prev: '161.50', positive: true },
                  { period: '1 Year', value: '+24.56%', prev: '140.75', positive: true },
                ].map((row, i) => (
                  <div key={i} className="flex justify-between items-center text-[11px] py-1 border-b border-gray-900">
                    <span className="text-blue-400 font-bold">{row.period}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-gray-500 font-mono">${row.prev}</span>
                      <span className={`font-mono font-bold w-20 text-right ${
                        row.positive ? 'text-green-500' : 'text-red-500'
                      }`}>
                        {row.value}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-3 pt-2 border-t border-gray-800 text-[9px] text-gray-500">
                <div className="flex justify-between">
                  <span>52-Week High:</span>
                  <span className="text-white">$180.25</span>
                </div>
                <div className="flex justify-between">
                  <span>52-Week Low:</span>
                  <span className="text-white">$124.50</span>
                </div>
              </div>
            </div>
          </div>
        );
      
      default:
        return (
          <div className={baseClasses}>
            <div className="text-center h-full flex flex-col items-center justify-center p-4">
              <div className="text-gray-300 text-sm font-medium mb-2">
                {selectedItem?.name}
              </div>
              <div className="text-gray-500 text-xs">
                Widget Preview
              </div>
            </div>
          </div>
        );
    }
  };

  // Render template preview
  const renderTemplatePreview = (template: any) => {
    return (
      <div className="w-full h-full bg-[#0f0f0f] border border-gray-800 rounded p-2 overflow-hidden">
        <div className="text-gray-300 text-[10px] mb-2 font-medium">{template.name}</div>
        <div className="grid grid-cols-2 gap-1">
          {template.defaultPages?.slice(0, 4).map((page: any, idx: number) => (
            <div key={idx} className="bg-[#1a1a1a] border border-gray-700 rounded p-1.5">
              <div className="text-[8px] text-gray-400 mb-0.5">{page.name}</div>
              <div className="grid grid-cols-2 gap-0.5">
                {page.widgets.slice(0, 4).map((_: any, widx: number) => (
                  <div key={widx} className="h-2 bg-blue-500/20 rounded-sm" />
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="text-[9px] text-gray-500 mt-1.5">
          {template.defaultPages?.length} pages • {template.description}
        </div>
      </div>
    );
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="!max-w-none !w-screen !h-screen !top-0 !left-0 !translate-x-0 !translate-y-0 bg-[#0a0a0a] border-0 text-white p-0 overflow-hidden !m-0 !rounded-none">
        {/* Accessibility elements - visually hidden */}
        <DialogTitle className="sr-only">Workspace Widget Browser</DialogTitle>
        <DialogDescription className="sr-only">
          Browse and select widgets and templates to add to your workspace
        </DialogDescription>
        
        {/* Header with Search */}
        <div className="bg-[#0a0a0a] border-b border-gray-800">
          <div className="px-3 py-2 text-xs text-gray-400 border-b border-gray-800">
            Workspace Widget Browser
          </div>
          <div className="flex items-center gap-2 px-3 py-2">
            <Input
              type="text"
              placeholder="Enter Keywords"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-[#1a1a1a] text-white placeholder:text-gray-500 border-gray-700 h-8 font-medium"
            />
            <Button
              onClick={handleSearch}
              className="bg-[#2a2a2a] hover:bg-[#3a3a3a] text-white border border-gray-700 h-8 px-4 text-xs"
            >
              Search
            </Button>
            <Button
              onClick={handleClearSearch}
              className="bg-[#2a2a2a] hover:bg-[#3a3a3a] text-white border border-gray-700 h-8 px-4 text-xs"
            >
              Clear Search
            </Button>
          </div>
        </div>

        {/* Three Column Layout */}
        <div className="flex h-[calc(100vh-100px)] max-h-[calc(100vh-100px)]">
          {/* Left Sidebar - Categories */}
          <div className="w-40 lg:w-52 bg-[#0a0a0a] border-r border-gray-800 flex flex-col flex-shrink-0">
            <div className="px-3 py-2 bg-[#0d0d0d] border-b border-gray-800">
              <h3 className="text-xs font-medium text-gray-300">Categories</h3>
            </div>
            <ScrollArea className="flex-1">
              {categories.map((category) => (
                <div key={category}>
                  {category === 'Templates' ? (
                    <>
                      <button
                        onClick={() => {
                          setSelectedCategory(category);
                          setTemplatesExpanded(!templatesExpanded);
                        }}
                        className={`w-full px-2 lg:px-3 py-1.5 text-left text-xs lg:text-sm transition-colors flex items-center justify-between group ${
                          selectedCategory === category
                            ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                            : 'text-gray-300 hover:bg-[#1a1a1a]'
                        }`}
                      >
                        <span>{category}</span>
                        {templatesExpanded ? (
                          <ChevronDown className="w-3 h-3" />
                        ) : (
                          <ChevronRight className="w-3 h-3" />
                        )}
                      </button>
                      {templatesExpanded && (
                        <div className="bg-[#0d0d0d]">
                          {templates.map((template) => (
                            <button
                              key={template.id}
                              onClick={() => setSelectedCategory(template.name)}
                              className={`w-full px-4 lg:px-6 py-1 text-left text-[10px] lg:text-xs transition-colors flex items-center justify-between ${
                                selectedCategory === template.name
                                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                                  : 'text-gray-400 hover:bg-[#1a1a1a]'
                              }`}
                            >
                              <span className="truncate">{template.name}</span>
                              <ChevronRight className="w-2.5 h-2.5 flex-shrink-0" />
                            </button>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <button
                      onClick={() => setSelectedCategory(category)}
                      className={`w-full px-2 lg:px-3 py-1.5 text-left text-xs lg:text-sm transition-colors flex items-center justify-between group ${
                        selectedCategory === category
                          ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                          : 'text-gray-300 hover:bg-[#1a1a1a]'
                      }`}
                    >
                      <span>{category}</span>
                      {!['All', 'Top 25', 'New!'].includes(category) && (
                        <ChevronRight className="w-3 h-3" />
                      )}
                    </button>
                  )}
                </div>
              ))}
            </ScrollArea>
          </div>

          {/* Middle Panel - Components List */}
          <div className="w-48 lg:w-64 bg-[#0d0d0d] border-r border-gray-800 flex flex-col flex-shrink-0">
            <div className="px-3 py-2 bg-[#0d0d0d] border-b border-gray-800">
              <h3 className="text-xs font-medium text-gray-300">Components</h3>
            </div>
            <ScrollArea className="flex-1">
              {filteredComponents.map((component) => (
                <div
                  key={component.id}
                  onClick={() => setSelectedItem(component)}
                  className={`w-full px-2 lg:px-3 py-2 transition-colors border-b border-gray-800/50 group cursor-pointer ${
                    selectedItem?.id === component.id 
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600' 
                      : 'hover:bg-[#1a1a1a]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <span className={`text-xs lg:text-sm leading-tight flex-1 ${
                      selectedItem?.id === component.id ? 'text-white font-medium' : 'text-gray-300'
                    }`}>
                      {component.name}
                    </span>
                    <Button
                      onClick={(e) => handleAddComponent(component, e)}
                      size="icon"
                      className="h-6 w-6 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                    >
                      <Plus className="w-3 h-3" />
                    </Button>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] ${
                      selectedItem?.id === component.id ? 'text-blue-200' : 'text-gray-500'
                    }`}>{component.category}</span>
                  </div>
                </div>
              ))}
            </ScrollArea>
          </div>

          {/* Right Panel - Preview */}
          <div className="flex-1 bg-[#0a0a0a] flex flex-col min-w-0">
            <div className="px-4 py-2 bg-[#0d0d0d] border-b border-gray-800">
              <h3 className="text-xs font-medium text-gray-300">Preview</h3>
            </div>
            {selectedItem ? (
              <div className="flex-1 flex flex-col overflow-hidden min-h-0">
                <ScrollArea className="flex-1">
                  <div className="p-3 lg:p-4 space-y-3 lg:space-y-4">
                    {/* Preview Screenshot */}
                    <div className="bg-[#1a1a1a] border border-gray-800 rounded overflow-hidden">
                      <div className="aspect-video bg-[#0d0d0d] flex items-center justify-center p-2 lg:p-4">
                        {selectedItem.type === 'widget' ? (
                          renderWidgetPreview(selectedItem.id)
                        ) : (
                          renderTemplatePreview(selectedItem.data)
                        )}
                      </div>
                    </div>

                    {/* Component Info */}
                    <div>
                      <div className="mb-2">
                        <span className="text-sm lg:text-base font-medium text-white">
                          {selectedItem.name}
                        </span>
                      </div>
                      <p className="text-xs lg:text-sm text-gray-400 leading-relaxed">
                        {selectedItem.description}
                      </p>
                    </div>

                    {/* Also Listed In */}
                    <div className="pb-20">
                      <h3 className="text-xs font-medium text-gray-500 mb-2">Also Listed In</h3>
                      <div className="flex items-center gap-2 text-xs">
                        <span className="text-blue-400">{selectedItem.category}</span>
                        {selectedItem.rating >= 3 && (
                          <>
                            <ChevronRight className="w-3 h-3 text-gray-600" />
                            <span className="text-blue-400">Top Rated</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </ScrollArea>

                {/* Launch Button - Fixed at bottom */}
                <div className="p-3 lg:p-4 border-t border-gray-800 bg-[#0d0d0d] flex-shrink-0">
                  <Button
                    onClick={handleLaunchComponent}
                    className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-medium h-10"
                  >
                    Launch Component
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <p className="text-gray-500 text-sm">Select a component to view details</p>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}