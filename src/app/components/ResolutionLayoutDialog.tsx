import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Monitor, Grid3x3, Layout } from 'lucide-react';
import { resolutionLayouts } from '../data/resolution-layouts';

interface ResolutionLayoutDialogProps {
  open: boolean;
  onClose: () => void;
  onSelectLayout: (layoutId: string) => void;
}

export function ResolutionLayoutDialog({
  open,
  onClose,
  onSelectLayout,
}: ResolutionLayoutDialogProps) {
  const handleSelectLayout = (layoutId: string) => {
    onSelectLayout(layoutId);
    onClose();
  };

  // Get current screen resolution
  const currentResolution = `${window.screen.width} × ${window.screen.height}`;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-[#1a1a1a] border-gray-800 max-w-5xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-white text-xl">Sample View Manager</DialogTitle>
          <DialogDescription className="text-gray-400 text-sm">
            Select a workspace layout optimized for different screen resolutions.
          </DialogDescription>
          <div className="flex items-center gap-2 text-xs pt-2">
            <Monitor className="w-4 h-4 text-blue-500" />
            <span className="text-gray-500">
              Current Resolution: <span className="text-blue-400">{currentResolution}</span>
            </span>
          </div>
        </DialogHeader>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 py-4">
          {resolutionLayouts.map((layout) => {
            const isCurrent = layout.resolution === currentResolution;
            
            return (
              <button
                key={layout.id}
                onClick={() => handleSelectLayout(layout.id)}
                className={`relative flex flex-col gap-3 p-5 rounded-lg border transition-all text-left group ${
                  isCurrent
                    ? 'border-blue-500 bg-blue-600/10'
                    : 'border-gray-800 bg-[#0f0f0f] hover:bg-[#1f1f1f] hover:border-blue-500/50'
                }`}
              >
                {isCurrent && (
                  <div className="absolute top-2 right-2">
                    <span className="text-[10px] px-2 py-0.5 bg-blue-600 text-white rounded font-medium">
                      RECOMMENDED
                    </span>
                  </div>
                )}
                
                {/* Layout Visual Representation */}
                <div className="w-full aspect-video bg-[#0a0a0a] rounded border border-gray-700 p-2 flex items-center justify-center">
                  <div 
                    className="grid gap-1 w-full h-full"
                    style={{
                      gridTemplateColumns: `repeat(${Math.ceil(Math.sqrt(layout.panels))}, 1fr)`,
                      gridTemplateRows: `repeat(${Math.ceil(layout.panels / Math.ceil(Math.sqrt(layout.panels)))}, 1fr)`,
                    }}
                  >
                    {Array.from({ length: layout.panels }).map((_, i) => (
                      <div
                        key={i}
                        className="bg-blue-600/20 border border-blue-500/30 rounded-sm"
                      />
                    ))}
                  </div>
                </div>
                
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="text-white font-medium">{layout.name}</h3>
                    <div className="flex items-center gap-1 text-blue-400">
                      <Grid3x3 className="w-3.5 h-3.5" />
                      <span className="text-xs font-medium">{layout.panels}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-1">
                    <p className="text-blue-400 text-xs font-mono">
                      {layout.resolution}
                    </p>
                    <p className="text-gray-400 text-xs">
                      {layout.description}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex justify-between items-center pt-4 border-t border-gray-800">
          <p className="text-xs text-gray-500">
            Layouts can be customized after creation in edit mode
          </p>
          <Button
            onClick={onClose}
            variant="outline"
            className="border-gray-700 text-gray-300 hover:bg-[#2a2a2a]"
          >
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}