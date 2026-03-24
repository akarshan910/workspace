# Arcana Workspace

A Bloomberg Launchpad-style modular workspace application for institutional investors and analysts. Build customizable dashboards with multiple workspaces, pages, and drag-and-drop widgets for monitoring live prices, charts, news, and market data.

![Arcana Workspace](https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&h=630&fit=crop)

## Features

### 🖥️ Multi-Workspace Management
- **Multiple Workspaces**: Create unlimited workspaces for different trading strategies, portfolios, or market segments
- **Workspace Templates**: Quick-start with optimized layouts for various screen resolutions (1024×768 to 3840×1080)
- **Draft/Saved States**: Auto-save functionality with draft states and confirmation dialogs for unsaved changes
- **Workspace Sharing**: Share workspaces with team members with configurable access levels (view/edit/admin)

### 📄 Multi-Page Layouts
- **Unlimited Pages**: Each workspace supports multiple pages for organizing different views
- **Page Management**: Create, rename, duplicate, and reorder pages with drag-and-drop
- **Page Templates**: Start with pre-configured page layouts or create custom arrangements
- **Canvas Dimensions**: Each page has configurable grid dimensions (cols × rows)

### 🎯 11+ Widget Types
- **Equity Monitor**: Real-time equity price tracking with performance metrics
- **Index Tracker**: Monitor major indices and benchmarks
- **Chart Widget**: Advanced technical charts with multiple timeframes
- **News Feed**: Live market news and updates
- **Alerts**: Price alerts and market notifications
- **Market Hours**: Global market hours and status
- **Portfolio Summary**: Portfolio analytics and risk metrics
- **Commodity Prices**: Track commodity markets
- **Performance Chart**: Historical performance visualization
- **Factor Drill**: Factor exposure analysis
- **Visualize**: Custom data visualization

### 🎨 Professional Terminal UI
- **Bloomberg-Inspired Design**: Dark terminal aesthetic with blue accent colors
- **Three-Level Toolbar System**:
  - **Toolbar 1**: Workspace selector, search, and global settings
  - **Toolbar 2**: Workspace actions (Edit/View mode, Save, Share, Rename, Delete)
  - **Toolbar 3**: Page tabs and page management
- **Responsive Design**: Optimized for various screen resolutions
- **Keyboard Shortcuts**: Quick access to common actions

### 🔧 Advanced Grid System
- **Drag-and-Drop Positioning**: Free-form widget placement on infinite canvas
- **Smart Resizing**: Resize widgets with grid snapping
- **Grid Overlay**: Visual grid guides in edit mode
- **Collision Prevention**: Widgets can overlap for flexible layouts
- **Responsive Grid**: Adapts to container width while maintaining aspect ratios

### 💾 State Management
- **LocalStorage Persistence**: All workspaces and configurations saved locally
- **Version Tracking**: Workspace versioning for change tracking
- **Unsaved Changes Detection**: Warns before discarding changes
- **Auto-Save**: Automatic draft saving while editing
- **Global Market Context**: Set global filters (security, benchmark, index) across widgets

### 🎛️ Edit/View Modes
- **Edit Mode**: Full editing capabilities with drag, resize, and widget management
- **View Mode**: Clean presentation without editing controls
- **Mode Toggle**: Quick switch between modes with visual indicators
- **Protected Actions**: Confirmation dialogs for destructive operations

## Tech Stack

- **React 18**: Modern React with hooks and functional components
- **TypeScript**: Full type safety throughout the application
- **Tailwind CSS v4**: Utility-first styling with custom theme
- **React Router**: Client-side routing with data mode patterns
- **Recharts**: Advanced charting library for data visualization
- **Radix UI**: Accessible component primitives for dialogs, dropdowns, etc.
- **Lucide Icons**: Clean, consistent icon system
- **Sonner**: Toast notifications
- **re-resizable**: Flexible widget resizing
- **react-dnd**: Drag-and-drop interactions (optional enhancement)

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- npm, pnpm, or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/arcana-workspace.git

# Navigate to project directory
cd arcana-workspace

# Install dependencies
npm install
# or
pnpm install
# or
bun install

# Start development server
npm run dev
# or
pnpm dev
# or
bun dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
# or
pnpm build
# or
bun run build
```

## Usage Guide

### Creating Your First Workspace

1. Click **"Create New Workspace"** on the empty state
2. Choose from three options:
   - **Optimized for Screen**: Select a resolution-based layout template
   - **Start from Template**: Use pre-configured workspace templates (coming soon)
   - **Start with Empty Workspace**: Build from scratch

### Adding Widgets

1. Enable **Edit Mode** using the toggle in Toolbar 2
2. Click the **Search** icon or press `Cmd/Ctrl + K`
3. Browse widgets by category or search by name
4. Click on a widget to add it to the canvas
5. Drag to position and resize as needed

### Managing Pages

1. Use the **Page Tabs** in Toolbar 3 to switch between pages
2. Click **+ Add Page** to create new pages
3. Right-click on tabs for options:
   - Rename Page
   - Duplicate Page
   - Delete Page
   - Reorder Pages (drag-and-drop)

### Workspace Actions

- **Save**: Persist all changes and exit edit mode
- **Save a Copy**: Create a duplicate workspace
- **Share**: Share with team members (email-based access control)
- **Rename**: Change workspace name
- **Delete**: Remove workspace with confirmation
- **Discard**: Abandon unsaved changes

### Global Market Context

Set global filters that apply across all widgets:
- **Security**: Filter by specific security
- **Benchmark**: Compare against a benchmark
- **Index**: Track index performance

Access via the **Settings** icon in Toolbar 1.

## Project Structure

```
arcana-workspace/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── widgets/          # Widget implementations
│   │   │   │   ├── WidgetRenderer.tsx
│   │   │   │   ├── ChartWidget.tsx
│   │   │   │   ├── EquityMonitor.tsx
│   │   │   │   └── ...
│   │   │   ├── ui/               # Reusable UI components
│   │   │   ├── GridCanvas.tsx    # Main grid system
│   │   │   ├── WorkspaceToolbar.tsx
│   │   │   ├── WorkspaceActions.tsx
│   │   │   ├── PageTabs.tsx
│   │   │   └── ...
│   │   ├── data/
│   │   │   ├── widget-definitions.ts
│   │   │   ├── resolution-layouts.ts
│   │   │   └── workspace-templates.ts
│   │   ├── utils/
│   │   │   └── workspace-generator.ts
│   │   ├── types.ts              # TypeScript type definitions
│   │   ├── routes.tsx            # React Router configuration
│   │   └── App.tsx               # Main application component
│   ├── styles/
│   │   ├── theme.css             # Tailwind v4 theme configuration
│   │   └── fonts.css             # Font imports
│   └── main.tsx                  # Application entry point
├── package.json
└── README.md
```

## Key Components

### GridCanvas
The core grid system component that handles:
- Widget positioning and layout
- Drag-and-drop interactions
- Resizing with grid snapping
- Collision detection
- Responsive grid calculations

### Workspace Management
- `WorkspaceToolbar`: Top-level workspace selection and global actions
- `WorkspaceActions`: Edit mode controls and workspace operations
- `PageTabs`: Multi-page navigation and management

### Widget System
- `WidgetRenderer`: Dynamic widget rendering based on type
- Individual widget components in `/widgets` folder
- Widget definitions in `/data/widget-definitions.ts`

## Configuration

### Resolution Layouts
Edit `/src/app/data/resolution-layouts.ts` to customize:
- Grid dimensions (cols × rows)
- Default widget layouts
- Panel configurations

### Widget Definitions
Edit `/src/app/data/widget-definitions.ts` to:
- Add new widget types
- Modify default sizes
- Set minimum dimensions
- Organize categories

### Theme Customization
Edit `/src/styles/theme.css` to modify:
- Color palette
- Typography scale
- Spacing system
- Border styles

## Data Persistence

All data is stored in browser localStorage under these keys:
- `arcana-workspaces`: Main workspace data
- `arcana-active-workspace`: Currently selected workspace ID
- `arcana-active-page`: Currently selected page ID per workspace

### Data Export/Import
(Coming soon) - Export workspaces as JSON for backup or sharing

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

## Performance Optimizations

- **Lazy Widget Rendering**: Charts and heavy components use delayed mounting
- **Smart Container Sizing**: Prevents layout thrashing with initial width estimation
- **Debounced Resize**: Optimized resize handlers
- **LocalStorage Caching**: Efficient state persistence
- **Component Memoization**: React.memo for expensive renders

## Known Limitations

- Maximum recommended widgets per page: 20
- LocalStorage limit: ~5-10MB depending on browser
- No backend persistence (localStorage only)
- No real-time data integration (mock data)

## Roadmap

- [ ] Real-time market data integration
- [ ] Backend persistence with database
- [ ] User authentication and authorization
- [ ] Workspace templates marketplace
- [ ] Advanced charting tools
- [ ] Custom widget builder
- [ ] Export to PDF/Image
- [ ] Keyboard shortcuts customization
- [ ] Dark/Light theme toggle
- [ ] Mobile responsive layouts
- [ ] WebSocket live updates
- [ ] Analytics and usage tracking

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - see LICENSE file for details

## Acknowledgments

- Inspired by Bloomberg Terminal and Launchpad
- Built with modern React best practices
- Uses Radix UI for accessible components
- Icons from Lucide React

## Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Contact: your-email@example.com

---

**Built with ❤️ for institutional investors and market analysts**
