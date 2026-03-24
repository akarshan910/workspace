import { Copy, Share2, Edit3, Save, Pencil, MoreVertical, Trash2, X } from 'lucide-react';
import { Button } from './ui/button';
import { Workspace } from '../types';
import { Badge } from './ui/badge';
import { useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { GlobalFilterSelector } from './GlobalFilterSelector';

interface WorkspaceActionsProps {
  workspace: Workspace | null;
  isEditMode: boolean;
  onToggleEdit: () => void;
  onSaveCopy: () => void;
  onShare: () => void;
  onSave: () => void;
  onRename: (newName: string) => void;
  onUpdateGlobalSettings?: (settings: Record<string, any>) => void;
  onDeleteWorkspace?: (id: string) => void;
  onDiscard?: () => void;
}

export function WorkspaceActions({
  workspace,
  isEditMode,
  onToggleEdit,
  onSaveCopy,
  onShare,
  onSave,
  onRename,
  onUpdateGlobalSettings,
  onDeleteWorkspace,
  onDiscard,
}: WorkspaceActionsProps) {
  const [isEditingName, setIsEditingName] = useState(false);
  const [editedName, setEditedName] = useState('');

  if (!workspace) return null;

  // Detect global settings from template
  const getGlobalSettingInfo = (): { type: 'security' | 'benchmark' | 'index' | null; value: string | null } => {
    if (!workspace.globalSettings) return { type: null, value: null };
    
    // Check for security setting
    if (workspace.globalSettings.security) {
      return { type: 'security', value: workspace.globalSettings.security };
    }
    
    // Check for benchmark setting
    if (workspace.globalSettings.benchmark) {
      return { type: 'benchmark', value: workspace.globalSettings.benchmark };
    }
    
    // Check for index setting (used in market monitor templates)
    if (workspace.globalSettings.index) {
      return { type: 'index', value: workspace.globalSettings.index };
    }
    
    // Legacy support for filterType/filterValue
    if (workspace.globalSettings.filterType && workspace.globalSettings.filterValue) {
      return { 
        type: workspace.globalSettings.filterType as 'security' | 'benchmark' | 'index', 
        value: workspace.globalSettings.filterValue 
      };
    }
    
    return { type: null, value: null };
  };

  const globalSettingInfo = getGlobalSettingInfo();

  const handleNameClick = () => {
    if (!isEditMode) return;
    setIsEditingName(true);
    setEditedName(workspace.name);
  };

  const handleNameSave = () => {
    if (editedName.trim()) {
      onRename(editedName.trim());
    }
    setIsEditingName(false);
  };

  const handleNameKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleNameSave();
    } else if (e.key === 'Escape') {
      setIsEditingName(false);
    }
  };

  return (
    <div className="h-11 bg-[#0a0a0a] border-b border-gray-800 flex items-center px-4 gap-3">
      {/* Workspace Name */}
      <div className="flex items-center gap-2">
        {isEditingName ? (
          <input
            type="text"
            value={editedName}
            onChange={(e) => setEditedName(e.target.value)}
            onBlur={handleNameSave}
            onKeyDown={handleNameKeyDown}
            className="bg-[#1a1a1a] border border-blue-500 rounded px-2 py-1 text-sm text-white focus:outline-none"
            autoFocus
          />
        ) : (
          <div
            onClick={handleNameClick}
            className={`text-sm font-medium text-white flex items-center gap-1.5 ${
              isEditMode ? 'cursor-pointer hover:text-blue-400' : ''
            }`}
          >
            {workspace.name}
            {isEditMode && <Pencil className="w-3 h-3 text-gray-500" />}
          </div>
        )}
        
        {/* Draft Indicator */}
        {workspace.hasUnsavedChanges && (
          <Badge variant="outline" className="h-5 text-xs border-yellow-500 text-yellow-500">
            Draft
          </Badge>
        )}
      </div>

      {/* Global Filter - Conditional on Template with Global Settings */}
      {globalSettingInfo.type && globalSettingInfo.value && (
        <GlobalFilterSelector
          filterType={globalSettingInfo.type}
          filterValue={globalSettingInfo.value}
          onFilterChange={(newValue) => {
            if (onUpdateGlobalSettings && globalSettingInfo.type) {
              onUpdateGlobalSettings({
                ...workspace.globalSettings,
                // Update the specific field (e.g., security, benchmark, or index)
                [globalSettingInfo.type]: newValue,
              });
            }
          }}
          isEditMode={isEditMode}
        />
      )}

      <div className="flex items-center gap-2 ml-auto">
        <Button
          variant="ghost"
          size="sm"
          onClick={onSaveCopy}
          className="h-8 text-xs text-gray-300 hover:text-white hover:bg-[#1a1a1a]"
        >
          <Copy className="w-3 h-3 mr-1" />
          Save a Copy
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={onShare}
          className="h-8 text-xs text-gray-300 hover:text-white hover:bg-[#1a1a1a]"
        >
          <Share2 className="w-3 h-3 mr-1" />
          Share
        </Button>
        
        {/* Customize/Save Toggle with Dropdown */}
        <div className="flex items-center">
          <Button
            size="sm"
            onClick={isEditMode ? onSave : onToggleEdit}
            className={`h-8 text-xs rounded-r-none ${
              isEditMode
                ? 'bg-green-600 hover:bg-green-700 text-white'
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            {isEditMode ? (
              <>
                <Save className="w-3 h-3 mr-1" />
                Save
              </>
            ) : workspace.hasUnsavedChanges ? (
              <>
                <Save className="w-3 h-3 mr-1" />
                Save
              </>
            ) : (
              <>
                <Edit3 className="w-3 h-3 mr-1" />
                Customize
              </>
            )}
          </Button>
          
          {isEditMode && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className={`h-8 w-8 p-0 rounded-l-none border-l border-green-700 ${
                    isEditMode
                      ? 'bg-green-600 hover:bg-green-700 text-white'
                      : 'bg-blue-600 hover:bg-blue-700 text-white'
                  }`}
                >
                  <MoreVertical className="w-3 h-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent 
                align="end" 
                className="bg-[#1a1a1a] border border-gray-800 text-white"
              >
                <DropdownMenuItem
                  onClick={() => onDeleteWorkspace?.(workspace.id)}
                  className="text-red-400 focus:text-red-300 focus:bg-red-600/10 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete Workspace
                </DropdownMenuItem>
                {onDiscard && (
                  <DropdownMenuItem
                    onClick={onDiscard}
                    className="text-red-400 focus:text-red-300 focus:bg-red-600/10 cursor-pointer"
                  >
                    <X className="w-4 h-4 mr-2" />
                    Discard Changes
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>
    </div>
  );
}