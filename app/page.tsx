'use client';

import { useState, useEffect } from 'react';
import { DollarSign, TrendingUp, TrendingDown, PiggyBank } from 'lucide-react';
import { StatCard } from '@/components/dashboard/stat-card';
import { ExpenseChart } from '@/components/dashboard/expense-chart';
import { CategoryChart } from '@/components/dashboard/category-chart';
import { RecentTransactions } from '@/components/dashboard/recent-transactions';
import { Transaction } from '@/types';

export default function DashboardPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [stats, setStats] = useState({
    totalIncome: 5420,
    totalExpenses: 3280,
    balance: 2140,
    savings: 1850,
  });

  const monthlyData = [
    { name: 'Jan', income: 4000, expenses: 2400 },
    { name: 'Feb', income: 3000, expenses: 1398 },
    { name: 'Mar', income: 2000, expenses: 2800 },
    { name: 'Apr', income: 2780, expenses: 3908 },
    { name: 'May', income: 1890, expenses: 4800 },
    { name: 'Jun', income: 5420, expenses: 3280 },
  ];

  const categoryData = [
    { name: 'Food', value: 850 },
    { name: 'Transport', value: 420 },
    { name: 'Shopping', value: 680 },
    { name: 'Entertainment', value: 340 },
    { name: 'Bills', value: 990 },
  ];

  useEffect(() => {
    const mockTransactions: Transaction[] = [
      {
        id: '1',
        amount: 120.50,
        type: 'expense',
        category: 'Food',
        description: 'Grocery Shopping',
        date: new Date().toISOString(),
        created_at: new Date().toISOString(),
      },
      {
        id: '2',
        amount: 5420,
        type: 'income',
        category: 'Salary',
        description: 'Monthly Salary',
        date: new Date().toISOString(),
        created_at: new Date().toISOString(),
      },
      {
        id: '3',
        amount: 45.00,
        type: 'expense',
        category: 'Transport',
        description: 'Uber Ride',
        date: new Date().toISOString(),
        created_at: new Date().toISOString(),
      },
    ];
    setTransactions(mockTransactions);
  }, []);

  return (
    <div className="space-y-8 p-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-muted-foreground">
          Welcome back! Here&apos;s your financial overview.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Income"
          value={`${stats.totalIncome.toLocaleString()}`}
          icon={DollarSign}
          trend="+12.5% from last month"
          trendUp={true}
        />
        <StatCard
          title="Total Expenses"
          value={`${stats.totalExpenses.toLocaleString()}`}
          icon={TrendingDown}
          trend="+8.2% from last month"
          trendUp={false}
        />
        <StatCard
          title="Balance"
          value={`${stats.balance.toLocaleString()}`}
          icon={TrendingUp}
          trend="+20.1% from last month"
          trendUp={true}
        />
        <StatCard
          title="Savings"
          value={`${stats.savings.toLocaleString()}`}
          icon={PiggyBank}
          trend="+15.3% from last month"
          trendUp={true}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-7">
        <ExpenseChart data={monthlyData} />
        <CategoryChart data={categoryData} />
      </div>

      <div className="grid gap-4 md:grid-cols-7">
        <RecentTransactions transactions={transactions} />
      </div>
    </div>
  );
}
