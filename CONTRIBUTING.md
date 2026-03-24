# Contributing to Arcana Workspace

Thank you for your interest in contributing to Arcana Workspace! This document provides guidelines and instructions for contributing.

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on what is best for the community
- Show empathy towards other community members

## Getting Started

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/your-username/arcana-workspace.git
   cd arcana-workspace
   ```
3. **Install dependencies**:
   ```bash
   npm install
   # or
   pnpm install
   ```
4. **Create a branch** for your changes:
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development Workflow

### Running the Development Server

```bash
npm run dev
```

This starts the Vite development server at `http://localhost:5173`

### Code Style

- **TypeScript**: All new code should be written in TypeScript
- **Formatting**: Use Prettier for consistent formatting
- **Linting**: Follow ESLint rules
- **Components**: Use functional components with hooks
- **Naming**: 
  - Components: PascalCase (e.g., `GridCanvas.tsx`)
  - Utilities: camelCase (e.g., `workspace-generator.ts`)
  - Types: PascalCase interfaces (e.g., `WidgetConfig`)

### Component Structure

```tsx
import { useState } from 'react';
import { SomeType } from '../types';

interface ComponentProps {
  prop1: string;
  prop2?: number;
}

export function ComponentName({ prop1, prop2 }: ComponentProps) {
  const [state, setState] = useState<string>('');
  
  // Component logic
  
  return (
    <div className="...">
      {/* JSX */}
    </div>
  );
}
```

## Making Changes

### Adding a New Widget

1. Create widget component in `/src/app/components/widgets/`:
   ```tsx
   // NewWidget.tsx
   interface NewWidgetProps {
     title: string;
   }
   
   export function NewWidget({ title }: NewWidgetProps) {
     return (
       <div className="h-full bg-[#0f0f0f] border border-gray-800 rounded">
         {/* Widget content */}
       </div>
     );
   }
   ```

2. Add to `WidgetRenderer.tsx`:
   ```tsx
   import { NewWidget } from './NewWidget';
   
   // In switch statement:
   case 'new-widget':
     return <NewWidget title={widget.title} />;
   ```

3. Define in `/src/app/data/widget-definitions.ts`:
   ```tsx
   {
     type: 'new-widget',
     name: 'New Widget',
     category: 'Market Data',
     description: 'Description of your widget',
     defaultSize: { w: 4, h: 3 },
     minSize: { w: 2, h: 2 },
   }
   ```

4. Add type to `/src/app/types.ts`:
   ```tsx
   export type WidgetType = 
     | 'equity-monitor'
     | 'new-widget' // Add your type
     // ... other types
   ```

### Adding a New Feature

1. **Plan**: Open an issue to discuss the feature
2. **Implement**: Write clean, documented code
3. **Test**: Ensure your feature works in all scenarios
4. **Document**: Update README if needed

### Bug Fixes

1. **Reproduce**: Ensure you can reproduce the bug
2. **Fix**: Make minimal changes to fix the issue
3. **Test**: Verify the fix doesn't break other features
4. **Document**: Add comments explaining the fix if necessary

## Testing

Currently, the project doesn't have automated tests. Manual testing checklist:

- [ ] Test in Chrome, Firefox, and Safari
- [ ] Test different screen resolutions
- [ ] Test with multiple workspaces
- [ ] Test drag-and-drop functionality
- [ ] Test edit/view mode switching
- [ ] Test localStorage persistence
- [ ] Check console for errors

## Commit Guidelines

Use clear, descriptive commit messages:

```bash
# Good commits
git commit -m "Add equity monitor widget with real-time updates"
git commit -m "Fix drag-and-drop positioning on Safari"
git commit -m "Update README with installation instructions"

# Avoid
git commit -m "fix bug"
git commit -m "changes"
git commit -m "wip"
```

### Commit Message Format

```
<type>: <subject>

<body (optional)>

<footer (optional)>
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `perf`: Performance improvements
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

Example:
```
feat: Add keyboard shortcuts for workspace navigation

- Add Cmd/Ctrl+K for widget search
- Add Cmd/Ctrl+S for save
- Add Cmd/Ctrl+E for edit mode toggle

Closes #123
```

## Pull Request Process

1. **Update your branch** with the latest main:
   ```bash
   git fetch origin
   git rebase origin/main
   ```

2. **Push your changes**:
   ```bash
   git push origin feature/your-feature-name
   ```

3. **Create a Pull Request** on GitHub with:
   - Clear title describing the change
   - Detailed description of what changed and why
   - Screenshots for UI changes
   - Reference to related issues

4. **Address review feedback**:
   - Make requested changes
   - Push updates to the same branch
   - Respond to comments

5. **Merge**: Once approved, a maintainer will merge your PR

## Project-Specific Guidelines

### Styling

- Use **Tailwind CSS v4** utility classes
- Follow the dark terminal theme (bg-[#0a0a0a], bg-[#0f0f0f], etc.)
- Use blue accent color (#3b82f6) for interactive elements
- Maintain consistent spacing and sizing

### State Management

- Use React hooks (useState, useEffect, etc.)
- Store workspace data in localStorage
- Use proper TypeScript types for all state

### Performance

- Lazy load heavy components (charts)
- Debounce expensive operations (resize, drag)
- Minimize re-renders with React.memo when appropriate
- Use proper dependencies in useEffect

### Accessibility

- Use semantic HTML
- Provide proper ARIA labels
- Ensure keyboard navigation works
- Maintain color contrast ratios

## Questions?

- Open an issue for discussion
- Check existing issues and PRs
- Review the codebase for examples

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to Arcana Workspace! 🚀
