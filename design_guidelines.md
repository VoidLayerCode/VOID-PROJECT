# Void Layer Dashboard Design Guidelines

## Design Approach: Terminal/Hacker Aesthetic
Reference inspiration from terminal UIs, hacker-themed interfaces (like Hollywood "hacking" scenes), and retro computing aesthetics. Think Matrix-style green-on-black terminals, vintage CRT monitors, and cyberpunk data visualization.

## Core Design Elements

### Typography
- **Primary Font**: `'JetBrains Mono'` or `'IBM Plex Mono'` (monospace, programming-focused)
- **Fallback**: `'Courier New', monospace`
- **Sizes**: Base 14px, Headers 24-32px, Small text/metadata 12px
- **Weight**: Regular (400) for body, Medium (500) for emphasis, Bold (700) for headers
- **Letter Spacing**: Slightly increased (0.02em) for that authentic terminal feel

### Color Palette
- **Background**: Pure black `#000000` or near-black `#0a0a0a`
- **Primary Green**: Bright terminal green `#00ff41` (Matrix-style)
- **Secondary Green**: Darker shade `#00cc33` for less emphasis
- **Text**: Light green `#33ff66` for body text, bright green `#00ff41` for highlights
- **Muted**: Dark gray-green `#1a3a1a` for subtle backgrounds/borders
- **Danger/Alert**: Red `#ff3333` for errors
- **Warning**: Amber `#ffaa00` for cautions
- **Success**: Bright green `#00ff41`

### Layout System
- **Spacing Scale**: Tailwind units of 2, 4, 6, 8, 12, 16 (tight, focused spacing)
- **Container**: Full viewport with `px-6` on mobile, `px-8` on desktop
- **Grid**: Primarily single column on mobile, 2-3 columns on desktop for data cards
- **Sidebar**: Fixed left sidebar (260px) with navigation, collapsible on mobile

### Visual Effects
- **Scanline Effect**: Subtle horizontal lines overlay (3-5% opacity) across entire dashboard
- **Glow Effects**: Text-shadow on green text (`0 0 8px rgba(0, 255, 65, 0.5)`)
- **Borders**: 1px solid green with low opacity, glowing on hover
- **Background Noise**: Subtle grain texture (2-3% opacity) for authentic CRT feel
- **Animations**: Typing cursor effect, flickering text on load, minimal fade transitions

## Component Library

### Navigation Sidebar
- Black background with subtle green border-right
- Logo at top with green glow effect
- Menu items: Monospace text with `>` prefix (terminal prompt style)
- Active state: Brighter green with subtle background highlight
- Include: Dashboard, Shadow Transfer, Cross-Chain Routing, AI Assistant, Faucet, Swap Engine, Settings

### Dashboard Header
- Full-width black bar with green bottom border
- Left: Void Layer logo (provided image) with scanline overlay
- Center: Current time/block height in terminal format (`[2024-01-11 14:23:45 UTC]`)
- Right: Connection status indicator (green dot + "CONNECTED"), wallet address truncated

### Data Cards/Panels
- Black background with 1px green border
- Corner brackets decoration (`╔ ╗ ╚ ╝` characters) in green
- Header with green text and subtle glow
- Content area with light green text
- Footer with metadata in muted green
- Hover: Increased glow intensity on border

### Metrics Display
- Large numbers in bright green with glow
- Labels in muted green below
- Prefix with `$` or `#` symbols
- Grid layout: 2x2 on mobile, 4x1 on desktop
- Include: Total Volume, Active Routes, Relay Nodes, Privacy Score

### AI Assistant Interface
- Chat-style interface with terminal aesthetic
- Messages appear with typing animation
- User input: Green text with blinking cursor
- AI responses: Slightly dimmer green
- Command prefix: `void@layer:~$` style prompt
- Suggestion chips with green borders

### Cross-Chain Routing Visualizer
- ASCII-art style network diagram
- Nodes represented with `[●]` symbols in green
- Connection lines using `─ │ ┌ ┐ └ ┘` box-drawing characters
- Animated pulse effect along active routes
- Legend with chain icons and green labels

### Transaction Tables
- Monospace font for all data
- Column headers in bright green with underline (`─` characters)
- Rows alternate with subtle background (`#0a1a0a`)
- Hash values truncated with hover-to-copy
- Status indicators: `[✓]` success, `[◌]` pending, `[✗]` failed in appropriate colors

### Forms & Inputs
- Black background with green border (1px)
- Green placeholder text with reduced opacity
- Blinking cursor on focus
- Labels above inputs in terminal format (`> Enter Amount:`)
- Error states: Red border with glow
- Submit buttons: Green border, no background, hover brightens

### Solana Faucet Interface
- Centered card with terminal-style request form
- Amount selector with `+/-` controls in green
- Wallet address input with validation
- "REQUEST TOKENS" button with ASCII art decoration
- Success message displays as terminal output

### Status Indicators
- Network status: `[ONLINE]`, `[SYNCING]`, `[OFFLINE]` in respective colors
- Loading states: Spinning ASCII spinner (`⠋ ⠙ ⠹ ⠸ ⠼ ⠴ ⠦ ⠧ ⠇ ⠏`)
- Progress bars: Green filled, dark background, percentage displayed

### Modal/Overlays
- Dark overlay (80% black opacity)
- Modal with green border glow
- Close button: `[X]` in corner with hover glow
- Content follows same terminal aesthetic

## Images
**Logo Integration**: Use the provided Void Layer logo in the top-left of sidebar and as favicon. Apply subtle green glow filter (`drop-shadow(0 0 10px rgba(0, 255, 65, 0.3))`).

**No Hero Image**: This is a dashboard application focused on functionality. No hero section needed.

**Icons**: Use Font Awesome (terminal, shield, network icons) in green stroke, or create simple ASCII art representations where appropriate (`[$]`, `[→]`, `[●]`).

## Layout Structure
1. **Fixed Sidebar** (left, 260px): Logo, navigation menu, user profile at bottom
2. **Main Content Area** (right, flex-1): Header bar, scrollable content with dashboard widgets
3. **Mobile**: Hamburger menu, full-width content, bottom navigation for key functions

## Accessibility
- Maintain 4.5:1 contrast ratio (green on black exceeds this)
- Focus states: Brighter green glow on all interactive elements
- Keyboard navigation: Clear focus indicators with glowing border
- Screen reader labels for all ASCII art elements

## Interaction Patterns
- Hover: Increase glow intensity, brighten green
- Click: Brief flash effect, no color change
- Loading: ASCII spinner or "..." animation
- Transitions: 150ms ease for most interactions, 300ms for modals
- Sound effects (opt-in): Terminal beep on actions

This terminal-themed design creates an immersive, cyberpunk privacy infrastructure experience that reinforces Void Layer's focus on shadow operations and untraceable cross-chain transactions.