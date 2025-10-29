# Design Guidelines: Battery Expert Messenger Workflow Webapp

## Design Approach

**Selected Approach:** Design System-Based (Apple HIG + Notion Principles)

**Justification:** This is a utility-focused documentation and workflow visualization tool requiring clarity, efficiency, and information density. Drawing from Apple's minimalist content-first philosophy and Notion's hierarchical organization patterns.

**Core Principles:**
- Content primacy: Information takes center stage
- Functional elegance: Beautiful through purposeful restraint
- Scannable hierarchy: Clear visual levels for rapid comprehension
- Calm interaction: Subtle, purposeful feedback

---

## Typography System

### Font Stack
- **Primary:** 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif
- **Monospace (for code/SKUs):** 'SF Mono', 'Monaco', 'Consolas', monospace

### Type Scale

**Headlines:**
- H1 (Page Title): text-3xl (30px), font-semibold, tracking-tight
- H2 (Section Headers): text-2xl (24px), font-semibold, tracking-tight
- H3 (Subsection): text-xl (20px), font-medium
- H4 (Node Names): text-lg (18px), font-medium

**Body Text:**
- Primary: text-base (16px), font-normal, leading-relaxed (1.625)
- Secondary: text-sm (14px), font-normal, leading-relaxed
- Caption/Meta: text-xs (12px), font-medium, uppercase tracking-wide

**Interactive Elements:**
- Checklist Items: text-base (16px), font-medium
- Links: text-sm (14px), font-medium, underline-offset-2
- Buttons: text-sm (14px), font-semibold

---

## Layout System

### Spacing Primitives
**Primary Units:** 2, 4, 6, 8, 12, 16 (Tailwind scale)

**Common Patterns:**
- Micro spacing (between related items): space-y-2 or gap-2
- Component internal padding: p-4 or p-6
- Section padding: p-8 or py-12
- Major section separation: space-y-16

### Grid Structure

**Desktop Layout (≥1024px):**
```
[Sidebar: 320px fixed] | [Main Content: flex-1 max-w-4xl]
```

**Sidebar:**
- Width: w-80 (320px)
- Position: fixed left
- Padding: p-6
- Internal spacing: space-y-6

**Main Content:**
- Max width: max-w-4xl
- Padding: px-8 py-12
- Margin left: ml-80 (to account for fixed sidebar)

**Tablet (768px - 1023px):**
- Sidebar collapses to drawer (toggle button)
- Main content: full width with px-6

**Mobile (<768px):**
- Single column stack
- Sidebar as bottom sheet or full-screen overlay
- Main content: px-4 py-8

---

## Component Library

### 1. Sidebar Navigation

**Container:**
- Fixed positioning, full height
- Subtle border-right separator
- Internal sections with space-y-6

**Section Groups:**
- Header: text-xs uppercase tracking-wide (section title)
- Margin bottom: mb-3
- Item spacing: space-y-1

**Checklist Items:**
- Padding: py-2 px-3
- Border radius: rounded-lg
- Clickable area: full width
- Checkbox: w-5 h-5 rounded-md, align left
- Text alignment: left with pl-3 (after checkbox)
- Hover state: subtle background change
- Active/selected: distinct background treatment

**Completion Indicator:**
- Progress bar at top of sidebar
- Height: h-1
- Width: percentage-based on completed items

### 2. Main Content Area

**Explanation Cards:**
- Border radius: rounded-xl
- Padding: p-6 or p-8
- Subtle border: border
- Spacing between cards: space-y-8

**Card Structure:**
```
[Node Badge] - inline-flex items-center gap-2, px-3 py-1, rounded-full
[Node Title] - text-2xl font-semibold, mb-4
[Description] - text-base leading-relaxed, mb-6
[Parameters Section] - border-t, pt-6
  - Label/value pairs in grid: grid grid-cols-3 gap-4
  - Labels: text-sm font-medium
  - Values: text-sm font-mono
[Logic Explanation] - prose formatting
```

**Flow Visualization:**
- Visual connectors between nodes: border-l-2 with pl-6 for nested hierarchy
- Node relationship indicators: inline-flex with arrow icons
- Data flow annotations: text-xs in monospace font

### 3. Interactive Elements

**Primary Buttons:**
- Padding: px-4 py-2
- Border radius: rounded-lg
- Font: text-sm font-semibold
- Height: h-10

**Secondary Buttons:**
- Similar sizing, subtle border treatment

**Text Links:**
- Underline on hover
- Subtle chevron/arrow icon (→) for navigation links

**Checkboxes:**
- Size: w-5 h-5
- Border radius: rounded-md
- Border width: border-2
- Checkmark: smooth transition

**Search/Filter Input:**
- Height: h-10
- Padding: px-4
- Border radius: rounded-lg
- Icon: left-aligned, w-5 h-5

### 4. Status Indicators

**Node Type Badges:**
- Padding: px-2 py-1
- Font: text-xs font-medium uppercase tracking-wide
- Border radius: rounded-md

**Connection Lines:**
- Between workflow nodes in explanation view
- Thickness: border-2
- Dashed for optional paths: border-dashed

**Phase Separators:**
- Horizontal dividers: border-t
- With centered label: inline text on border

### 5. Content Blocks

**Code Blocks:**
- Font: font-mono text-sm
- Padding: p-4
- Border radius: rounded-lg
- Background: subtle contrast

**Parameter Tables:**
- Grid layout: grid grid-cols-[auto_1fr] gap-x-8 gap-y-3
- Labels: text-sm font-medium
- Values: text-sm
- Divider rows: border-b

**Collapsible Sections:**
- Header: flex items-center justify-between, cursor-pointer
- Chevron icon: w-4 h-4, rotates 90° when expanded
- Content: padding py-4, smooth height transition

---

## Interaction Patterns

### Hover States
- Checklist items: subtle background shift
- Explanation cards: no hover effect (static)
- Links: underline appears
- Buttons: slight background intensity change

### Active/Selected States
- Checked items: checkmark with background fill
- Active checklist item: distinct border or background
- Selected explanation section: subtle highlight/glow

### Click Actions
- Checklist item click: toggles checkbox + scrolls to explanation
- Explanation section header click: scrolls to checklist item
- Collapsible sections: smooth expand/collapse

### Scroll Behavior
- Smooth scroll: scroll-smooth on html element
- Scroll offset: account for any sticky headers
- Active item tracking: update checklist selection based on scroll position

---

## Responsive Behavior

**Breakpoints:**
- Mobile: < 768px
- Tablet: 768px - 1023px  
- Desktop: ≥ 1024px

**Mobile Adaptations:**
- Sidebar becomes bottom sheet or full overlay
- Toggle button: fixed bottom-right, rounded-full
- Main content: full width
- Reduce padding: p-4 instead of p-8
- Stack grid layouts to single column

**Tablet Adaptations:**
- Sidebar as slide-over drawer
- Slightly reduced sidebar width: w-72
- Main content: moderate padding

---

## Accessibility

- All interactive elements: min-height h-10 (40px touch target)
- Checkbox labels: associated with inputs via htmlFor
- Skip to content link: for keyboard navigation
- ARIA labels on icon-only buttons
- Focus indicators: visible ring with offset
- Keyboard navigation: tab order follows logical flow
- Screen reader announcements for checkbox state changes

---

## Special Features

### Smart Linking System
- Bidirectional links: checklist ↔ explanation
- URL hash updates on scroll/click: #node-webhook-entry
- Back-to-checklist link at bottom of each explanation section

### Visual Flow Indicators
- Vertical timeline on left of explanation cards
- Node sequence numbers: inline badges
- Conditional paths: branching visual connectors with labels

### Search/Filter
- Real-time filter of checklist items
- Highlight matching text in explanations
- Clear filter button when active

---

## Content Organization

### Sidebar Sections
1. **Progress Overview** - completion percentage
2. **Workflow Phases** (collapsible groups):
   - Webhook Setup (3 nodes)
   - Language & Intent Detection (6 nodes)
   - Data Processing (8 nodes)
   - Response Generation (4 nodes)
   - Error Handling (2 nodes)

### Main Content Structure
- Introduction: Overview of the workflow
- Node explanations in logical flow order
- Each node card includes:
  - Node type and position
  - Purpose statement
  - Parameters with descriptions
  - Logic explanation
  - Connected nodes (previous/next)

---

## Images
No hero images or decorative imagery needed. This is a functional documentation interface where visual flow diagrams and node connection visualizations serve as the primary graphics. Focus on clean iconography (check marks, chevrons, arrows for flow) and subtle interface elements.