# Battery Expert Messenger - Workflow Documentation

## Overview

This is an interactive documentation web application for a Facebook Messenger chatbot workflow built with n8n. The application provides a visual, educational interface for understanding a complex automation workflow that helps customers find and order car batteries through multilingual conversation, WooCommerce integration, and AI-powered intent detection.

The app serves as a learning tool and reference guide, breaking down the workflow into phases and nodes with detailed explanations, interactive checklists for tracking progress, and a clean, content-focused design system.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript
- Single-page application using Wouter for client-side routing
- Vite as the build tool and development server
- React Query (@tanstack/react-query) for server state management with infinite stale time (static data)

**UI Component System**: Shadcn/ui (New York variant)
- Radix UI primitives for accessible, unstyled components
- Tailwind CSS for styling with custom design tokens
- Design philosophy: Apple HIG + Notion-inspired minimalism focused on content primacy and functional elegance
- Custom color system using HSL values with CSS variables for theming support
- Typography: Inter font family with carefully defined scale (H1-H4, body text, captions)

**State Management**:
- Local state with React hooks (useState, useEffect)
- LocalStorage for persisting checklist completion state
- No global state management library needed due to simple data flow

**Key UI Patterns**:
- Sidebar navigation with collapsible phases and progress tracking
- Content area displaying detailed node documentation
- Mobile-responsive with sidebar toggle functionality
- Smooth scroll navigation to specific nodes

### Backend Architecture

**Server Framework**: Express.js with TypeScript
- Minimal API surface - single read-only endpoint (`/api/workflow`)
- Static workflow data served from in-memory storage
- No authentication/authorization (documentation app)
- Development mode includes Vite middleware for HMR

**Data Layer**:
- In-memory storage implementation (MemStorage class)
- Workflow data structured as JSON with phases and nodes
- User storage interface exists but currently unused
- Database configuration present (Drizzle ORM with PostgreSQL) but not actively used

**Build Process**:
- Client: Vite bundles React app to `dist/public`
- Server: esbuild bundles Express server to `dist/index.js`
- Production: Static assets served by Express

### Data Schema

**Workflow Structure** (Zod-validated):
```typescript
Workflow {
  name: string
  description: string
  phases: Phase[]
}

Phase {
  id: string
  name: string
  description: string
  order: number
  nodes: Node[]
}

Node {
  id: string
  name: string
  type: string (n8n node type)
  position: [x, y]
  description: string
  purpose: string
  parameters: Record<string, any>
  connections: string[] (node IDs)
}
```

**Rationale**: This schema mirrors n8n's workflow structure while adding educational metadata (purpose, detailed descriptions) for documentation purposes. Type safety through Zod ensures data integrity at runtime and compile time.

### External Dependencies

**UI Component Libraries**:
- @radix-ui/* - Accessible UI primitives (accordions, dialogs, dropdowns, etc.)
- class-variance-authority - Type-safe component variant management
- cmdk - Command palette functionality
- embla-carousel-react - Carousel component
- lucide-react - Icon library
- react-day-picker - Date picker component

**Build & Development Tools**:
- Vite with React plugin - Fast development and optimized builds
- @replit/vite-plugin-runtime-error-modal - Development error overlay
- @replit/vite-plugin-cartographer - Replit integration
- tailwindcss + autoprefixer - CSS processing

**Database (Configured but not actively used)**:
- @neondatabase/serverless - Neon PostgreSQL adapter
- drizzle-orm + drizzle-kit - Type-safe ORM and migrations
- Note: Database infrastructure exists for potential future features but current implementation uses in-memory storage

**Form Handling**:
- react-hook-form - Form state management
- @hookform/resolvers - Validation resolver adapters
- zod - Schema validation

**Utilities**:
- date-fns - Date formatting and manipulation
- clsx + tailwind-merge - Conditional className composition
- nanoid - Unique ID generation

**Server**:
- express - HTTP server
- connect-pg-simple - PostgreSQL session store (not currently used)

### Design System Decisions

**Choice**: Apple HIG + Notion-inspired minimalism
**Rationale**: The application is a utility-focused documentation tool requiring clarity and information density. The design prioritizes content over decoration, using subtle interactions and a calm visual hierarchy.

**Key Design Principles**:
1. Content primacy - Information takes center stage with minimal chrome
2. Scannable hierarchy - Clear visual levels through typography and spacing
3. Functional elegance - Beauty through purposeful restraint
4. Calm interaction - Subtle hover states and feedback

**Typography Scale**: Custom Tailwind configuration with Inter font
- Tight tracking on headlines for density
- Relaxed line-height on body text for readability
- Consistent spacing primitives (2, 4, 6, 8, 12, 16px units)

**Color System**: HSL-based with CSS variables for potential dark mode support
- Semantic color naming (primary, secondary, destructive, muted)
- Border intensities calculated programmatically
- Elevation layers using subtle overlays

### Architectural Trade-offs

**Static Data vs. Database**:
- Current: Workflow data hardcoded in `server/workflow-data.ts`
- Future-ready: Database schema and ORM configured
- Trade-off: Simplicity and deployment ease vs. dynamic content management
- Chosen for: Documentation app with infrequent updates doesn't justify database complexity

**Client-Side Routing**:
- Wouter instead of React Router
- Trade-off: Smaller bundle size and simpler API vs. advanced features
- Chosen for: Single main route makes lightweight router sufficient

**No Server-Side Rendering**:
- Pure SPA architecture
- Trade-off: Initial load performance vs. deployment simplicity
- Chosen for: Internal documentation tool where SEO and initial paint time are not critical

**LocalStorage for Persistence**:
- Checklist state stored client-side
- Trade-off: No sync across devices vs. zero backend complexity
- Chosen for: Personal progress tracking doesn't require cross-device sync