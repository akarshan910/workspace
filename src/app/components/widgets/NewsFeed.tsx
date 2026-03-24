import { Maximize2, Download, Clock } from 'lucide-react';
import { Button } from '../ui/button';
import { toast } from 'sonner';

const mockNews = [
  {
    id: 1,
    headline: 'Fed signals potential rate cuts later this year',
    source: 'Reuters',
    time: '5m ago',
    category: 'Macro',
  },
  {
    id: 2,
    headline: 'Tech stocks rally on strong earnings reports',
    source: 'Bloomberg',
    time: '12m ago',
    category: 'Markets',
  },
  {
    id: 3,
    headline: 'NVIDIA announces new AI chip lineup',
    source: 'CNBC',
    time: '23m ago',
    category: 'Technology',
  },
  {
    id: 4,
    headline: 'Oil prices surge on supply concerns',
    source: 'WSJ',
    time: '34m ago',
    category: 'Commodities',
  },
  {
    id: 5,
    headline: 'European markets close higher amid ECB policy decision',
    source: 'Financial Times',
    time: '1h ago',
    category: 'Markets',
  },
  {
    id: 6,
    headline: 'Apple unveils new product roadmap for 2026',
    source: 'Bloomberg',
    time: '1h ago',
    category: 'Technology',
  },
];

interface NewsFeedProps {
  title: string;
}

export function NewsFeed({ title }: NewsFeedProps) {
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
        {mockNews.map((news) => (
          <div
            key={news.id}
            className="px-3 py-3 border-b border-gray-800/50 hover:bg-[#1a1a1a] cursor-pointer transition-colors"
          >
            <div className="flex items-start gap-2 mb-1 flex-wrap">
              <span className="px-1.5 py-0.5 bg-blue-600/20 text-blue-400 text-[9px] rounded uppercase font-medium whitespace-nowrap">
                {news.category}
              </span>
              <div className="flex items-center gap-1 text-[10px] text-gray-500 ml-auto whitespace-nowrap">
                <Clock className="w-3 h-3" />
                {news.time}
              </div>
            </div>
            <h4 className="text-xs text-white mb-1 leading-tight">{news.headline}</h4>
            <p className="text-[10px] text-gray-500">{news.source}</p>
          </div>
        ))}
      </div>
    </div>
  );
}