import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { LayoutTemplate, TrendingUp, Newspaper, AlertTriangle, Grid3x3, Briefcase } from 'lucide-react';
import { templates } from '../data/templates';

interface TemplateManagerDialogProps {
  open: boolean;
  onClose: () => void;
  onSelectTemplate: (templateId: string) => void;
}

const templateIcons: Record<string, React.ReactNode> = {
  'portfolio-analysis': <Briefcase className="w-6 h-6" />,
  'single-stock': <TrendingUp className="w-6 h-6" />,
  'market-monitor': <Grid3x3 className="w-6 h-6" />,
  'news-focus': <Newspaper className="w-6 h-6" />,
};

export function TemplateManagerDialog({
  open,
  onClose,
  onSelectTemplate,
}: TemplateManagerDialogProps) {
  const handleSelectTemplate = (templateId: string) => {
    onSelectTemplate(templateId);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-[#1a1a1a] border-gray-800 max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-white text-xl">Sample View Manager</DialogTitle>
          <DialogDescription className="text-gray-400 text-sm mt-2">
            Select a pre-configured workspace template optimized for common use cases
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
          {templates.map((template) => {
            // Extract unique widget types from all pages
            const widgetTypes = template.defaultPages
              .flatMap(page => page.widgets)
              .map(widget => widget.type)
              .filter((type, index, self) => self.indexOf(type) === index)
              .map(type => {
                // Format widget type names
                return type.split('-').map(word => 
                  word.charAt(0).toUpperCase() + word.slice(1)
                ).join(' ');
              });

            return (
              <button
                key={template.id}
                onClick={() => handleSelectTemplate(template.id)}
                className="flex flex-col gap-4 p-6 rounded-lg border border-gray-800 bg-[#0f0f0f] hover:bg-[#1f1f1f] hover:border-blue-500/50 transition-all text-left group"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-blue-600/10 group-hover:bg-blue-600/20 transition-colors text-blue-500">
                    {templateIcons[template.id] || <LayoutTemplate className="w-6 h-6" />}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-medium mb-1">{template.name}</h3>
                    <p className="text-gray-400 text-sm">
                      {template.description}
                    </p>
                  </div>
                </div>
                
                {/* Widget Preview */}
                <div className="mt-2 pt-4 border-t border-gray-800">
                  <p className="text-xs text-gray-500 mb-2">
                    {template.defaultPages.length} page{template.defaultPages.length > 1 ? 's' : ''} • Includes:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {widgetTypes.slice(0, 6).map((widget, index) => (
                      <span
                        key={index}
                        className="text-xs px-2 py-1 bg-gray-800 text-gray-400 rounded"
                      >
                        {widget}
                      </span>
                    ))}
                    {widgetTypes.length > 6 && (
                      <span className="text-xs px-2 py-1 bg-gray-800 text-gray-500 rounded">
                        +{widgetTypes.length - 6} more
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex justify-end gap-2 pt-4 border-t border-gray-800">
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