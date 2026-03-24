import { useState, useRef, useEffect } from 'react';
import { WidgetConfig, Page } from '../types';
import { WidgetRenderer } from './widgets/WidgetRenderer';
import { X, GripVertical, Maximize2 } from 'lucide-react';
import { Button } from './ui/button';
import { Resizable } from 're-resizable';

interface GridCanvasProps {
  widgets: WidgetConfig[];
  isEditMode: boolean;
  onLayoutChange: (widgets: WidgetConfig[]) => void;
  onWidgetRemove: (id: string) => void;
  canvasDimensions?: { cols: number; rows: number }; // Optional canvas dimensions
  onDropWidget?: (x: number, y: number) => void; // For dropping new widgets
}

// Constants for grid system
const GRID_UNIT = 100; // Base unit in pixels
const GAP = 12; // Gap between widgets in pixels
const MIN_WIDGET_SIZE = 1; // Minimum size in grid units

export function GridCanvas({
  widgets,
  isEditMode,
  onLayoutChange,
  onWidgetRemove,
  canvasDimensions,
  onDropWidget,
}: GridCanvasProps) {
  const [draggingWidget, setDraggingWidget] = useState<string | null>(null);
  const [dragPosition, setDragPosition] = useState<{ x: number; y: number } | null>(null);
  const [originalPosition, setOriginalPosition] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const [resizingWidget, setResizingWidget] = useState<string | null>(null);
  const [resizePreview, setResizePreview] = useState<{ width: number; height: number } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Initialize with a smart default based on viewport width
  // This prevents the "0 width" issue and ensures proper initial rendering
  const getInitialWidth = () => {
    // Use actual viewport width minus estimated UI chrome (toolbars, padding, etc.)
    // Typically the canvas takes most of the viewport width minus ~50-100px for scrollbars/margins
    return typeof window !== 'undefined' ? Math.max(1200, window.innerWidth - 80) : 1920;
  };
  
  const [containerWidth, setContainerWidth] = useState(getInitialWidth());
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const dragOffsetRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Calculate responsive grid columns based on container width
  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        const width = containerRef.current.offsetWidth;
        if (width > 0) {
          setContainerWidth(width);
        }
      }
    };
    
    // Initial measurement with multiple attempts
    updateWidth();
    
    // Use ResizeObserver for more reliable updates
    const resizeObserver = new ResizeObserver(() => {
      updateWidth();
    });
    
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }
    
    // Fallback for window resize
    window.addEventListener('resize', updateWidth);
    
    // Multiple delayed attempts to ensure DOM is ready
    const timeoutId1 = setTimeout(updateWidth, 0);
    const timeoutId2 = setTimeout(updateWidth, 50);
    
    return () => {
      window.removeEventListener('resize', updateWidth);
      resizeObserver.disconnect();
      clearTimeout(timeoutId1);
      clearTimeout(timeoutId2);
    };
  }, []);

  // Calculate responsive number of columns (min 1, max 12)
  const getGridColumns = () => {
    if (containerWidth < 640) return 4; // mobile
    if (containerWidth < 1024) return 6; // tablet
    if (containerWidth < 1536) return 8; // laptop
    return 12; // desktop
  };

  const gridColumns = canvasDimensions?.cols || getGridColumns();
  const gridRows = canvasDimensions?.rows || 20; // Default to 20 rows if not specified

  // Convert grid units to pixels
  const gridUnitToPixels = (units: number) => {
    const availableWidth = containerWidth - (GAP * 2);
    const columnWidth = (availableWidth - (GAP * (gridColumns - 1))) / gridColumns;
    return units * columnWidth + (units - 1) * GAP;
  };

  // Convert pixels to grid units (for resizing)
  const pixelsToGridUnits = (pixels: number, isWidth: boolean = true) => {
    if (isWidth) {
      const availableWidth = containerWidth - (GAP * 2);
      const columnWidth = (availableWidth - (GAP * (gridColumns - 1))) / gridColumns;
      return Math.max(MIN_WIDGET_SIZE, Math.round((pixels + GAP) / (columnWidth + GAP)));
    } else {
      return Math.max(1, Math.round((pixels + GAP) / (GRID_UNIT + GAP)));
    }
  };

  // Convert pixel position to grid coordinates (with sub-grid precision)
  const pixelToGridPosition = (pixelX: number, pixelY: number) => {
    const availableWidth = containerWidth - (GAP * 2);
    const columnWidth = (availableWidth - (GAP * (gridColumns - 1))) / gridColumns;
    
    // Allow fractional grid positions for free-form placement
    const gridX = Math.max(0, Math.min(gridColumns - 0.5, (pixelX - GAP) / (columnWidth + GAP)));
    const gridY = Math.max(0, (pixelY - GAP) / (GRID_UNIT + GAP));
    
    return { x: gridX, y: gridY };
  };

  // Check if position is occupied
  const isPositionOccupied = (x: number, y: number, w: number, h: number, excludeId?: string) => {
    return widgets.some(widget => {
      if (excludeId && widget.id === excludeId) return false;
      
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

  // Handle widget resize
  const handleResizeStop = (widgetId: string, newWidth: number, newHeight: number) => {
    const widget = widgets.find(w => w.id === widgetId);
    if (!widget) return;

    const newWidthUnits = pixelsToGridUnits(newWidth, true);
    const newHeightUnits = pixelsToGridUnits(newHeight, false);

    // Check if new size would cause collision
    if (isPositionOccupied(widget.layout.x, widget.layout.y, newWidthUnits, newHeightUnits, widgetId)) {
      setResizingWidget(null);
      return; // Don't allow resize if it would overlap
    }

    const updatedWidgets = widgets.map((w) =>
      w.id === widgetId
        ? {
            ...w,
            layout: {
              ...w.layout,
              w: Math.min(newWidthUnits, gridColumns),
              h: newHeightUnits,
            },
          }
        : w
    );

    console.log('Resize complete:', {
      widgetId,
      oldLayout: widget.layout,
      newLayout: updatedWidgets.find(w => w.id === widgetId)?.layout
    });

    onLayoutChange(updatedWidgets);
    setResizingWidget(null);
  };

  // Handle drag start
  const handleDragStart = (widgetId: string, e: React.DragEvent) => {
    const widget = widgets.find(w => w.id === widgetId);
    if (!widget) return;
    
    setDraggingWidget(widgetId);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', widgetId); // Required for Firefox
    
    // Calculate offset from widget's top-left corner using currentTarget (the draggable div)
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const offsetX = e.clientX - rect.left;
    const offsetY = e.clientY - rect.top;
    
    // Store in ref so it's accessible during dragOver
    dragOffsetRef.current = { x: offsetX, y: offsetY };
    
    // Store original position
    setOriginalPosition({ 
      x: widget.layout.x, 
      y: widget.layout.y, 
      w: widget.layout.w, 
      h: widget.layout.h 
    });
    
    // Hide the default drag ghost image
    const dragImage = document.createElement('div');
    dragImage.style.position = 'absolute';
    dragImage.style.top = '-9999px';
    document.body.appendChild(dragImage);
    e.dataTransfer.setDragImage(dragImage, 0, 0);
    setTimeout(() => document.body.removeChild(dragImage), 0);
  };

  // Handle drag over canvas
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setIsDraggingOver(true);

    if (draggingWidget && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      
      // Use stored offset from ref
      const targetX = mouseX - dragOffsetRef.current.x;
      const targetY = mouseY - dragOffsetRef.current.y;
      
      const gridPos = pixelToGridPosition(targetX, targetY);
      setDragPosition(gridPos);
    }
  };

  const handleDragLeave = (e: React.DragEvent) => {
    // Only set to false if we're leaving the container itself
    if (e.currentTarget === e.target) {
      setIsDraggingOver(false);
      setDragPosition(null);
    }
  };

  // Handle drop on canvas
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingOver(false);
    setDragPosition(null);
    setOriginalPosition(null);
    
    if (!draggingWidget || !containerRef.current) {
      setDraggingWidget(null);
      return;
    }

    const widget = widgets.find(w => w.id === draggingWidget);
    if (!widget) {
      setDraggingWidget(null);
      return;
    }

    const rect = containerRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    // Use stored offset from ref
    const targetX = mouseX - dragOffsetRef.current.x;
    const targetY = mouseY - dragOffsetRef.current.y;
    
    const newPos = pixelToGridPosition(targetX, targetY);

    // Check if new position would cause collision
    if (isPositionOccupied(newPos.x, newPos.y, widget.layout.w, widget.layout.h, draggingWidget)) {
      setDraggingWidget(null);
      return; // Don't allow drop if it would overlap
    }

    // Update widget position
    const updatedWidgets = widgets.map((w) =>
      w.id === draggingWidget
        ? {
            ...w,
            layout: {
              ...w.layout,
              x: newPos.x,
              y: newPos.y,
            },
          }
        : w
    );

    onLayoutChange(updatedWidgets);
    setDraggingWidget(null);
  };

  // Calculate widget position in pixels
  const getWidgetPixelPosition = (widget: WidgetConfig) => {
    const availableWidth = containerWidth - (GAP * 2);
    const columnWidth = (availableWidth - (GAP * (gridColumns - 1))) / gridColumns;
    
    const left = GAP + widget.layout.x * (columnWidth + GAP);
    const top = GAP + widget.layout.y * (GRID_UNIT + GAP);
    const width = widget.layout.w * columnWidth + (widget.layout.w - 1) * GAP;
    const height = widget.layout.h * GRID_UNIT + (widget.layout.h - 1) * GAP;
    
    return { left, top, width, height };
  };

  if (widgets.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center bg-[#0a0a0a]">
        <div className="text-center">
          <p className="text-gray-500 text-sm mb-2">No widgets added yet</p>
          {isEditMode ? (
            <p className="text-gray-600 text-xs">Use the search bar above to add widgets or templates</p>
          ) : (
            <p className="text-gray-600 text-xs">Enable Edit Mode to add widgets</p>
          )}
        </div>
      </div>
    );
  }

  const canvasHeight = Math.max(
    400, // Minimum height
    gridRows * (GRID_UNIT + GAP) + GAP,
    ...widgets.map(w => (w.layout.y + w.layout.h) * (GRID_UNIT + GAP) + GAP + 200)
  );

  return (
    <div className="flex-1 bg-[#0a0a0a] overflow-auto relative">
      {/* Edit Mode Banner */}
      {isEditMode && (
        <div className="sticky top-0 z-10 bg-blue-600/10 border-b border-blue-500/30 px-4 py-2">
          <p className="text-blue-400 text-xs font-medium">
            Edit Mode: Drag widgets to reposition, resize, or remove them. Widgets can be placed anywhere on the grid.
          </p>
        </div>
      )}
      
      <div 
        ref={containerRef} 
        className="p-4 relative"
        style={{ minHeight: `${canvasHeight}px` }}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {/* Grid overlay - shown in edit mode or when dragging */}
        {isEditMode && isDraggingOver && (
          <div 
            className="absolute inset-0 pointer-events-none z-0"
            style={{
              backgroundImage: `
                linear-gradient(to right, rgba(59, 130, 246, 0.1) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
              `,
              backgroundSize: `${gridUnitToPixels(1) + GAP}px ${GRID_UNIT + GAP}px`,
              backgroundPosition: `${GAP}px ${GAP}px`,
            }}
          />
        )}

        {/* Drop position preview */}
        {isEditMode && isDraggingOver && dragPosition && draggingWidget && (
          (() => {
            const widget = widgets.find(w => w.id === draggingWidget);
            if (!widget) return null;
            
            const previewPos = getWidgetPixelPosition({
              ...widget,
              layout: { ...widget.layout, x: dragPosition.x, y: dragPosition.y }
            });
            
            const wouldCollide = isPositionOccupied(dragPosition.x, dragPosition.y, widget.layout.w, widget.layout.h, draggingWidget);
            
            return (
              <div
                className={`absolute pointer-events-none z-20 border-2 border-dashed rounded ${
                  wouldCollide ? 'border-red-500 bg-red-500/10' : 'border-blue-500 bg-blue-500/10'
                }`}
                style={{
                  left: `${previewPos.left}px`,
                  top: `${previewPos.top}px`,
                  width: `${previewPos.width}px`,
                  height: `${previewPos.height}px`,
                }}
              />
            );
          })()
        )}

        {/* Widgets with absolute positioning */}
        {widgets.map((widget) => {
          const pos = getWidgetPixelPosition(widget);
          const isDragging = draggingWidget === widget.id;
          const isResizing = resizingWidget === widget.id;
          
          return (
            <div
              key={widget.id}
              className={`absolute group transition-all duration-200 ${
                isDragging ? 'opacity-50 scale-95 z-30' : 'z-10'
              } ${isResizing ? 'z-50' : ''}`}
              style={{
                left: `${pos.left}px`,
                top: `${pos.top}px`,
                width: `${pos.width}px`,
                height: `${pos.height}px`,
              }}
              draggable={isEditMode && !isResizing}
              onDragStart={(e) => handleDragStart(widget.id, e)}
            >
              {isEditMode ? (
                <Resizable
                  size={{
                    width: pos.width,
                    height: pos.height,
                  }}
                  minWidth={gridUnitToPixels(MIN_WIDGET_SIZE)}
                  minHeight={GRID_UNIT}
                  maxWidth={gridUnitToPixels(gridColumns)}
                  enable={{
                    top: false,
                    right: true,
                    bottom: true,
                    left: false,
                    topRight: false,
                    bottomRight: true,
                    bottomLeft: false,
                    topLeft: false,
                  }}
                  onResizeStart={() => setResizingWidget(widget.id)}
                  onResizeStop={(e, direction, ref, d) => {
                    const newWidth = ref.offsetWidth;
                    const newHeight = ref.offsetHeight;
                    handleResizeStop(widget.id, newWidth, newHeight);
                  }}
                  handleStyles={{
                    right: {
                      width: '12px',
                      right: '0px',
                      cursor: 'ew-resize',
                      backgroundColor: 'transparent',
                    },
                    bottom: {
                      height: '12px',
                      bottom: '0px',
                      cursor: 'ns-resize',
                      backgroundColor: 'transparent',
                    },
                    bottomRight: {
                      width: '24px',
                      height: '24px',
                      right: '0px',
                      bottom: '0px',
                      cursor: 'nwse-resize',
                      backgroundColor: 'transparent',
                    },
                  }}
                  handleComponent={{
                    right: (
                      <div className="h-full w-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                        <div className="w-1 h-12 bg-blue-500 rounded-full shadow-lg shadow-blue-500/50" />
                      </div>
                    ),
                    bottom: (
                      <div className="h-full w-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                        <div className="h-1 w-12 bg-blue-500 rounded-full shadow-lg shadow-blue-500/50" />
                      </div>
                    ),
                    bottomRight: (
                      <div className="h-full w-full flex items-center justify-end opacity-0 group-hover:opacity-100 transition-all">
                        <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full shadow-lg shadow-blue-500/50 flex items-center justify-center">
                          <Maximize2 className="w-3 h-3 text-white" />
                        </div>
                      </div>
                    ),
                  }}
                  className={`relative ${
                    isEditMode ? 'ring-2 ring-transparent group-hover:ring-blue-500/50 transition-all rounded' : ''
                  } ${isResizing ? 'ring-2 ring-blue-500 shadow-xl shadow-blue-500/20' : ''}`}
                >
                  {/* Drag handle */}
                  <div 
                    className="absolute top-0 left-0 right-0 h-10 bg-gradient-to-b from-black/60 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity rounded-t flex items-center justify-center cursor-move"
                    onMouseDown={(e) => e.stopPropagation()}
                  >
                    <GripVertical className="w-4 h-4 text-white/80" />
                  </div>
                  
                  {/* Remove button */}
                  <Button
                    variant="destructive"
                    size="icon"
                    className="absolute -top-3 -right-3 w-7 h-7 z-20 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                    onClick={() => onWidgetRemove(widget.id)}
                  >
                    <X className="w-4 h-4" />
                  </Button>

                  {/* Widget content */}
                  <div className="h-full w-full">
                    <WidgetRenderer widget={widget} />
                  </div>

                  {/* Resize indicators */}
                  <div className="absolute right-0 bottom-0 w-4 h-4 border-r-2 border-b-2 border-blue-500 rounded-br opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                </Resizable>
              ) : (
                <div className="h-full w-full">
                  <WidgetRenderer widget={widget} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}