'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowUpRight, ArrowDownRight, Filter } from 'lucide-react';
import { format } from 'date-fns';
import { Transaction } from '@/types';

const mockTransactions: Transaction[] = [
  {
    id: '1',
    amount: 5420,
    type: 'income',
    category: 'Salary',
    description: 'Monthly Salary',
    date: new Date('2024-12-01').toISOString(),
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    amount: 120.50,
    type: 'expense',
    category: 'Food & Dining',
    description: 'Grocery Shopping',
    date: new Date('2024-12-05').toISOString(),
    created_at: new Date().toISOString(),
  },
  {
    id: '3',
    amount: 45.00,
    type: 'expense',
    category: 'Transportation',
    description: 'Uber Ride',
    date: new Date('2024-12-06').toISOString(),
    created_at: new Date().toISOString(),
  },
  {
    id: '4',
    amount: 200,
    type: 'income',
    category: 'Freelance',
    description: 'Web Design Project',
    date: new Date('2024-12-07').toISOString(),
    created_at: new Date().toISOString(),
  },
  {
    id: '5',
    amount: 85.30,
    type: 'expense',
    category: 'Shopping',
    description: 'Clothing',
    date: new Date('2024-12-08').toISOString(),
    created_at: new Date().toISOString(),
  },
  {
    id: '6',
    amount: 35.99,
    type: 'expense',
    category: 'Entertainment',
    description: 'Movie Tickets',
    date: new Date('2024-12-09').toISOString(),
    created_at: new Date().toISOString(),
  },
];

export default function WalletPage() {
  const [filterType, setFilterType] = useState<'all' | 'income' | 'expense'>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const categories = Array.from(
    new Set(mockTransactions.map((t) => t.category))
  );

  const filteredTransactions = mockTransactions.filter((transaction) => {
    if (filterType !== 'all' && transaction.type !== filterType) return false;
    if (filterCategory !== 'all' && transaction.category !== filterCategory)
      return false;
    return true;
  });

  const totalIncome = mockTransactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = mockTransactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpenses;

  const getCategoryIcon = (category: string) => {
    return category.slice(0, 2).toUpperCase();
  };

  return (
    <div className="space-y-6 p-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Wallet</h2>
        <p className="text-muted-foreground">
          View and manage your transaction history
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Balance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${balance.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">
              Current account balance
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Income</CardTitle>
            <ArrowUpRight className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              +${totalIncome.toFixed(2)}
            </div>
            <p className="text-xs text-muted-foreground">
              {mockTransactions.filter((t) => t.type === 'income').length} transactions
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
            <ArrowDownRight className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              -${totalExpenses.toFixed(2)}
            </div>
            <p className="text-xs text-muted-foreground">
              {mockTransactions.filter((t) => t.type === 'expense').length} transactions
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle>Transaction History</CardTitle>
            <div className="flex gap-2">
              <Select value={filterType} onValueChange={(value: any) => setFilterType(value)}>
                <SelectTrigger className="w-[140px]">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="income">Income</SelectItem>
                  <SelectItem value="expense">Expenses</SelectItem>
                </SelectContent>
              </Select>

              <Select value={filterCategory} onValueChange={setFilterCategory}>
                <SelectTrigger className="w-[160px]">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-4">
              <TabsTrigger value="all" onClick={() => setFilterType('all')}>
                All
              </TabsTrigger>
              <TabsTrigger value="income" onClick={() => setFilterType('income')}>
                Income
              </TabsTrigger>
              <TabsTrigger value="expenses" onClick={() => setFilterType('expense')}>
                Expenses
              </TabsTrigger>
            </TabsList>

            <TabsContent value={filterType === 'all' ? 'all' : filterType} className="space-y-4">
              {filteredTransactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between rounded-lg border p-4 transition-colors hover:bg-accent"
                >
                  <div className="flex items-center gap-4">
                    <Avatar>
                      <AvatarFallback
                        className={`${
                          transaction.type === 'income'
                            ? 'bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400'
                            : 'bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400'
                        }`}
                      >
                        {getCategoryIcon(transaction.category)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{transaction.description}</p>
                      <p className="text-sm text-muted-foreground">
                        {format(new Date(transaction.date), 'MMM dd, yyyy')}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p
                      className={`text-lg font-semibold ${
                        transaction.type === 'income'
                          ? 'text-green-600 dark:text-green-400'
                          : 'text-red-600 dark:text-red-400'
                      }`}
                    >
                      {transaction.type === 'income' ? '+' : '-'}$
                      {transaction.amount.toFixed(2)}
                    </p>
                    <Badge variant="outline" className="mt-1">
                      {transaction.category}
                    </Badge>
                  </div>
                </div>
              ))}

              {filteredTransactions.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">
                    No transactions found matching your filters
                  </p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
