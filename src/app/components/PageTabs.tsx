import { Plus } from 'lucide-react';
import { Button } from './ui/button';
import { Page } from '../types';
import { useState } from 'react';
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from './ui/context-menu';

interface PageTabsProps {
  pages: Page[];
  activePageId: string | null;
  onPageSelect: (id: string) => void;
  onPageCreate: () => void;
  onPageRename: (id: string) => void;
  onPageDelete: (id: string) => void;
  onPageCopy: (id: string) => void;
  onReorderPages: (reorderedPages: Page[]) => void;
  isEditMode: boolean;
}

export function PageTabs({
  pages,
  activePageId,
  onPageSelect,
  onPageCreate,
  onPageRename,
  onPageDelete,
  onPageCopy,
  onReorderPages,
  isEditMode,
}: PageTabsProps) {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const handleDragStart = (e: React.DragEvent, index: number) => {
    if (!isEditMode) {
      e.preventDefault();
      return;
    }
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    if (!isEditMode) return;
    e.preventDefault();
    setDragOverIndex(index);
  };

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    if (!isEditMode) return;
    e.preventDefault();
    if (draggedIndex === null) return;

    const reordered = [...pages];
    const [removed] = reordered.splice(draggedIndex, 1);
    reordered.splice(dropIndex, 0, removed);

    onReorderPages(reordered);
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  return (
    <div className="h-10 bg-[#0a0a0a] border-b border-gray-800 flex items-center px-4 gap-2 overflow-x-auto scrollbar-hide">
      {pages.map((page, index) => (
        <ContextMenu key={page.id}>
          <ContextMenuTrigger>
            <div
              draggable={isEditMode}
              onDragStart={(e) => handleDragStart(e, index)}
              onDragOver={(e) => handleDragOver(e, index)}
              onDrop={(e) => handleDrop(e, index)}
              className={`transition-all ${
                dragOverIndex === index && draggedIndex !== index ? 'ml-2' : ''
              }`}
            >
              <div
                onClick={() => onPageSelect(page.id)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-t cursor-pointer transition-colors whitespace-nowrap ${
                  page.id === activePageId
                    ? 'bg-[#1a1a1a] text-white border-b-2 border-blue-500'
                    : 'text-gray-400 hover:text-white hover:bg-[#151515]'
                } ${isEditMode ? 'cursor-grab active:cursor-grabbing' : ''} ${
                  draggedIndex === index ? 'opacity-50' : ''
                }`}
              >
                <span className="text-xs">{page.name}</span>
                {page.state === 'draft' && (
                  <span className="w-1.5 h-1.5 rounded-full bg-yellow-500"></span>
                )}
              </div>
            </div>
          </ContextMenuTrigger>
          <ContextMenuContent className="w-40 bg-[#1a1a1a] border-gray-700">
            <ContextMenuItem
              onClick={() => onPageRename(page.id)}
              className="text-gray-300 hover:text-white text-xs focus:bg-[#2a2a2a] focus:text-white"
            >
              Rename
            </ContextMenuItem>
            {isEditMode && (
              <>
                <ContextMenuItem
                  onClick={() => onPageCopy(page.id)}
                  className="text-gray-300 hover:text-white text-xs focus:bg-[#2a2a2a] focus:text-white"
                >
                  Duplicate
                </ContextMenuItem>
                <ContextMenuItem
                  onClick={() => onPageDelete(page.id)}
                  className="text-red-400 hover:text-red-300 text-xs focus:bg-red-600/10 focus:text-red-300"
                >
                  Delete
                </ContextMenuItem>
              </>
            )}
          </ContextMenuContent>
        </ContextMenu>
      ))}

      <Button
        variant="ghost"
        size="sm"
        onClick={onPageCreate}
        disabled={!isEditMode}
        className="h-7 px-2 text-xs text-gray-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
      >
        <Plus className="w-3 h-3 mr-1" />
        New Page
      </Button>
    </div>
  );
}