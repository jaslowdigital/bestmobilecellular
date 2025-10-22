# Best Mobile Cellular - Wireless Plan Comparison Platform

## Overview

Best Mobile Cellular is a comprehensive wireless plan comparison platform that helps users find the cheapest wireless plans from over 50 carriers nationwide. The application aggregates data from major carriers (MNOs) and Mobile Virtual Network Operators (MVNOs) to provide users with detailed plan comparisons, coverage information, and affiliate-driven recommendations. Users can filter plans by price, data amount, network type, and carrier characteristics to find optimal wireless solutions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React SPA** with TypeScript for type safety and development efficiency
- **Vite** as the build tool for fast development and optimized production builds
- **TanStack Query** for server state management, caching, and data fetching
- **Wouter** for lightweight client-side routing
- **Tailwind CSS** with custom design system for responsive styling
- **Radix UI** components for accessible, unstyled primitives with custom theming
- **shadcn/ui** component library for consistent, customizable UI components

### Backend Architecture
- **Express.js** REST API server with TypeScript
- **Drizzle ORM** for type-safe database operations and schema management
- **PostgreSQL** as the primary database with UUID-based primary keys
- **Modular route handlers** with centralized error handling and request logging
- **In-memory storage abstraction** with interface-based design for future database implementations

### Data Storage Solutions
- **PostgreSQL database** with the following core entities:
  - Carriers (MNOs, MVNOs, Regional providers)
  - Wireless plans with pricing, features, and affiliate tracking
  - Regional coverage data by ZIP code
  - Affiliate click tracking for commission management
- **JSON fields** for flexible feature and restriction storage
- **Drizzle migrations** for schema versioning and database updates

### Authentication and Authorization
- No authentication system currently implemented
- Public API endpoints for plan and carrier data
- Affiliate tracking without user accounts

### API Design Patterns
- **RESTful endpoints** with consistent JSON responses
- **POST-based filtering** for complex plan searches with multiple criteria
- **Nested resource relationships** (carriers with plans, plans with carriers)
- **Error handling middleware** with structured error responses
- **Request/response logging** for API monitoring and debugging

### Component Architecture
- **Compound component patterns** for complex UI elements (filters, cards, sections)
- **Custom hooks** for analytics, mobile detection, and toast notifications
- **Context providers** for global state (query client, tooltips, toasts)
- **Responsive design** with mobile-first approach and progressive enhancement

### Build and Deployment Strategy
- **Development**: Vite dev server with HMR and Express API proxy
- **Production**: Static build output served by Express with API routes
- **ESBuild** for server bundling with external package optimization
- **TypeScript compilation** with strict mode and path mapping

## External Dependencies

### Database Services
- **Neon Database** (@neondatabase/serverless) - Serverless PostgreSQL hosting
- **Drizzle ORM** with PostgreSQL dialect for database operations
- **Drizzle Kit** for migrations and schema management

### UI and Styling
- **Radix UI** suite for accessible component primitives
- **Tailwind CSS** for utility-first styling
- **Embla Carousel** for interactive content carousels
- **Lucide React** for consistent iconography
- **Class Variance Authority** for component variant management

### Data Fetching and State
- **TanStack React Query** for server state management
- **React Hook Form** with Zod resolvers for form validation
- **Date-fns** for date manipulation and formatting

### Analytics and Tracking
- **Google Analytics 4** for user behavior tracking
- **Custom affiliate tracking** system for commission management
- **Event tracking** for user interactions and conversions

### Development Tools
- **Vite plugins** for React, error overlay, and Replit integration
- **PostCSS** with Autoprefixer for CSS processing
- **TypeScript** with strict configuration for type safety
- **ESLint and Prettier** implied through build tooling

### Third-Party Integrations
- **Font Awesome** for additional iconography
- **Google Fonts** for typography (Architects Daughter, DM Sans, Fira Code, Geist Mono)
- **Affiliate networks** through tracked URLs for monetization
- **Coverage data providers** for network quality information