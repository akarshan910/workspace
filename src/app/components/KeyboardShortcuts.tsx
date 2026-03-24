import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Command, Edit3, Save, Plus } from 'lucide-react';

interface KeyboardShortcutsProps {
  open: boolean;
  onClose: () => void;
}

export function KeyboardShortcuts({ open, onClose }: KeyboardShortcutsProps) {
  const shortcuts = [
    {
      category: 'Workspace',
      items: [
        { keys: ['Cmd', 'N'], description: 'Create new workspace' },
        { keys: ['Cmd', 'S'], description: 'Save workspace' },
        { keys: ['Cmd', 'E'], description: 'Toggle Edit Mode' },
      ],
    },
    {
      category: 'Pages',
      items: [
        { keys: ['Cmd', 'Shift', 'N'], description: 'Create new page' },
        { keys: ['Cmd', '['], description: 'Previous page' },
        { keys: ['Cmd', ']'], description: 'Next page' },
      ],
    },
    {
      category: 'Widgets',
      items: [
        { keys: ['Cmd', 'K'], description: 'Open widget browser' },
        { keys: ['Delete'], description: 'Remove selected widget' },
      ],
    },
  ];

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-[#1a1a1a] border-gray-800 max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-white text-xl flex items-center gap-2">
            <Command className="w-5 h-5" />
            Keyboard Shortcuts
          </DialogTitle>
          <DialogDescription className="text-sm text-gray-400">
            A list of keyboard shortcuts to help you navigate and edit your workspace.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-6 py-4">
          {shortcuts.map((section) => (
            <div key={section.category}>
              <h3 className="text-sm font-medium text-gray-400 mb-3">
                {section.category}
              </h3>
              <div className="space-y-2">
                {section.items.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between py-2 px-3 rounded bg-[#0f0f0f] border border-gray-800"
                  >
                    <span className="text-sm text-gray-300">{item.description}</span>
                    <div className="flex gap-1">
                      {item.keys.map((key, keyIndex) => (
                        <kbd
                          key={keyIndex}
                          className="px-2 py-1 text-xs font-mono bg-[#1a1a1a] border border-gray-700 rounded text-gray-300"
                        >
                          {key}
                        </kbd>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="text-xs text-gray-500 text-center pt-4 border-t border-gray-800">
          Tip: Most shortcuts work in Edit Mode only
        </div>
      </DialogContent>
    </Dialog>
  );
}