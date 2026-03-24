import { useState, useEffect } from 'react';
import { EmptyToolbar } from './components/EmptyToolbar';
import { WorkspaceToolbar } from './components/WorkspaceToolbar';
import { WorkspaceActions } from './components/WorkspaceActions';
import { PageTabs } from './components/PageTabs';
import { GridCanvas } from './components/GridCanvas';
import { EmptyState } from './components/EmptyState';
import { WidgetBrowser } from './components/WidgetBrowser';
import { WorkspaceCreationDialog } from './components/WorkspaceCreationDialog';
import { ResolutionLayoutDialog } from './components/ResolutionLayoutDialog';
import { ConfirmDialog } from './components/ConfirmDialog';
import { SettingsDialog } from './components/SettingsDialog';
import { ShareDialog, AccessType, SharedUser } from './components/ShareDialog';
import { GlobalMarketContextSelector, MarketContext } from './components/GlobalMarketContextSelector';
import { GlobalSettingsDialog } from './components/GlobalSettingsDialog';
import { RenameDialog } from './components/RenameDialog';
import { Workspace, Page, WidgetConfig, WidgetType, WorkspaceTemplate } from './types';
import { widgetDefinitions } from './data/widget-definitions';
import { resolutionLayouts } from './data/resolution-layouts';
import { createOptimizedWorkspace } from './utils/workspace-generator';
import { toast } from 'sonner';
import { Toaster } from './components/ui/sonner';

function App() {
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  const [activeWorkspaceId, setActiveWorkspaceId] = useState<string | null>(null);
  const [activePageId, setActivePageId] = useState<string | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showWidgetBrowser, setShowWidgetBrowser] = useState(false);
  const [showCreationDialog, setShowCreationDialog] = useState(false);
  const [showTemplateDialog, setShowTemplateDialog] = useState(false);
  const [showSettingsDialog, setShowSettingsDialog] = useState(false);
  const [showShareDialog, setShowShareDialog] = useState(false);
  const [savedWorkspaceState, setSavedWorkspaceState] = useState<Workspace | null>(null);
  
  // Rename dialog state
  const [showRenameDialog, setShowRenameDialog] = useState(false);
  const [renamePageId, setRenamePageId] = useState<string | null>(null);
  
  // Template with global settings state
  const [pendingTemplate, setPendingTemplate] = useState<WorkspaceTemplate | null>(null);
  const [showGlobalSettingsDialog, setShowGlobalSettingsDialog] = useState(false);
  
  // Global Market Context
  const [marketContext, setMarketContext] = useState<MarketContext>(() => {
    const saved = localStorage.getItem('arcana-market-context');
    if (saved) {
      return JSON.parse(saved);
    }
    return { region: 'US', dataMode: 'Intraday', label: 'Arcana-US (Intraday)' };
  });
  
  // Confirmation dialogs
  const [confirmDialog, setConfirmDialog] = useState<{
    open: boolean;
    title: string;
    description: string;
    onConfirm: () => void;
    variant?: 'default' | 'destructive';
  }>({
    open: false,
    title: '',
    description: '',
    onConfirm: () => {},
  });
  
  const [pendingWorkspaceSwitch, setPendingWorkspaceSwitch] = useState<string | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('arcana-workspaces');
    if (saved) {
      const loaded = JSON.parse(saved);
      setWorkspaces(loaded);
      if (loaded.length > 0) {
        const lastActive = loaded.find((w: Workspace) => w.isActive) || loaded[0];
        setActiveWorkspaceId(lastActive.id);
        if (lastActive.pages.length > 0) {
          setActivePageId(lastActive.pages[0].id);
        }
      }
    }
  }, []);

  // Save to localStorage whenever workspaces change
  useEffect(() => {
    if (workspaces.length > 0) {
      localStorage.setItem('arcana-workspaces', JSON.stringify(workspaces));
    } else {
      localStorage.removeItem('arcana-workspaces');
    }
  }, [workspaces]);

  // Save market context to localStorage
  useEffect(() => {
    localStorage.setItem('arcana-market-context', JSON.stringify(marketContext));
  }, [marketContext]);

  const activeWorkspace = workspaces.find((w) => w.id === activeWorkspaceId) || null;
  const activePage = activeWorkspace?.pages.find((p) => p.id === activePageId) || null;

  const handleMarketContextChange = (context: MarketContext) => {
    setMarketContext(context);
    toast.success(`Switched to ${context.label}`);
  };

  const handleCreateBlankWorkspace = () => {
    const newWorkspace: Workspace = {
      id: `ws-${Date.now()}`,
      name: `Workspace ${workspaces.length + 1}`,
      pages: [
        {
          id: `page-${Date.now()}`,
          name: 'Page 1',
          widgets: [],
          state: 'draft',
          // Blank canvas has no fixed dimensions - infinite scrolling
        },
      ],
      isDraft: true,
      isActive: true,
      state: 'draft',
      hasUnsavedChanges: true,
      version: 1,
    };

    setWorkspaces([
      ...workspaces.map((w) => ({ ...w, isActive: false })),
      newWorkspace,
    ]);
    setActiveWorkspaceId(newWorkspace.id);
    setActivePageId(newWorkspace.pages[0].id);
    setIsEditMode(true);
    toast.success('New workspace created');
  };

  const handleCreateOptimizedWorkspace = () => {
    const optimizedWorkspace = createOptimizedWorkspace();
    
    setWorkspaces([
      ...workspaces.map((w) => ({ ...w, isActive: false })),
      optimizedWorkspace,
    ]);
    setActiveWorkspaceId(optimizedWorkspace.id);
    setActivePageId(optimizedWorkspace.pages[0].id);
    setIsEditMode(true);
    toast.success('Optimized workspace created for your screen');
  };

  // Handler for template selection (from WidgetBrowser)
  const handleSelectTemplate = (template: WorkspaceTemplate) => {
    // Check if template requires global settings
    if (template.requiredGlobalSettings && template.requiredGlobalSettings.length > 0) {
      setPendingTemplate(template);
      setShowGlobalSettingsDialog(true);
    } else {
      createWorkspaceFromTemplate(template, {});
    }
  };

  // Create workspace from template with optional global settings
  const createWorkspaceFromTemplate = (template: WorkspaceTemplate, globalSettings: Record<string, string>) => {
    const timestamp = Date.now();
    
    // Create pages from template
    const pages: Page[] = template.defaultPages.map((templatePage, index) => ({
      id: `page-${timestamp}-${index}`,
      name: templatePage.name,
      widgets: templatePage.widgets.map((w, widgetIndex) => ({
        ...w,
        id: `widget-${timestamp}-${widgetIndex}`,
      })),
      state: 'draft' as const,
      canvasDimensions: templatePage.canvasDimensions,
    }));

    // Build global settings object
    const workspaceGlobalSettings: Record<string, any> = {};
    if (template.requiredGlobalSettings) {
      template.requiredGlobalSettings.forEach(key => {
        if (globalSettings[key]) {
          workspaceGlobalSettings[key] = globalSettings[key];
        }
      });
    }

    // Create new workspace
    const newWorkspace: Workspace = {
      id: `ws-${timestamp}`,
      name: template.name,
      pages,
      globalSettings: Object.keys(workspaceGlobalSettings).length > 0 ? workspaceGlobalSettings : undefined,
      isDraft: true,
      isActive: true,
      state: 'draft',
      hasUnsavedChanges: true,
      version: 1,
      templateId: template.id,
    };

    setWorkspaces([
      ...workspaces.map((w) => ({ ...w, isActive: false })),
      newWorkspace,
    ]);
    setActiveWorkspaceId(newWorkspace.id);
    setActivePageId(newWorkspace.pages[0].id);
    setIsEditMode(true);
    
    const settingsInfo = Object.keys(workspaceGlobalSettings).length > 0 
      ? ` with ${Object.entries(workspaceGlobalSettings).map(([k, v]) => `${k}: ${v}`).join(', ')}`
      : '';
    toast.success(`Created ${template.name} workspace${settingsInfo}`);
  };

  const handleCreateFromLayout = (layoutId: string) => {
    // Find the resolution layout by ID
    const layout = resolutionLayouts.find(l => l.id === layoutId);
    if (!layout) {
      toast.error('Layout not found');
      return;
    }
    
    // Create workspace with canvas dimensions but no widgets
    const newWorkspace: Workspace = {
      id: `ws-${Date.now()}`,
      name: `${layout.name} - ${layout.resolution}`,
      pages: [
        {
          id: `page-${Date.now()}`,
          name: 'Page 1',
          widgets: [], // Start with no widgets
          state: 'draft',
          canvasDimensions: layout.gridConfig, // Set canvas dimensions from layout
        },
      ],
      isDraft: true,
      isActive: true,
      state: 'draft',
      hasUnsavedChanges: true,
      version: 1,
    };
    
    setWorkspaces([
      ...workspaces.map((w) => ({ ...w, isActive: false })),
      newWorkspace,
    ]);
    setActiveWorkspaceId(newWorkspace.id);
    setActivePageId(newWorkspace.pages[0].id);
    setIsEditMode(true);
    toast.success(`Created workspace with ${layout.name} layout`);
  };

  // For backwards compatibility - redirect to layout handler
  const handleCreateFromTemplate = (layoutId: string) => {
    handleCreateFromLayout(layoutId);
  };

  const handleWorkspaceSelect = (id: string) => {
    // Check for unsaved changes
    if (activeWorkspace?.hasUnsavedChanges) {
      setPendingWorkspaceSwitch(id);
      setConfirmDialog({
        open: true,
        title: 'Unsaved Changes',
        description: 'You have unsaved changes in the current workspace. Do you want to continue without saving?',
        onConfirm: () => {
          performWorkspaceSwitch(id);
          setConfirmDialog({ ...confirmDialog, open: false });
          setPendingWorkspaceSwitch(null);
        },
      });
      return;
    }
    
    performWorkspaceSwitch(id);
  };
  
  const performWorkspaceSwitch = (id: string) => {
    setWorkspaces((prev) =>
      prev.map((w) => ({ ...w, isActive: w.id === id }))
    );
    setActiveWorkspaceId(id);
    const workspace = workspaces.find((w) => w.id === id);
    if (workspace && workspace.pages.length > 0) {
      setActivePageId(workspace.pages[0].id);
    }
    setIsEditMode(false);
  };

  const handleWorkspaceDelete = (workspaceId: string) => {
    const workspaceToDelete = workspaces.find((w) => w.id === workspaceId);
    if (!workspaceToDelete) return;
    
    setConfirmDialog({
      open: true,
      title: 'Delete Workspace',
      description: `Are you sure you want to delete "${workspaceToDelete.name}"? This action cannot be undone.`,
      variant: 'destructive',
      onConfirm: () => {
        const updatedWorkspaces = workspaces.filter((w) => w.id !== workspaceId);
        
        // If deleting active workspace, switch to another one
        if (workspaceId === activeWorkspaceId) {
          if (updatedWorkspaces.length > 0) {
            const nextWorkspace = updatedWorkspaces[0];
            setActiveWorkspaceId(nextWorkspace.id);
            setActivePageId(nextWorkspace.pages[0]?.id || null);
            updatedWorkspaces[0] = { ...nextWorkspace, isActive: true };
          } else {
            setActiveWorkspaceId(null);
            setActivePageId(null);
          }
        }
        
        setWorkspaces(updatedWorkspaces);
        setConfirmDialog({ ...confirmDialog, open: false });
        toast.success('Workspace deleted');
      },
    });
  };

  const handleWorkspaceRename = (newName: string) => {
    setWorkspaces((prev) =>
      prev.map((w) =>
        w.id === activeWorkspaceId
          ? { ...w, name: newName, hasUnsavedChanges: true }
          : w
      )
    );
    toast.success('Workspace renamed');
  };

  const handleUpdateGlobalSettings = (settings: Record<string, any>) => {
    setWorkspaces((prev) =>
      prev.map((w) =>
        w.id === activeWorkspaceId
          ? { ...w, globalSettings: settings, hasUnsavedChanges: true }
          : w
      )
    );
    
    // Create a more descriptive toast message
    const settingType = settings.security ? 'Security' : settings.benchmark ? 'Benchmark' : settings.index ? 'Index' : 'Setting';
    const settingValue = settings.security || settings.benchmark || settings.index || settings.filterValue;
    toast.success(`${settingType} updated to ${settingValue}`);
  };

  const handleReorderWorkspaces = (reorderedWorkspaces: Workspace[]) => {
    setWorkspaces(reorderedWorkspaces);
  };

  const handlePageCreate = () => {
    if (!activeWorkspace || !isEditMode) return;

    const newPage: Page = {
      id: `page-${Date.now()}`,
      name: `Page ${activeWorkspace.pages.length + 1}`,
      widgets: [],
      state: 'draft',
    };

    setWorkspaces((prev) =>
      prev.map((w) =>
        w.id === activeWorkspaceId
          ? { ...w, pages: [...w.pages, newPage], hasUnsavedChanges: true }
          : w
      )
    );
    setActivePageId(newPage.id);
    toast.success('New page created');
  };

  const handlePageDelete = (pageId: string) => {
    if (!activeWorkspace || !isEditMode) return;
    if (activeWorkspace.pages.length === 1) {
      toast.error('Cannot delete the last page');
      return;
    }

    const pageToDelete = activeWorkspace.pages.find((p) => p.id === pageId);
    if (!pageToDelete) return;

    setConfirmDialog({
      open: true,
      title: 'Delete Page',
      description: `Are you sure you want to delete "${pageToDelete.name}"?`,
      variant: 'destructive',
      onConfirm: () => {
        const updatedPages = activeWorkspace.pages.filter((p) => p.id !== pageId);
        setWorkspaces((prev) =>
          prev.map((w) =>
            w.id === activeWorkspaceId
              ? { ...w, pages: updatedPages, hasUnsavedChanges: true }
              : w
          )
        );

        // If deleting active page, switch to first page
        if (pageId === activePageId) {
          setActivePageId(updatedPages[0].id);
        }
        setConfirmDialog({ ...confirmDialog, open: false });
        toast.success('Page deleted');
      },
    });
  };

  const handlePageRename = (pageId: string) => {
    setRenamePageId(pageId);
    setShowRenameDialog(true);
  };
  
  const handleConfirmPageRename = (newName: string) => {
    if (!renamePageId) return;
    
    setWorkspaces((prev) =>
      prev.map((w) =>
        w.id === activeWorkspaceId
          ? {
              ...w,
              pages: w.pages.map((p) =>
                p.id === renamePageId ? { ...p, name: newName } : p
              ),
              hasUnsavedChanges: true,
            }
          : w
      )
    );
    toast.success('Page renamed');
    setShowRenameDialog(false);
    setRenamePageId(null);
  };

  const handlePageCopy = (pageId: string) => {
    if (!activeWorkspace || !isEditMode) return;

    const pageToCopy = activeWorkspace.pages.find((p) => p.id === pageId);
    if (!pageToCopy) return;

    const newPage: Page = {
      id: `page-${Date.now()}`,
      name: `${pageToCopy.name} (Copy)`,
      widgets: pageToCopy.widgets.map((w) => ({
        ...w,
        id: `widget-${Date.now()}-${Math.random()}`,
      })),
      state: 'draft',
    };

    setWorkspaces((prev) =>
      prev.map((w) =>
        w.id === activeWorkspaceId
          ? { ...w, pages: [...w.pages, newPage], hasUnsavedChanges: true }
          : w
      )
    );
    toast.success('Page duplicated');
  };

  const handleReorderPages = (reorderedPages: Page[]) => {
    setWorkspaces((prev) =>
      prev.map((w) =>
        w.id === activeWorkspaceId
          ? { ...w, pages: reorderedPages, hasUnsavedChanges: true }
          : w
      )
    );
  };

  const handleAddWidget = (type: WidgetType) => {
    if (!activePage || !isEditMode) {
      toast.error('Enable edit mode to add widgets');
      return;
    }

    const widgetDef = widgetDefinitions.find((w) => w.type === type);
    if (!widgetDef) return;

    // Find the next available position in the grid
    const existingWidgets = activePage.widgets;
    const gridColumns = activePage.canvasDimensions?.cols || 12;
    const gridRows = activePage.canvasDimensions?.rows || 20;
    
    // Try to find an empty spot in the grid
    let foundPosition = false;
    let targetX = 0;
    let targetY = 0;
    
    // Check if position is occupied
    const isOccupied = (x: number, y: number, w: number, h: number) => {
      return existingWidgets.some(widget => {
        const wx1 = widget.layout.x;
        const wy1 = widget.layout.y;
        const wx2 = wx1 + widget.layout.w;
        const wy2 = wy1 + widget.layout.h;
        
        const x1 = x;
        const y1 = y;
        const x2 = x + w;
        const y2 = y + h;
        
        return !(x2 <= wx1 || x1 >= wx2 || y2 <= wy1 || y1 >= wy2);
      });
    };
    
    // Scan the grid for the first available position
    outerLoop: for (let y = 0; y < gridRows; y++) {
      for (let x = 0; x < gridColumns; x++) {
        if (x + widgetDef.defaultSize.w <= gridColumns) {
          if (!isOccupied(x, y, widgetDef.defaultSize.w, widgetDef.defaultSize.h)) {
            targetX = x;
            targetY = y;
            foundPosition = true;
            break outerLoop;
          }
        }
      }
    }
    
    // If no position found, place at the bottom
    if (!foundPosition) {
      let maxY = 0;
      existingWidgets.forEach((w) => {
        const bottom = w.layout.y + w.layout.h;
        if (bottom > maxY) maxY = bottom;
      });
      targetX = 0;
      targetY = maxY;
    }

    const newWidget: WidgetConfig = {
      id: `widget-${Date.now()}`,
      type,
      title: widgetDef.name,
      layout: {
        x: targetX,
        y: targetY,
        w: widgetDef.defaultSize.w,
        h: widgetDef.defaultSize.h,
      },
      state: 'unconfigured',
    };

    setWorkspaces((prev) =>
      prev.map((w) =>
        w.id === activeWorkspaceId
          ? {
              ...w,
              pages: w.pages.map((p) =>
                p.id === activePageId
                  ? { ...p, widgets: [...p.widgets, newWidget] }
                  : p
              ),
              hasUnsavedChanges: true,
            }
          : w
      )
    );
    toast.success(`${widgetDef.name} added`);
  };

  const handleWidgetRemove = (widgetId: string) => {
    if (!isEditMode) return;
    
    setWorkspaces((prev) =>
      prev.map((w) =>
        w.id === activeWorkspaceId
          ? {
              ...w,
              pages: w.pages.map((p) =>
                p.id === activePageId
                  ? { ...p, widgets: p.widgets.filter((wid) => wid.id !== widgetId) }
                  : p
              ),
              hasUnsavedChanges: true,
            }
          : w
      )
    );
    toast.success('Widget removed');
  };

  const handleLayoutChange = (updatedWidgets: WidgetConfig[]) => {
    if (!isEditMode) return;
    
    console.log('Layout change:', updatedWidgets.map(w => ({ 
      id: w.id, 
      title: w.title,
      layout: w.layout 
    })));
    
    setWorkspaces((prev) =>
      prev.map((w) =>
        w.id === activeWorkspaceId
          ? {
              ...w,
              pages: w.pages.map((p) =>
                p.id === activePageId ? { ...p, widgets: updatedWidgets } : p
              ),
              hasUnsavedChanges: true,
            }
          : w
      )
    );
  };

  const handleSave = () => {
    console.log('Saving workspace:', activeWorkspace);
    
    setWorkspaces((prev) =>
      prev.map((w) =>
        w.id === activeWorkspaceId 
          ? { 
              ...w, 
              isDraft: false, 
              hasUnsavedChanges: false,
              state: 'saved',
              version: (w.version || 0) + 1,
              pages: w.pages.map(p => ({ ...p, state: 'saved' })),
            } 
          : w
      )
    );
    setIsEditMode(false);
    toast.success('Workspace saved');
  };

  const handleSaveCopy = () => {
    if (!activeWorkspace) return;

    const copiedWorkspace: Workspace = {
      ...activeWorkspace,
      id: `ws-${Date.now()}`,
      name: `${activeWorkspace.name} (Copy)`,
      isDraft: true,
      isActive: false,
      hasUnsavedChanges: true,
      state: 'draft',
      version: 1,
    };

    setWorkspaces([...workspaces, copiedWorkspace]);
    toast.success('Workspace copied');
  };

  const handleShare = () => {
    setShowShareDialog(true);
  };

  const handleAddUser = (email: string, accessType: AccessType) => {
    if (!activeWorkspace) return;
    
    const newUser: SharedUser = {
      email,
      accessType,
      addedAt: new Date().toISOString(),
    };
    
    setWorkspaces((prev) =>
      prev.map((w) =>
        w.id === activeWorkspaceId
          ? { 
              ...w, 
              sharedUsers: [...(w.sharedUsers || []), newUser],
              hasUnsavedChanges: true 
            }
          : w
      )
    );
  };

  const handleUpdateAccess = (email: string, newAccessType: AccessType) => {
    if (!activeWorkspace) return;
    
    setWorkspaces((prev) =>
      prev.map((w) =>
        w.id === activeWorkspaceId
          ? {
              ...w,
              sharedUsers: (w.sharedUsers || []).map((user) =>
                user.email === email ? { ...user, accessType: newAccessType } : user
              ),
              hasUnsavedChanges: true
            }
          : w
      )
    );
    toast.success('Access updated');
  };

  const handleRemoveUser = (email: string) => {
    if (!activeWorkspace) return;
    
    setWorkspaces((prev) =>
      prev.map((w) =>
        w.id === activeWorkspaceId
          ? {
              ...w,
              sharedUsers: (w.sharedUsers || []).filter((user) => user.email !== email),
              hasUnsavedChanges: true
            }
          : w
      )
    );
    toast.success('User removed');
  };

  const handleOpenSearch = () => {
    setShowWidgetBrowser(true);
  };

  const handleDiscard = () => {
    setConfirmDialog({
      open: true,
      title: 'Discard Changes',
      description: 'Are you sure you want to discard all changes? This action cannot be undone.',
      variant: 'destructive',
      onConfirm: () => {
        if (savedWorkspaceState) {
          // Restore the saved state
          setWorkspaces((prev) =>
            prev.map((w) =>
              w.id === activeWorkspaceId ? savedWorkspaceState : w
            )
          );
          setSavedWorkspaceState(null);
          setIsEditMode(false);
          toast.success('Changes discarded');
        }
        setConfirmDialog({ ...confirmDialog, open: false });
      },
    });
  };

  const handleToggleEdit = () => {
    if (isEditMode) {
      // Exiting edit mode
      if (activeWorkspace?.hasUnsavedChanges) {
        setConfirmDialog({
          open: true,
          title: 'Exit Edit Mode',
          description: 'You have unsaved changes. Do you want to save before exiting edit mode?',
          onConfirm: () => {
            handleSave();
            setSavedWorkspaceState(null);
            setConfirmDialog({ ...confirmDialog, open: false });
          },
        });
      } else {
        setIsEditMode(false);
        setSavedWorkspaceState(null);
      }
    } else {
      // Entering edit mode - save current state
      if (activeWorkspace) {
        setSavedWorkspaceState(JSON.parse(JSON.stringify(activeWorkspace)));
      }
      setIsEditMode(true);
    }
  };

  // Entry State - No Workspaces
  if (workspaces.length === 0) {
    return (
      <div className="h-screen bg-[#0a0a0a] text-white flex flex-col">
        <Toaster theme="dark" />
        <EmptyToolbar 
          onCreateNew={() => setShowCreationDialog(true)}
          onSettings={() => setShowSettingsDialog(true)}
        />
        <EmptyState
          onCreateBlank={handleCreateBlankWorkspace}
          onOpenTemplates={() => setShowCreationDialog(true)}
        />
        <WorkspaceCreationDialog
          open={showCreationDialog}
          onClose={() => setShowCreationDialog(false)}
          onCreateOptimized={handleCreateOptimizedWorkspace}
          onOpenTemplates={() => {
            setShowCreationDialog(false);
            setShowTemplateDialog(true);
          }}
          onCreateBlank={handleCreateBlankWorkspace}
        />
        
        <ResolutionLayoutDialog
          open={showTemplateDialog}
          onClose={() => setShowTemplateDialog(false)}
          onSelectLayout={handleCreateFromTemplate}
        />
        
        <WidgetBrowser
          open={showWidgetBrowser}
          onClose={() => {
            setShowWidgetBrowser(false);
            setSearchQuery('');
          }}
          onSelectWidget={handleAddWidget}
          onSelectTemplate={handleSelectTemplate}
        />
        <SettingsDialog
          open={showSettingsDialog}
          onClose={() => setShowSettingsDialog(false)}
          workspaces={workspaces}
          onDeleteWorkspace={handleWorkspaceDelete}
        />
        <ShareDialog
          open={showShareDialog}
          onClose={() => setShowShareDialog(false)}
          workspace={activeWorkspace}
          onShare={() => {}}
        />
        
        <GlobalSettingsDialog
          open={showGlobalSettingsDialog}
          onClose={() => {
            setShowGlobalSettingsDialog(false);
            setPendingTemplate(null);
          }}
          requiredSettings={pendingTemplate?.requiredGlobalSettings || []}
          templateName={pendingTemplate?.name || ''}
          onConfirm={(settings) => {
            if (pendingTemplate) {
              createWorkspaceFromTemplate(pendingTemplate, settings);
              setShowGlobalSettingsDialog(false);
              setPendingTemplate(null);
            }
          }}
        />
      </div>
    );
  }

  // Main Application State
  return (
    <div className="h-screen bg-[#0a0a0a] text-white flex flex-col overflow-hidden">
      <Toaster theme="dark" />
      
      {/* Toolbar 1: Workspace Management */}
      {workspaces.length === 0 ? (
        <EmptyToolbar 
          onCreateNew={() => setShowCreationDialog(true)}
          onSettings={() => setShowSettingsDialog(true)}
        />
      ) : (
        <WorkspaceToolbar
          workspaces={workspaces}
          activeWorkspaceId={activeWorkspaceId}
          onWorkspaceSelect={handleWorkspaceSelect}
          onCreateNew={() => setShowCreationDialog(true)}
          onSearch={setSearchQuery}
          searchQuery={searchQuery}
          onReorderWorkspaces={handleReorderWorkspaces}
          onOpenSearch={handleOpenSearch}
          onSettings={() => setShowSettingsDialog(true)}
          marketContext={marketContext}
          onMarketContextChange={handleMarketContextChange}
        />
      )}
      
      {activeWorkspace && (
        <>
          {/* Toolbar 2: Workspace Actions */}
          <WorkspaceActions
            workspace={activeWorkspace}
            isEditMode={isEditMode}
            onToggleEdit={handleToggleEdit}
            onSaveCopy={handleSaveCopy}
            onShare={handleShare}
            onSave={handleSave}
            onRename={handleWorkspaceRename}
            onUpdateGlobalSettings={handleUpdateGlobalSettings}
            onDeleteWorkspace={handleWorkspaceDelete}
            onDiscard={handleDiscard}
          />
          
          {/* Toolbar 3: Page Tabs */}
          <PageTabs
            pages={activeWorkspace.pages}
            activePageId={activePageId}
            onPageSelect={setActivePageId}
            onPageCreate={handlePageCreate}
            onPageRename={handlePageRename}
            onPageDelete={handlePageDelete}
            onPageCopy={handlePageCopy}
            onReorderPages={handleReorderPages}
            isEditMode={isEditMode}
          />
        </>
      )}
      
      {/* Canvas */}
      {activePage ? (
        <GridCanvas
          widgets={activePage.widgets}
          isEditMode={isEditMode}
          onLayoutChange={handleLayoutChange}
          onWidgetRemove={handleWidgetRemove}
          canvasDimensions={activePage.canvasDimensions}
        />
      ) : (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-gray-500">No page selected</p>
        </div>
      )}
      
      {/* Dialogs */}
      <WorkspaceCreationDialog
        open={showCreationDialog}
        onClose={() => setShowCreationDialog(false)}
        onCreateOptimized={handleCreateOptimizedWorkspace}
        onOpenTemplates={() => {
          setShowCreationDialog(false);
          setShowTemplateDialog(true);
        }}
        onCreateBlank={handleCreateBlankWorkspace}
      />
      
      <ResolutionLayoutDialog
        open={showTemplateDialog}
        onClose={() => setShowTemplateDialog(false)}
        onSelectLayout={handleCreateFromTemplate}
      />
      
      <WidgetBrowser
        open={showWidgetBrowser}
        onClose={() => {
          setShowWidgetBrowser(false);
          setSearchQuery('');
        }}
        onSelectWidget={handleAddWidget}
        onSelectTemplate={handleSelectTemplate}
      />
      
      <SettingsDialog
        open={showSettingsDialog}
        onClose={() => setShowSettingsDialog(false)}
        workspaces={workspaces}
        onDeleteWorkspace={handleWorkspaceDelete}
      />
      
      <ConfirmDialog
        open={confirmDialog.open}
        onOpenChange={(open) => setConfirmDialog({ ...confirmDialog, open })}
        title={confirmDialog.title}
        description={confirmDialog.description}
        onConfirm={confirmDialog.onConfirm}
        variant={confirmDialog.variant}
      />
      
      <ShareDialog
        open={showShareDialog}
        onClose={() => setShowShareDialog(false)}
        workspaceName={activeWorkspace?.name || 'Workspace'}
        sharedUsers={activeWorkspace?.sharedUsers || []}
        onAddUser={handleAddUser}
        onUpdateAccess={handleUpdateAccess}
        onRemoveUser={handleRemoveUser}
      />
      
      <GlobalSettingsDialog
        open={showGlobalSettingsDialog}
        onClose={() => {
          setShowGlobalSettingsDialog(false);
          setPendingTemplate(null);
        }}
        requiredSettings={pendingTemplate?.requiredGlobalSettings || []}
        templateName={pendingTemplate?.name || ''}
        onConfirm={(settings) => {
          if (pendingTemplate) {
            createWorkspaceFromTemplate(pendingTemplate, settings);
            setShowGlobalSettingsDialog(false);
            setPendingTemplate(null);
          }
        }}
      />
      
      <RenameDialog
        open={showRenameDialog}
        onClose={() => {
          setShowRenameDialog(false);
          setRenamePageId(null);
        }}
        onRename={handleConfirmPageRename}
        currentName={
          renamePageId 
            ? activeWorkspace?.pages.find(p => p.id === renamePageId)?.name || ''
            : ''
        }
        title="Rename Page"
      />
    </div>
  );
}

export default App;