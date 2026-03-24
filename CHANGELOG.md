# Changelog

All notable changes to Arcana Workspace will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2024-03-16

### Initial Release

#### Added
- **Multi-workspace management** with draft/saved states
- **Three-level toolbar system** for comprehensive workspace control
- **11+ widget types** for market data, charts, news, and portfolio analytics
- **Drag-and-drop grid system** with free-form widget positioning
- **Smart resizing** with grid snapping and collision handling
- **Multi-page support** within each workspace
- **Resolution-based layout templates** (8 pre-configured layouts)
- **Edit/View mode distinction** with mode-specific UI
- **LocalStorage persistence** for all workspace data
- **Workspace sharing** with email-based access control (view/edit/admin)
- **Global market context** for unified filtering across widgets
- **Confirmation dialogs** for unsaved changes and destructive actions
- **Widget browser** with category filtering and search
- **Page management** with create, rename, duplicate, delete, and reorder
- **Workspace actions**: Save, Save Copy, Share, Rename, Delete, Discard
- **Professional dark terminal UI** with Bloomberg-inspired design
- **Toast notifications** for user feedback
- **Responsive grid calculations** based on container width

#### Widget Types
- Equity Monitor
- Index Tracker
- Commodity Prices
- Chart Widget
- News Feed
- Alerts
- Market Hours
- Portfolio Summary
- Performance Chart
- Factor Drill
- Visualize

#### Technical Features
- React 18 with TypeScript
- Tailwind CSS v4 theming
- React Router for navigation
- Recharts for data visualization
- Radix UI for accessible components
- re-resizable for widget resizing
- Lucide React icons
- Sonner toast notifications

### Fixed
- **Widget positioning bug** on first load from templates
- **Container width initialization** to prevent 0-width calculations
- **Chart rendering errors** with ResponsiveContainer dimensions
- **Drag-and-drop collision** issues with overlapping widgets
- **Grid snapping** accuracy during resize operations

### Performance
- Smart container sizing with viewport-based initial width
- Delayed chart mounting (200ms) for proper dimension calculation
- ResizeObserver for efficient layout updates
- Optimized grid unit calculations

## [Unreleased]

### Planned Features
- Real-time market data integration
- Backend persistence with database
- User authentication and authorization
- Workspace templates marketplace
- Advanced charting tools (drawing tools, indicators)
- Custom widget builder
- Export to PDF/Image
- Keyboard shortcuts customization
- Dark/Light theme toggle
- Mobile responsive layouts
- WebSocket live updates
- Analytics and usage tracking
- Collaborative editing
- Widget linking and grouping
- Advanced filter builder
- Time machine (historical workspace states)
- API integration framework
- Plugin system for custom widgets
- Multi-monitor support enhancements
- Accessibility improvements (WCAG 2.1 AA compliance)

### Known Issues
- Chart widgets show brief "Loading chart..." message on first render
- Maximum recommended widgets per page: 20 (performance considerations)
- LocalStorage has ~5-10MB limit depending on browser
- No backend persistence (localStorage only in v1.0)
- Mock data only (no real market data integration)

---

## Version History

- **v1.0.0** (2024-03-16) - Initial release with core features
