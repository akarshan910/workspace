import { Search, Plus, X, Settings } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Workspace } from '../types';
import { useState, useRef } from 'react';
import { GlobalMarketContextSelector, MarketContext } from './GlobalMarketContextSelector';

interface WorkspaceToolbarProps {
  workspaces: Workspace[];
  activeWorkspaceId: string | null;
  onWorkspaceSelect: (id: string) => void;
  onCreateNew: () => void;
  onSearch: (query: string) => void;
  searchQuery: string;
  onReorderWorkspaces: (reorderedWorkspaces: Workspace[]) => void;
  onOpenSearch?: () => void;
  onSettings?: () => void;
  marketContext?: MarketContext;
  onMarketContextChange?: (context: MarketContext) => void;
}

export function WorkspaceToolbar({
  workspaces,
  activeWorkspaceId,
  onWorkspaceSelect,
  onCreateNew,
  onSearch,
  searchQuery,
  onReorderWorkspaces,
  onOpenSearch,
  onSettings,
  marketContext,
  onMarketContextChange,
}: WorkspaceToolbarProps) {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    setDragOverIndex(index);
  };

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
    if (draggedIndex === null) return;

    const reordered = [...workspaces];
    const [removed] = reordered.splice(draggedIndex, 1);
    reordered.splice(dropIndex, 0, removed);

    onReorderWorkspaces(reordered);
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  return (
    <div className="h-12 bg-[#0d0d0d] border-b border-gray-800 flex items-center px-2 sm:px-4 gap-2 sm:gap-3">
      {/* ARCANA Branding */}
      <div className="text-sm font-semibold text-blue-500 tracking-wider hidden sm:block">
        ARCANA
      </div>
      
      <div className="h-6 w-px bg-gray-700 hidden sm:block" />

      {/* Market Context Selector */}
      {marketContext && onMarketContextChange && (
        <>
          <GlobalMarketContextSelector
            currentContext={marketContext}
            onContextChange={onMarketContextChange}
          />
          <div className="h-6 w-px bg-gray-700 hidden sm:block" />
        </>
      )}

      {/* Search Bar */}
      <div className="relative w-40 sm:w-64">
        <button
          onClick={onOpenSearch}
          className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors z-10"
        >
          <Search className="w-4 h-4" />
        </button>
        <Input
          type="text"
          placeholder="Add widgets or templates..."
          value={searchQuery}
          onChange={(e) => onSearch(e.target.value)}
          onClick={onOpenSearch}
          className="w-full bg-[#1a1a1a] border-gray-700 pl-8 pr-8 h-9 text-sm cursor-pointer"
          readOnly
        />
        {searchQuery && (
          <button
            onClick={() => onSearch('')}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Workspace Tabs */}
      <div className="flex items-center gap-1 flex-1 overflow-x-auto scrollbar-hide">
        {workspaces.map((workspace, index) => (
          <div
            key={workspace.id}
            draggable
            onDragStart={(e) => handleDragStart(e, index)}
            onDragOver={(e) => handleDragOver(e, index)}
            onDrop={(e) => handleDrop(e, index)}
            className={`transition-all ${
              dragOverIndex === index && draggedIndex !== index
                ? 'ml-2'
                : ''
            }`}
          >
            <Button
              variant={workspace.id === activeWorkspaceId ? 'secondary' : 'ghost'}
              size="sm"
              onClick={() => onWorkspaceSelect(workspace.id)}
              className={`h-9 px-3 text-xs whitespace-nowrap cursor-grab active:cursor-grabbing ${
                workspace.id === activeWorkspaceId
                  ? 'bg-[#1a1a1a] text-white border-b-2 border-blue-500'
                  : 'text-gray-400 hover:text-white hover:bg-[#1a1a1a]'
              } ${draggedIndex === index ? 'opacity-50' : ''}`}
            >
              {workspace.name}
              {workspace.hasUnsavedChanges && (
                <span className="ml-1 text-yellow-500">•</span>
              )}
            </Button>
          </div>
        ))}
      </div>

      {/* Create New Button */}
      <Button 
        size="sm" 
        onClick={onCreateNew}
        className="h-9 bg-blue-600 hover:bg-blue-700 text-white whitespace-nowrap gap-1.5"
      >
        <Plus className="w-4 h-4" />
        <span className="hidden sm:inline">Create New</span>
      </Button>

      {/* Settings Button */}
      {onSettings && (
        <Button
          size="sm"
          onClick={onSettings}
          className="h-9 bg-gray-600 hover:bg-gray-700 text-white whitespace-nowrap gap-1.5"
        >
          <Settings className="w-4 h-4" />
          <span className="hidden sm:inline">Settings</span>
        </Button>
      )}
    </div>
  );
}