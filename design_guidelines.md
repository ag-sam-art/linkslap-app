# LinkSlap Design Guidelines

## Design Philosophy
**Aesthetic**: World-class black-themed UI with a modern, classy, and minimal approach. The design must feel futuristic yet professional, using exclusively black and white color combinations to create a sophisticated, premium experience.

## Color Palette
- **Background**: Pure black (#000000) - mandatory throughout the application
- **Text**: White (#FFFFFF) for primary content, subtle grays for secondary text
- **Accents**: White with glowing effects for highlights and interactive elements
- **No other colors**: Strictly maintain the black/white duotone for a classy, cohesive aesthetic

## Typography
- **Primary Font**: Modern sans-serif (Inter, Space Grotesk, or similar) for clean, futuristic feel
- **Headings**: Bold weights (700-900) with generous letter-spacing for impact
- **Body Text**: Regular weight (400-500) with excellent readability on dark background
- **Hierarchy**: 
  - H1: 48-64px (landing hero)
  - H2: 36-48px (section headers)
  - H3: 24-32px (subsections)
  - Body: 16-18px
  - Small: 14px

## Layout System
- **Spacing**: Use 4px base unit (4, 8, 16, 24, 32, 48, 64, 96, 128)
- **Max Width**: 1440px for main content containers
- **Grid**: 12-column grid for flexible layouts
- **Responsive Breakpoints**: Mobile (320px+), Tablet (768px+), Desktop (1024px+)

## Core Components

### Landing Page
- **Hero Section**: Full viewport height with centered content, glowing headline text effect, subtle particle/grid background animation
- **Value Proposition**: Clear explanation of AI agent builder capability with 3-column feature grid
- **Pricing Tiers**: Card-based layout showcasing three tiers ($1,197 SLAP code, $1,497 pre-order, $1,997 launch) with glowing borders on hover
- **Scarcity Indicators**: Countdown timers, remaining slots counter with subtle pulsing animations
- **CTA Buttons**: Large, prominent with white background, black text, glow effect on hover

### User Prompt Section
- **Input Field**: Large textarea (min 200px height) with glowing border on focus, placeholder text with examples
- **Character Count**: Live counter in top-right corner
- **Submit Button**: Full-width or centered prominent button with smooth hover transition and glow effect
- **AI Examples**: Small cards showing sample agents (receptionist, lead finder, researcher) as inspiration

### Generated Agent Dashboard
- **Agent Card**: Large central card displaying agent name, type, capabilities with subtle border glow
- **Placeholder Sections**: Mock interaction interface, agent settings panel, performance metrics area
- **Loading States**: Smooth skeleton screens with shimmer effects during generation

### Login/Signup Pages
- **Form Container**: Centered card (max 480px) on black background with subtle border glow
- **Input Fields**: Clean white borders, focus state with glow, inline validation with smooth error animations
- **Social Login**: Optional Google/GitHub buttons with icon + text
- **Toggle**: Smooth transition between login/signup views

### Navigation
- **Position**: Fixed top, transparent background with blur effect on scroll
- **Logo**: Left-aligned "LinkSlap" with subtle glow
- **Menu Items**: Right-aligned with smooth underline animation on hover
- **Mobile**: Hamburger menu with slide-in drawer (black background)

### Footer
- **Layout**: 3-column grid (About, Links, Contact) with centered copyright
- **Typography**: Smaller text (14px) with reduced opacity
- **Links**: Subtle underline on hover

## Visual Effects & Animations

### Glow Effects
- **Buttons**: 0-4px white glow on hover (transition: 0.3s ease)
- **Input Focus**: 0-3px white glow (transition: 0.2s ease)
- **Cards**: Subtle border glow on hover (0-2px, transition: 0.4s ease)
- **Headings**: Soft text glow for hero elements

### Transitions
- **Page Load**: Fade-in + slight upward slide (0.6s ease-out)
- **Button Hover**: Background + glow + slight scale (0.3s ease)
- **Form Input**: Border color + glow (0.2s ease)
- **Cards**: Border glow + subtle lift (0.4s ease)

### Micro-Animations
- **Pricing Cards**: Pulse effect on discount badges
- **Loading**: Smooth spinner or skeleton shimmer
- **Success States**: Checkmark with scale + fade animation

## Responsive Behavior
- **Desktop**: Full multi-column layouts, larger spacing
- **Tablet**: 2-column grids reduce to single column where needed
- **Mobile**: Stack all elements vertically, reduce font sizes by 20%, compress spacing by 30%

## Images
- **Hero Background**: Subtle grid or particle effect overlay (can be CSS-generated)
- **Agent Icons**: Use simple white icon graphics for different agent types
- **No photography**: Keep the aesthetic clean and minimal with graphic elements only

## Technical Requirements
- **Class Naming**: BEM methodology (block__element--modifier) for clarity
- **Data Attributes**: Use data-* attributes for backend integration points
- **Form IDs**: Clear, descriptive IDs (userPromptInput, signupEmail, etc.)
- **API Hooks**: Comment placeholders for API integration points

This design creates a premium, futuristic experience that positions LinkSlap as a cutting-edge AI platform while maintaining professional polish and ease of backend integration.