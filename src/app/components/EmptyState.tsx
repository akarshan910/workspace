import { Button } from './ui/button';
import { Plus, LayoutTemplate, FileText } from 'lucide-react';

interface EmptyStateProps {
  onCreateBlank: () => void;
  onOpenTemplates: () => void;
}

export function EmptyState({ onCreateBlank, onOpenTemplates }: EmptyStateProps) {
  return (
    <div className="flex-1 flex items-center justify-center bg-[#0a0a0a]">
      <div className="max-w-2xl text-center space-y-8">
        <div>
          <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <LayoutTemplate className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-2xl font-semibold text-white mb-2">
            Welcome to Arcana Workspace
          </h2>
          <p className="text-gray-400 max-w-md mx-auto">
            Create personalized workspaces with modular widgets optimized for real-time market
            monitoring and analysis.
          </p>
        </div>

        <div className="pt-4">
          <p className="text-xs text-gray-600">
            Your workspace layouts and configurations will be automatically saved
          </p>
        </div>
      </div>
    </div>
  );
}