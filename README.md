# Expense Tracker - Modern Minimalist Design

A beautiful, modern expense tracking application built with Next.js 16, React 19, Tailwind CSS, Shadcn UI, and Supabase.

## Features

- 📊 **Dashboard with Analytics** - Visualize your income, expenses, and savings with interactive charts
- 💰 **Expense Tracking** - Add and categorize your expenses and income
- 🎯 **Savings Goals** - Set and track your savings goals with progress indicators
- 👛 **Wallet** - View complete transaction history with advanced filtering
- 🤖 **AI Chat Assistant** - Get personalized financial advice (API integration required)
- 🌓 **Dark/Light Mode** - Seamless theme switching
- 📱 **Responsive Design** - Works perfectly on all devices
- ✨ **Minimalist UI** - Clean, modern design with excellent UX

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **UI Library:** React 19
- **Styling:** Tailwind CSS v4
- **Components:** Shadcn UI
- **Charts:** Recharts
- **Database:** Supabase (ready for integration)
- **Icons:** Lucide React
- **Date Handling:** date-fns

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A Supabase account (optional, for database integration)
- An OpenAI API key (optional, for AI chat functionality)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd expense-tracker-modern
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Edit `.env.local` and add your configuration:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
OPENAI_API_KEY=your_openai_api_key_here
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── api/              # API routes
│   ├── chat/             # AI chat page
│   ├── expenses/         # Expense management
│   ├── savings/          # Savings goals
│   ├── wallet/           # Transaction history
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Dashboard
├── components/
│   ├── dashboard/        # Dashboard components
│   ├── layout/           # Layout components (Sidebar, Nav)
│   ├── ui/               # Shadcn UI components
│   └── theme-provider.tsx
├── lib/
│   ├── supabase.ts       # Supabase client
│   └── utils.ts          # Utility functions
└── types/
    └── index.ts          # TypeScript types
```

## Database Setup (Optional)

To connect to Supabase and persist data:

1. Create a Supabase project at [supabase.com](https://supabase.com)

2. Create the following tables:

**expenses table:**
```sql
create table expenses (
  id uuid default uuid_generate_v4() primary key,
  amount decimal not null,
  category text not null,
  description text,
  date date not null,
  type text not null check (type in ('expense', 'income')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);
```

**savings table:**
```sql
create table savings (
  id uuid default uuid_generate_v4() primary key,
  goal_name text not null,
  target_amount decimal not null,
  current_amount decimal default 0,
  deadline date,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);
```

3. Update the environment variables in `.env.local`

## AI Chat Integration (Optional)

To enable real AI responses:

1. Get an API key from [OpenAI](https://platform.openai.com/)
2. Add it to your `.env.local` file
3. Update the `/app/api/chat/route.ts` file to integrate with OpenAI's API

## Features Overview

### Dashboard
- Real-time statistics cards showing income, expenses, balance, and savings
- Monthly overview bar chart comparing income vs expenses
- Category-wise expense breakdown pie chart
- Recent transactions list

### Add Expense/Income
- Simple form to add transactions
- Category selection
- Date picker
- Description field
- Income/Expense toggle

### Savings Goals
- Create savings goals with target amounts
- Visual progress indicators
- Deadline tracking
- Description and notes

### Wallet
- Complete transaction history
- Filter by type (income/expense)
- Filter by category
- Beautiful card-based layout
- Summary statistics

### AI Chat
- Chat interface for financial advice
- Conversation history
- Ready for AI API integration

## Customization

### Theme Colors
Edit `app/globals.css` to customize the color scheme:
- Light mode colors are defined in `:root`
- Dark mode colors are defined in `.dark`

### Components
All UI components are located in `components/ui/` and can be customized to match your design preferences.

## Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Other Platforms
Build the project:
```bash
npm run build
```

Then deploy the `.next` folder to your hosting platform.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues or questions, please open an issue on GitHub.
