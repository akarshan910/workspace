import { Search, User, Settings, ChevronDown } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

interface TopNavigationProps {
  onSettingsClick?: () => void;
}

export function TopNavigation({ onSettingsClick }: TopNavigationProps) {
  return (
    <div className="h-12 bg-[#1a1a1a] border-b border-gray-800 flex items-center px-2 sm:px-4 gap-2 sm:gap-4">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded flex items-center justify-center text-white text-xs font-bold">
          A
        </div>
        <span className="text-sm text-gray-300 hidden sm:inline truncate">Arcana-US (Intraday)</span>
        <ChevronDown className="w-3 h-3 text-gray-500 hidden sm:inline" />
      </div>

      {/* Search */}
      <div className="flex-1 max-w-md">
        <div className="relative">
          <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <Input
            type="text"
            placeholder="Search"
            className="w-full bg-[#0f0f0f] border-gray-700 pl-8 h-8 text-sm"
          />
        </div>
      </div>

      {/* Right Menu Items */}
      <div className="flex items-center gap-1 sm:gap-2 ml-auto">
        <Button
          variant="ghost"
          size="icon"
          className="w-8 h-8"
          onClick={onSettingsClick}
        >
          <Settings className="w-4 h-4 text-gray-400" />
        </Button>
        <Button variant="ghost" size="icon" className="w-8 h-8">
          <User className="w-4 h-4 text-gray-400" />
        </Button>
      </div>
    </div>
  );
}