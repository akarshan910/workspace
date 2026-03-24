import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Workspace } from '../types';
import { Trash2, Layers, FileText, Settings as SettingsIcon } from 'lucide-react';
import { Button } from './ui/button';

interface SettingsDialogProps {
  open: boolean;
  onClose: () => void;
  workspaces: Workspace[];
  onDeleteWorkspace: (id: string) => void;
}

export function SettingsDialog({
  open,
  onClose,
  workspaces,
  onDeleteWorkspace,
}: SettingsDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-[#0a0a0a] border border-gray-800 max-w-4xl max-h-[85vh] p-0 gap-0 overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-800 flex items-center justify-between">
          <DialogHeader className="p-0 space-y-0">
            <DialogTitle className="text-white text-xl font-semibold flex items-center gap-2">
              <SettingsIcon className="w-5 h-5 text-blue-500" />
              Settings
            </DialogTitle>
            <DialogDescription className="sr-only">
              Configure application settings and manage workspaces
            </DialogDescription>
          </DialogHeader>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="workspaces" className="flex flex-col h-full">
          <TabsList className="bg-[#0f0f0f] border-b border-gray-800 rounded-none w-full justify-start px-6 h-12 gap-0">
            <TabsTrigger 
              value="workspaces"
              className="text-gray-400 hover:text-gray-200 hover:bg-gray-800/50 data-[state=active]:bg-transparent data-[state=active]:text-blue-500 data-[state=active]:border-b-2 data-[state=active]:border-blue-500 rounded-none px-4 border-b-2 border-transparent transition-colors"
            >
              <Layers className="w-4 h-4 mr-2" />
              Workspaces
            </TabsTrigger>
            <TabsTrigger 
              value="general"
              className="text-gray-400 hover:text-gray-200 hover:bg-gray-800/50 data-[state=active]:bg-transparent data-[state=active]:text-blue-500 data-[state=active]:border-b-2 data-[state=active]:border-blue-500 rounded-none px-4 border-b-2 border-transparent transition-colors"
            >
              <SettingsIcon className="w-4 h-4 mr-2" />
              General
            </TabsTrigger>
            <TabsTrigger 
              value="about"
              className="text-gray-400 hover:text-gray-200 hover:bg-gray-800/50 data-[state=active]:bg-transparent data-[state=active]:text-blue-500 data-[state=active]:border-b-2 data-[state=active]:border-blue-500 rounded-none px-4 border-b-2 border-transparent transition-colors"
            >
              <FileText className="w-4 h-4 mr-2" />
              About
            </TabsTrigger>
          </TabsList>
          
          {/* Workspaces Tab */}
          <TabsContent value="workspaces" className="p-6 space-y-4 overflow-y-auto flex-1 m-0">
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Workspace Management</h3>
              <p className="text-sm text-gray-400">
                Manage and organize your workspaces. Delete workspaces you no longer need.
              </p>
            </div>

            {workspaces.length === 0 ? (
              <div className="py-12 text-center">
                <Layers className="w-12 h-12 text-gray-700 mx-auto mb-3" />
                <p className="text-gray-500 text-sm">No workspaces created yet</p>
                <p className="text-gray-600 text-xs mt-1">Create a workspace to get started</p>
              </div>
            ) : (
              <div className="space-y-3 mt-6">
                {workspaces.map((workspace) => (
                  <div
                    key={workspace.id}
                    className="group flex items-start justify-between p-4 rounded-lg bg-[#0f0f0f] border border-gray-800 hover:border-gray-700 transition-colors"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="text-white font-medium">
                          {workspace.name}
                        </div>
                        {workspace.isActive && (
                          <span className="px-2 py-0.5 text-xs font-medium bg-blue-600/20 text-blue-400 border border-blue-600/30 rounded">
                            Active
                          </span>
                        )}
                        {workspace.hasUnsavedChanges && (
                          <span className="px-2 py-0.5 text-xs font-medium bg-yellow-600/20 text-yellow-400 border border-yellow-600/30 rounded">
                            Draft
                          </span>
                        )}
                      </div>
                      
                      <div className="flex items-center gap-4 text-xs text-gray-400">
                        <span className="flex items-center gap-1.5">
                          <FileText className="w-3.5 h-3.5" />
                          {workspace.pages.length} page{workspace.pages.length !== 1 ? 's' : ''}
                        </span>
                        {workspace.version && (
                          <span>
                            v{workspace.version}
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onDeleteWorkspace(workspace.id)}
                      className="text-gray-400 hover:text-red-400 hover:bg-red-600/10 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 className="w-4 h-4 mr-1.5" />
                      Delete
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>
          
          {/* General Tab */}
          <TabsContent value="general" className="p-6 space-y-4 overflow-y-auto flex-1 m-0">
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider">General Settings</h3>
              <p className="text-sm text-gray-400">
                Configure application preferences and behavior.
              </p>
            </div>

            <div className="space-y-4 mt-6">
              {/* Appearance */}
              <div className="p-4 rounded-lg bg-[#0f0f0f] border border-gray-800">
                <h4 className="text-sm font-medium text-white mb-3">Appearance</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">Theme</span>
                    <span className="text-sm text-gray-300">Dark (Default)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">Grid Density</span>
                    <span className="text-sm text-gray-300">Comfortable</span>
                  </div>
                </div>
              </div>

              {/* Data */}
              <div className="p-4 rounded-lg bg-[#0f0f0f] border border-gray-800">
                <h4 className="text-sm font-medium text-white mb-3">Data & Storage</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">Auto-save</span>
                    <span className="text-sm text-green-400">Enabled</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">Local Storage</span>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-xs h-7 border-gray-700 hover:bg-gray-800"
                    >
                      Clear Cache
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
          
          {/* About Tab */}
          <TabsContent value="about" className="p-6 space-y-4 overflow-y-auto flex-1 m-0">
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider">About Arcana Workspace</h3>
              <p className="text-sm text-gray-400">
                Professional workspace management for institutional investors.
              </p>
            </div>

            <div className="space-y-4 mt-6">
              <div className="p-6 rounded-lg bg-[#0f0f0f] border border-gray-800 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">A</span>
                </div>
                <h4 className="text-lg font-semibold text-white mb-1">Arcana Workspace</h4>
                <p className="text-sm text-gray-400 mb-4">Version 1.0.0</p>
                <p className="text-xs text-gray-500 max-w-md mx-auto">
                  A Bloomberg Launchpad-style modular workspace application designed for institutional investors and analysts.
                </p>
              </div>

              <div className="p-4 rounded-lg bg-[#0f0f0f] border border-gray-800">
                <h4 className="text-sm font-medium text-white mb-3">Features</h4>
                <ul className="space-y-2 text-xs text-gray-400">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-0.5">•</span>
                    <span>Multi-workspace management with drag-and-drop positioning</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-0.5">•</span>
                    <span>11 different widget types for comprehensive market analysis</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-0.5">•</span>
                    <span>Persistent state management with draft/saved states</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-0.5">•</span>
                    <span>Professional Bloomberg Terminal-inspired interface</span>
                  </li>
                </ul>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}