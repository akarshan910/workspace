import { Plus, Settings } from 'lucide-react';
import { Button } from './ui/button';

interface EntryToolbarProps {
  onCreateNew: () => void;
  onSettings: () => void;
}

export function EntryToolbar({ onCreateNew, onSettings }: EntryToolbarProps) {
  return (
    <div className="h-12 bg-[#0f0f0f] border-b border-gray-800 flex items-center justify-between px-4">
      {/* Logo/Branding */}
      <div className="flex items-center gap-3">
        <div className="text-blue-500 font-bold text-lg">ARCANA</div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <Button
          onClick={onCreateNew}
          size="sm"
          className="bg-blue-600 hover:bg-blue-700 text-white gap-2"
        >
          <Plus className="w-4 h-4" />
          Create New
        </Button>
        <Button
          onClick={onSettings}
          size="sm"
          variant="ghost"
          className="text-gray-400 hover:text-white hover:bg-gray-800"
        >
          <Settings className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
