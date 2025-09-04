# Overview

This is a modern full-stack portfolio website built with React, Express, and TypeScript. The application showcases a personal portfolio featuring sections for about, projects, startup services, music interests, and contact functionality. It's designed as a single-page application with smooth scrolling navigation and a dark theme aesthetic.

The portfolio includes a contact form that stores submissions in a database and displays various sections highlighting technical skills, projects, and personal interests including music. The application uses modern web development practices with a comprehensive UI component library.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern component development
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom CSS variables for theming and Radix UI components via shadcn/ui
- **State Management**: TanStack React Query for server state management and caching
- **Build Tool**: Vite for fast development and optimized production builds
- **UI Components**: Comprehensive shadcn/ui component library with Radix UI primitives

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Storage Strategy**: In-memory storage implementation with interface for database abstraction
- **API Design**: RESTful endpoints for contact form submission and retrieval

## Database Schema
- **Users Table**: Basic user management with username/password (prepared for future authentication)
- **Contacts Table**: Contact form submissions with name, email, subject, message, and timestamps
- **ORM**: Drizzle ORM with Zod schema validation for type safety and runtime validation

## Development Tools
- **Type Safety**: Comprehensive TypeScript configuration across frontend, backend, and shared code
- **Code Quality**: ESLint and Prettier integration through Vite
- **Development Server**: Vite dev server with HMR for frontend, tsx for backend development
- **Build Process**: Separate build processes for client (Vite) and server (esbuild)

## Project Structure
- **Monorepo Layout**: Client, server, and shared code in organized directories
- **Shared Schema**: Common TypeScript types and Zod schemas shared between frontend and backend
- **Component Organization**: Feature-based component structure with reusable UI components
- **Path Aliases**: Clean import paths using TypeScript path mapping

# External Dependencies

## Database
- **Neon Database**: Serverless PostgreSQL database service (@neondatabase/serverless)
- **Database ORM**: Drizzle ORM for type-safe database operations with PostgreSQL dialect
- **Schema Management**: Drizzle Kit for database migrations and schema management

## UI and Styling
- **Component Library**: Radix UI primitives for accessible, unstyled components
- **Icons**: Lucide React icons and React Icons for comprehensive icon coverage
- **Styling Framework**: Tailwind CSS with PostCSS for utility-first styling
- **Fonts**: Google Fonts integration (Inter, JetBrains Mono, Fira Code)

## State Management and Data Fetching
- **Query Management**: TanStack React Query for server state, caching, and synchronization
- **Form Handling**: React Hook Form with Hookform Resolvers for form validation
- **Validation**: Zod for runtime type validation and schema definition

## Development and Build Tools
- **Build Tool**: Vite for frontend development and building
- **Server Runtime**: tsx for TypeScript execution in development
- **Bundler**: esbuild for server-side bundling in production
- **Development Enhancements**: Replit-specific plugins for error handling and development experience

## UI Enhancement Libraries
- **Date Handling**: date-fns for date manipulation and formatting
- **Utility Libraries**: clsx and class-variance-authority for conditional styling
- **Carousel**: Embla Carousel React for image/content carousels
- **Command Interface**: cmdk for command palette functionality
- **Session Management**: connect-pg-simple for PostgreSQL session storage (prepared for future use)