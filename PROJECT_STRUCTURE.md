# Project Structure

## File Tree

```
expense-tracker-modern/
├── app/                          # Next.js App Router pages
│   ├── api/
│   │   └── chat/
│   │       └── route.ts          # AI chat API endpoint
│   ├── chat/
│   │   └── page.tsx              # AI chat assistant page
│   ├── expenses/
│   │   └── add/
│   │       └── page.tsx          # Add expense/income page
│   ├── savings/
│   │   └── add/
│   │       └── page.tsx          # Add savings goal page
│   ├── wallet/
│   │   └── page.tsx              # Transaction history page
│   ├── globals.css               # Global styles with Tailwind
│   ├── layout.tsx                # Root layout
│   ├── not-found.tsx             # Custom 404 page
│   └── page.tsx                  # Dashboard page
│
├── components/                   # React components
│   ├── dashboard/                # Dashboard-specific components
│   │   ├── category-chart.tsx   # Pie chart for categories
│   │   ├── expense-chart.tsx    # Bar chart for income/expenses
│   │   ├── recent-transactions.tsx  # Transaction list
│   │   └── stat-card.tsx        # Metric card component
│   │
│   ├── layout/                   # Layout components
│   │   ├── app-layout.tsx       # Main app layout wrapper
│   │   ├── mobile-nav.tsx       # Mobile bottom navigation
│   │   └── sidebar.tsx          # Desktop sidebar navigation
│   │
│   ├── ui/                       # Shadcn UI components
│   │   ├── avatar.tsx
│   │   ├── badge.tsx
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   ├── dropdown-menu.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   ├── select.tsx
│   │   ├── separator.tsx
│   │   ├── switch.tsx
│   │   ├── tabs.tsx
│   │   └── textarea.tsx
│   │
│   └── theme-provider.tsx        # Dark/light theme provider
│
├── lib/                          # Utility libraries
│   ├── supabase.ts              # Supabase client setup
│   └── utils.ts                 # Utility functions (cn, etc.)
│
├── types/                        # TypeScript type definitions
│   └── index.ts                 # All app types
│
├── public/                       # Static assets
│   ├── next.svg
│   └── vercel.svg
│
├── .env.local                    # Environment variables (not committed)
├── .env.example                  # Environment variables template
├── .gitignore                    # Git ignore rules
├── components.json               # Shadcn UI configuration
├── eslint.config.mjs            # ESLint configuration
├── next.config.ts               # Next.js configuration
├── next-env.d.ts                # Next.js TypeScript types
├── package.json                 # Dependencies and scripts
├── package-lock.json            # Locked dependencies
├── postcss.config.mjs           # PostCSS configuration
├── tsconfig.json                # TypeScript configuration
│
├── COMPLETION_SUMMARY.md        # Project completion summary
├── DEPLOYMENT.md                # Deployment guide
├── FEATURES.md                  # Feature documentation
├── PROJECT_STRUCTURE.md         # This file
└── README.md                    # Setup and installation guide
```

## Directory Details

### `/app`
Next.js 16 App Router directory containing all pages and API routes.

**Pages:**
- `page.tsx` - Dashboard with analytics
- `chat/page.tsx` - AI chat interface
- `expenses/add/page.tsx` - Add expense/income form
- `savings/add/page.tsx` - Add savings goal form
- `wallet/page.tsx` - Transaction history with filters
- `not-found.tsx` - Custom 404 page

**API Routes:**
- `api/chat/route.ts` - AI chat API endpoint (ready for OpenAI integration)

**Special Files:**
- `layout.tsx` - Root layout with metadata and providers
- `globals.css` - Global styles with Tailwind CSS v4

### `/components`
Reusable React components organized by feature.

**Dashboard Components:**
- Charts (bar and pie)
- Stat cards with metrics
- Transaction list

**Layout Components:**
- App layout wrapper with theme provider
- Desktop sidebar navigation
- Mobile bottom navigation

**UI Components:**
- Shadcn UI components (button, card, input, etc.)
- Theme provider for dark/light mode

### `/lib`
Utility functions and configurations.

- `supabase.ts` - Database client setup
- `utils.ts` - Helper functions (cn for className merging)

### `/types`
TypeScript type definitions for the entire application.

- Expense, Income, Saving, Transaction types
- Component prop types
- API response types

## Key Files

### Configuration Files

#### `next.config.ts`
Next.js configuration with standalone output.

#### `tsconfig.json`
TypeScript configuration with strict mode.

#### `tailwind.config.ts`
Tailwind CSS configuration (integrated in components.json).

#### `components.json`
Shadcn UI configuration for component generation.

#### `eslint.config.mjs`
ESLint rules for code quality.

### Environment Files

#### `.env.local`
Local environment variables (not in git).

#### `.env.example`
Template for environment variables:
- Supabase URL and key
- OpenAI API key (optional)

### Documentation Files

#### `README.md`
Main documentation with:
- Installation instructions
- Setup guide
- Database schema
- Feature overview

#### `FEATURES.md`
Detailed feature documentation:
- Feature descriptions
- Technical details
- Usage instructions

#### `DEPLOYMENT.md`
Deployment checklist and guide:
- Pre-deployment verification
- Deployment steps
- Post-deployment tasks

#### `COMPLETION_SUMMARY.md`
Project completion summary:
- Deliverables
- Acceptance criteria status
- Project statistics

## File Statistics

- **Total TypeScript/TSX files:** 36
- **Total Components:** 30+
- **Total Pages:** 6
- **Total API Routes:** 1
- **Total Documentation:** 5 files

## Component Hierarchy

```
App
└── ThemeProvider
    └── AppLayout
        ├── Sidebar (desktop)
        │   ├── Navigation Links
        │   └── Theme Toggle
        │
        ├── Main Content
        │   └── Page Content
        │       ├── Dashboard
        │       │   ├── StatCards
        │       │   ├── ExpenseChart
        │       │   ├── CategoryChart
        │       │   └── RecentTransactions
        │       │
        │       ├── AddExpense
        │       │   └── Form
        │       │
        │       ├── AddSavings
        │       │   └── Form
        │       │
        │       ├── Wallet
        │       │   ├── Filters
        │       │   └── TransactionList
        │       │
        │       └── Chat
        │           ├── MessageList
        │           └── MessageInput
        │
        └── MobileNav (mobile)
            └── Navigation Links
```

## Design Patterns Used

1. **Component Composition** - Building complex UIs from simple components
2. **Client Components** - Using 'use client' for interactive features
3. **Server Components** - Default for static content
4. **Context API** - Theme management across app
5. **Custom Hooks** - useTheme for theme access
6. **Type Safety** - Full TypeScript coverage
7. **Responsive Design** - Mobile-first approach
8. **Code Splitting** - Automatic with Next.js

## Naming Conventions

- **Files:** kebab-case (e.g., `stat-card.tsx`)
- **Components:** PascalCase (e.g., `StatCard`)
- **Functions:** camelCase (e.g., `toggleTheme`)
- **Types:** PascalCase (e.g., `Transaction`)
- **Constants:** UPPER_SNAKE_CASE (e.g., `COLORS`)

## Import Organization

```typescript
// 1. React/Next.js imports
import { useState } from 'react';
import Link from 'next/link';

// 2. Third-party libraries
import { format } from 'date-fns';

// 3. UI components
import { Button } from '@/components/ui/button';

// 4. Custom components
import { StatCard } from '@/components/dashboard/stat-card';

// 5. Utilities and types
import { cn } from '@/lib/utils';
import { Transaction } from '@/types';
```

---

This structure provides a solid foundation for a scalable, maintainable expense tracking application with modern minimalist design.
