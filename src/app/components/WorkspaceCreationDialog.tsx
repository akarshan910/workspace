import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Monitor, LayoutTemplate, FileText } from 'lucide-react';
import { WorkspaceTemplate } from '../types';

interface WorkspaceCreationDialogProps {
  open: boolean;
  onClose: () => void;
  onCreateOptimized: () => void;
  onOpenTemplates: () => void;
  onCreateBlank: () => void;
}

export function WorkspaceCreationDialog({
  open,
  onClose,
  onCreateOptimized,
  onOpenTemplates,
  onCreateBlank,
}: WorkspaceCreationDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-[#1a1a1a] border-gray-800 max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-white text-xl">Create New Workspace</DialogTitle>
          <DialogDescription className="text-gray-400 text-sm">Choose a starting point for your new workspace.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          {/* Option 1: Optimized for Screen */}
          <button
            onClick={() => {
              onOpenTemplates(); // Open ResolutionLayoutDialog instead of directly creating
              onClose();
            }}
            className="flex items-start gap-4 p-6 rounded-lg border border-gray-800 bg-[#0f0f0f] hover:bg-[#1f1f1f] hover:border-blue-500/50 transition-all text-left group"
          >
            <div className="p-3 rounded-lg bg-blue-600/10 group-hover:bg-blue-600/20 transition-colors">
              <Monitor className="w-6 h-6 text-blue-500" />
            </div>
            <div className="flex-1">
              <h3 className="text-white font-medium mb-1">Create a View Optimized for Your Screen</h3>
              <p className="text-gray-400 text-sm">
                System suggests a layout based on your current screen resolution
              </p>
            </div>
          </button>

          {/* Option 2: Sample Views */}
          <button
            onClick={() => {
              onOpenTemplates();
              onClose();
            }}
            className="flex items-start gap-4 p-6 rounded-lg border border-gray-800 bg-[#0f0f0f] hover:bg-[#1f1f1f] hover:border-blue-500/50 transition-all text-left group"
          >
            <div className="p-3 rounded-lg bg-blue-600/10 group-hover:bg-blue-600/20 transition-colors">
              <LayoutTemplate className="w-6 h-6 text-blue-500" />
            </div>
            <div className="flex-1">
              <h3 className="text-white font-medium mb-1">Select a View from Sample View Manager</h3>
              <p className="text-gray-400 text-sm">
                Browse predefined templates for common workflows
              </p>
            </div>
          </button>

          {/* Option 3: Blank Canvas */}
          <button
            onClick={() => {
              onCreateBlank();
              onClose();
            }}
            className="flex items-start gap-4 p-6 rounded-lg border border-gray-800 bg-[#0f0f0f] hover:bg-[#1f1f1f] hover:border-blue-500/50 transition-all text-left group"
          >
            <div className="p-3 rounded-lg bg-blue-600/10 group-hover:bg-blue-600/20 transition-colors">
              <FileText className="w-6 h-6 text-blue-500" />
            </div>
            <div className="flex-1">
              <h3 className="text-white font-medium mb-1">Open a Blank Canvas</h3>
              <p className="text-gray-400 text-sm">
                Start with an empty workspace and add widgets manually
              </p>
            </div>
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}