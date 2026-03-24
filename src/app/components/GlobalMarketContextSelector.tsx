import { useState } from 'react';
import { ChevronDown, Globe } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuLabel,
} from './ui/dropdown-menu';

export interface MarketContext {
  region: string;
  dataMode: string;
  label: string;
}

interface GlobalMarketContextSelectorProps {
  currentContext: MarketContext;
  onContextChange: (context: MarketContext) => void;
}

const marketContexts: MarketContext[] = [
  { region: 'US', dataMode: 'Intraday', label: 'Arcana-US (Intraday)' },
  { region: 'US', dataMode: 'End of Day', label: 'Arcana-US (End of Day)' },
  { region: 'US', dataMode: 'Historical', label: 'Arcana-US (Historical)' },
  { region: 'Europe', dataMode: 'Intraday', label: 'Arcana-Europe (Intraday)' },
  { region: 'Europe', dataMode: 'End of Day', label: 'Arcana-Europe (End of Day)' },
  { region: 'Asia', dataMode: 'Intraday', label: 'Arcana-Asia (Intraday)' },
  { region: 'Asia', dataMode: 'End of Day', label: 'Arcana-Asia (End of Day)' },
  { region: 'Global', dataMode: 'Intraday', label: 'Arcana-Global (Intraday)' },
  { region: 'Global', dataMode: 'End of Day', label: 'Arcana-Global (End of Day)' },
];

// Group contexts by region
const groupedContexts = marketContexts.reduce((acc, context) => {
  if (!acc[context.region]) {
    acc[context.region] = [];
  }
  acc[context.region].push(context);
  return acc;
}, {} as Record<string, MarketContext[]>);

export function GlobalMarketContextSelector({
  currentContext,
  onContextChange,
}: GlobalMarketContextSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (context: MarketContext) => {
    onContextChange(context);
    setIsOpen(false);
  };

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger
        className="h-8 px-3 bg-[#1a1a1a] border border-gray-700 rounded hover:bg-[#2a2a2a] hover:border-gray-600 text-gray-300 hover:text-white transition-colors gap-2 min-w-[200px] flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-[#0d0d0d]"
        title="Controls market region and data frequency for all workspaces"
      >
        <div className="flex items-center gap-2">
          <Globe className="w-3.5 h-3.5 text-blue-500" />
          <span className="text-sm truncate">{currentContext.label}</span>
        </div>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        className="w-[260px] bg-[#1a1a1a] border-gray-700 max-h-[400px] overflow-y-auto"
      >
        <div className="px-2 py-1.5">
          <p className="text-xs text-gray-500">
            Global market context applies to all workspaces
          </p>
        </div>
        <DropdownMenuSeparator className="bg-gray-700" />
        
        {Object.entries(groupedContexts).map(([region, contexts], groupIndex) => (
          <div key={region}>
            <DropdownMenuLabel className="text-xs text-gray-500 px-2 py-1.5">
              {region}
            </DropdownMenuLabel>
            {contexts.map((context) => (
              <DropdownMenuItem
                key={context.label}
                onClick={() => handleSelect(context)}
                className={`px-3 py-2 cursor-pointer focus:bg-[#2a2a2a] ${
                  currentContext.label === context.label
                    ? 'bg-blue-600/10 text-blue-400'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                <div className="flex flex-col">
                  <span className="text-sm">{context.label}</span>
                  <span className="text-xs text-gray-500">
                    {context.region} • {context.dataMode}
                  </span>
                </div>
              </DropdownMenuItem>
            ))}
            {groupIndex < Object.entries(groupedContexts).length - 1 && (
              <DropdownMenuSeparator className="bg-gray-700 my-1" />
            )}
          </div>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}