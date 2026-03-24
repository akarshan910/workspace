import { useState } from 'react';
import { ChevronDown, TrendingUp, BarChart3, Building2 } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

interface GlobalFilterSelectorProps {
  filterType: 'security' | 'benchmark' | 'index';
  filterValue: string;
  onFilterChange: (value: string) => void;
  isEditMode?: boolean;
}

// Mock data for quick switching
const QUICK_OPTIONS = {
  security: [
    'AAPL - Apple Inc.',
    'MSFT - Microsoft Corp.',
    'GOOGL - Alphabet Inc.',
    'AMZN - Amazon.com Inc.',
    'TSLA - Tesla Inc.',
    'META - Meta Platforms',
    'NVDA - NVIDIA Corp.',
  ],
  benchmark: [
    'SPX - S&P 500',
    'NDX - NASDAQ 100',
    'DJI - Dow Jones Industrial',
    'RUT - Russell 2000',
    'VIX - CBOE Volatility',
  ],
  index: [
    'SPX - S&P 500',
    'NDX - NASDAQ 100',
    'DJI - Dow Jones',
    'FTSE - FTSE 100',
    'DAX - DAX 40',
    'N225 - Nikkei 225',
  ],
};

const FILTER_LABELS = {
  security: 'Security',
  benchmark: 'Benchmark',
  index: 'Index',
};

const FILTER_ICONS = {
  security: TrendingUp,
  benchmark: BarChart3,
  index: Building2,
};

export function GlobalFilterSelector({
  filterType,
  filterValue,
  onFilterChange,
  isEditMode = false,
}: GlobalFilterSelectorProps) {
  const [customInput, setCustomInput] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);

  const Icon = FILTER_ICONS[filterType];
  const options = QUICK_OPTIONS[filterType];

  const handleSelect = (value: string) => {
    onFilterChange(value);
    setShowCustomInput(false);
  };

  const handleCustomSubmit = () => {
    if (customInput.trim()) {
      onFilterChange(customInput.trim());
      setCustomInput('');
      setShowCustomInput(false);
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className="flex items-center gap-2 px-3 py-1.5 bg-[#1a1a1a] hover:bg-[#252525] border border-gray-700 hover:border-blue-500/50 rounded text-xs text-gray-300 transition-colors group"
          title={`Current ${FILTER_LABELS[filterType]}: ${filterValue} (Click to change)`}
        >
          <Icon className="w-3.5 h-3.5 text-blue-500" />
          <div className="flex flex-col items-start">
            <span className="text-[10px] text-gray-500 uppercase tracking-wider">
              {FILTER_LABELS[filterType]}
            </span>
            <span className="font-medium text-white">
              {filterValue}
            </span>
          </div>
          <ChevronDown className="w-3 h-3 text-gray-500 group-hover:text-blue-400 transition-colors" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent 
        align="start" 
        className="bg-[#1a1a1a] border border-gray-800 text-white w-64"
      >
        <div className="px-2 py-1.5 border-b border-gray-800">
          <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">
            Quick Switch {FILTER_LABELS[filterType]}
          </p>
        </div>
        
        {options.map((option) => (
          <DropdownMenuItem
            key={option}
            onClick={() => handleSelect(option)}
            className={`text-sm cursor-pointer focus:bg-blue-600/10 focus:text-blue-400 ${
              filterValue === option ? 'bg-blue-600/20 text-blue-400' : ''
            }`}
          >
            {option}
          </DropdownMenuItem>
        ))}
        
        <div className="border-t border-gray-800 mt-1">
          {!showCustomInput ? (
            <DropdownMenuItem
              onClick={() => setShowCustomInput(true)}
              className="text-sm cursor-pointer text-blue-400 focus:bg-blue-600/10 focus:text-blue-300"
            >
              + Custom {FILTER_LABELS[filterType]}
            </DropdownMenuItem>
          ) : (
            <div className="p-2">
              <input
                type="text"
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleCustomSubmit();
                  if (e.key === 'Escape') setShowCustomInput(false);
                }}
                placeholder={`Enter ${FILTER_LABELS[filterType].toLowerCase()}...`}
                className="w-full bg-[#0f0f0f] border border-gray-700 rounded px-2 py-1 text-xs text-white focus:outline-none focus:border-blue-500"
                autoFocus
              />
              <div className="flex gap-1 mt-1">
                <button
                  onClick={handleCustomSubmit}
                  className="flex-1 px-2 py-1 bg-blue-600 hover:bg-blue-700 rounded text-xs text-white"
                >
                  Apply
                </button>
                <button
                  onClick={() => {
                    setShowCustomInput(false);
                    setCustomInput('');
                  }}
                  className="flex-1 px-2 py-1 bg-gray-700 hover:bg-gray-600 rounded text-xs text-white"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}