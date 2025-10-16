# Pharma Commercial Orchestration Platform

An enterprise-grade, end-to-end orchestration application designed for pharmaceutical commercial operations. Built with Apple-inspired design aesthetics and powered by AI-driven insights, this platform enables pharma teams to optimize HCP engagement and maximize commercial effectiveness.

## Overview

This platform revolutionizes how pharmaceutical companies orchestrate customer engagement through a streamlined **3-module workflow**: barrier definition, AI-powered barrier inference, and customer journey design.

### Key Features

- **Workshop-Driven Barrier Definition**: Brand-specific barriers and plays defined through cross-functional workshops
- **AI-Powered Barrier Inference**: Automatically identify HCP barriers using IQVIA data and field feedback
- **Visual Journey Designer**: Drag-and-drop interface to build complex, multi-channel engagement journeys with event-based triggers
- **Comprehensive Analytics**: ROI tracking, channel effectiveness, and performance insights
- **Apple-Inspired Design**: Beautiful, functional UI following Apple Human Interface Guidelines

## Technology Stack

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript
- **Styling**: Tailwind CSS v4, Framer Motion for animations
- **Visualizations**: Recharts, React Flow for journey mapping
- **State Management**: Zustand
- **Design System**: Custom component library with Apple design principles

## Core 3-Module Architecture

### Module 1: Brand Barriers & Plays (Workshop Input)
**Purpose**: Foundation layer defining brand-specific barriers and engagement plays

- Read-only display of workshop-defined barriers
- Pre-configured engagement plays with channels and frequency
- Severity classification (Low, Medium, High, Critical)
- Category grouping (Awareness, Knowledge, Attitude, Practice)
- **Design Note**: Greyed/disabled state to indicate input-only module

### Module 2: Customer-Level Barrier Inference (Analytical Engine)
**Purpose**: AI-powered identification of HCP-specific barriers

- ML-based barrier classification using IQVIA data
  - IQVIA OneKey: 10.9M HCP profiles with 1,000+ attributes
  - Prescription data (NSP/NPA)
  - Smart Targeting segmentation
- Real-time field feedback integration
- Confidence scoring and validation workflows
- Multi-barrier assignment per HCP
- Interactive barrier distribution analytics
- HCP-level insights with affinity scoring

### Module 3: Customer Journey Designer (Analytical Engine)
**Purpose**: Design and visualize personalized HCP engagement journeys

- Visual flow builder with React Flow
- Multi-channel touchpoint orchestration
- **Event-based triggers**:
  - Example: "Field rep call within 7 days of speaker program attendance"
  - Time-based conditions
  - Behavior-based branching
- Template library for common journeys
- Drag-and-drop journey construction
- Support for multiple barrier eligibility per HCP
- Multi-channel coordination (email, field rep, webinars, speaker programs, congress)

### Supporting Modules

#### Overview Dashboard
- Executive dashboard with key journey metrics
- Journey performance analytics
- Weekly touchpoint trends
- Active journey monitoring

#### Analytics & Insights
- ROI trend analysis
- Channel effectiveness radar charts
- HCP tier performance metrics
- Barrier resolution progress tracking
- Business intelligence dashboards

## Design Principles

Following Apple's Human Interface Guidelines:

- **Clarity**: Clean, purposeful interfaces with minimal cognitive load
- **Aesthetics**: Beautiful gradients, smooth animations, refined typography
- **Consistency**: Unified design language across all modules
- **Depth & Layering**: Card-based hierarchy with subtle shadows
- **Accessibility**: High contrast ratios, readable fonts, intuitive navigation

### Color Palette

- **Primary Blue**: Professional trust (#0071E3)
- **Accent Teal**: Medical innovation (#00C7BE)
- **Success Green**: Healthcare positive (#34C759)
- **Warning Amber**: Alert attention (#FF9500)
- **Error Red**: Critical issues (#FF3B30)

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Modern web browser with ES6+ support

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Project Structure

```
src/
├── app/                          # Next.js App Router pages
│   ├── page.tsx                  # Overview Dashboard
│   ├── barriers-plays/           # Module 1: Barriers & Plays (Workshop Input)
│   ├── barrier-inference/        # Module 2: AI Barrier Inference Engine
│   ├── journey-designer/         # Module 3: Visual Journey Builder
│   ├── analytics/                # Analytics & Insights Dashboard
│   ├── layout.tsx                # Root layout with navigation
│   └── globals.css               # Design system & CSS variables
├── components/
│   ├── ui/                       # Reusable UI components
│   │   ├── Card.tsx
│   │   ├── Button.tsx
│   │   ├── Badge.tsx
│   │   └── StatCard.tsx
│   └── layout/                   # Layout components
│       ├── Sidebar.tsx
│       └── Header.tsx
├── lib/
│   └── utils.ts                  # Utility functions
├── types/
│   └── index.ts                  # TypeScript type definitions
└── data/
    └── mockData.ts               # Sample data for demonstration
```

## Data Sources & Integration

The platform is designed to integrate with:

- **IQVIA OneKey**: 10.9M HCP profiles with 1,000+ attributes
- **IQVIA Smart Targeting**: AI-powered HCP segmentation
- **IQVIA NSP/NPA**: Prescription and sales data
- **Field Feedback Systems**: Real-time rep input and activity tracking
- **CRM Systems**: Customer interaction history

## Key Capabilities

### Barrier Inference Engine
- ML-based classification using secondary data KPIs
- Real-time field feedback integration
- Confidence scoring and validation workflows
- Multi-barrier assignment per HCP

### Journey Orchestration
- Event-based triggers (e.g., "Field rep call within 7 days of speaker program")
- Time-based automation
- Behavior-based branching
- Multi-channel coordination (email, rep calls, webinars, speaker programs)

### Analytics & Reporting
- ROI calculation and trending
- Channel effectiveness comparison
- HCP tier performance analysis
- Barrier resolution tracking
- Conversion funnel analytics

## Presenting to Senior Executives

This streamlined 3-module platform demonstrates:

1. **Strategic Foundation**: Workshop-driven barrier and play definition aligned with brand strategy
2. **AI-Powered Intelligence**: Automated HCP barrier inference using IQVIA data and field insights
3. **Precision Orchestration**: Event-based journey triggers (e.g., "rep call within 7 days of speaker program")
4. **Measurable Impact**: Clear ROI, conversion rates, and engagement metrics
5. **Scalability**: Template-based journeys for rapid deployment across HCP segments

### The Streamlined Workflow

**Workshop → AI Inference → Journey Design → Analytics**

1. **Define** brand barriers through cross-functional workshops
2. **Infer** customer-level barriers using AI + IQVIA data
3. **Design** personalized journeys with event-based triggers
4. **Measure** performance and optimize continuously

## Future Enhancements

- Real-time IQVIA data API integration
- Predictive analytics and next-best-action recommendations
- A/B testing framework for journey optimization
- Mobile field rep application
- Advanced ML models for barrier prediction
- Integration with marketing automation platforms

## Best Practices

- Always validate barrier inference results with field teams
- Start with template journeys before building custom flows
- Monitor engagement rates and adjust journey timing
- Regular ROI analysis to optimize channel mix
- Continuous feedback loop between analytics and strategy

## Support & Documentation

For questions or support, refer to:
- Platform documentation (internal wiki)
- Training videos and user guides
- IT helpdesk for technical issues

---

**Built with Apple-inspired design principles for pharmaceutical commercial excellence.**
