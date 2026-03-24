import { Plus, Settings } from 'lucide-react';
import { Button } from './ui/button';

interface EmptyToolbarProps {
  onCreateNew: () => void;
  onSettings: () => void;
}

export function EmptyToolbar({ onCreateNew, onSettings }: EmptyToolbarProps) {
  return (
    <div className="h-12 bg-[#0d0d0d] border-b border-gray-800 flex items-center px-4 gap-3">
      {/* ARCANA Branding */}
      <div className="text-sm font-semibold text-blue-500 tracking-wider">
        ARCANA
      </div>
      
      <div className="h-6 w-px bg-gray-700" />

      {/* Empty State Message */}
      <div className="flex-1 text-xs text-gray-500">
        No workspaces created
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2">
        <Button 
          size="sm" 
          onClick={onCreateNew}
          className="h-9 bg-blue-600 hover:bg-blue-700 text-white gap-1.5"
        >
          <Plus className="w-4 h-4" />
          Create New
        </Button>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={onSettings}
          className="h-9 text-gray-400 hover:text-white hover:bg-[#1a1a1a] gap-1.5"
        >
          <Settings className="w-4 h-4" />
          Settings
        </Button>
      </div>
    </div>
  );
}
