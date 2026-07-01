/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type View = 'dashboard' | 'transactions' | 'detail' | 'add' | 'add_income' | 'reports' | 'categories' | 'settings' | 'notifications';

export interface Transaction {
  id: string;
  amount: number;
  category: string;
  date: string;
  description: string;
  icon: string;
  type: 'income' | 'expense';
  paymentMethod?: string;
  observations?: string;
  items?: { name: string; price: number; quantity?: number }[];
  tax?: number;
}

export interface DailyExpense {
  day: number;
  amount: number;
}

export interface BudgetSummary {
  monthlyBudget: number;
  totalSpent: number;
  availableBalance: number;
  percentSpent: number;
  dailyAverage: number;
  highActivityDays: number;
  maxExpense: number;
}
