import { Transaction, DailyExpense, BudgetSummary } from './types';

export const MONTHLY_BUDGET = 3500000;

export const RECENT_TRANSACTIONS: Transaction[] = [
  {
    id: '1',
    amount: 125000,
    category: 'ALIMENTACIÓN',
    date: '2026-06-28',
    description: 'Cena Restaurante',
    icon: 'UtensilsCrossed',
    type: 'expense',
  },
  {
    id: '2',
    amount: 38500,
    category: 'TRANSPORTE',
    date: '2026-06-27',
    description: 'Recarga Tarjeta Transmilenio',
    icon: 'Bus',
    type: 'expense',
  },
  {
    id: '3',
    amount: 250000,
    category: 'SERVICIOS PÚBLICOS',
    date: '2026-06-26',
    description: 'Pago Energía (Enel)',
    icon: 'Zap',
    type: 'expense',
  },
  {
    id: '4',
    amount: 85000,
    category: 'ENTRETENIMIENTO',
    date: '2026-06-25',
    description: 'Cine y Snacks',
    icon: 'Film',
    type: 'expense',
  },
  {
    id: '5',
    amount: 150000,
    category: 'ROPA Y COMPRAS',
    date: '2026-06-24',
    description: 'Camiseta Nueva',
    icon: 'ShoppingBag',
    type: 'expense',
  },
];

// Generate some daily expenses for the chart
export const DAILY_EXPENSES: DailyExpense[] = [
  { day: 1, amount: 280000 },
  { day: 2, amount: 150000 },
  { day: 4, amount: 80000 },
  { day: 7, amount: 350000 },
  { day: 9, amount: 120000 },
  { day: 11, amount: 240000 },
  { day: 14, amount: 320000 },
  { day: 16, amount: 110000 },
  { day: 19, amount: 180000 },
  { day: 22, amount: 240000 },
  { day: 25, amount: 480000 },
  { day: 26, amount: 280000 },
  { day: 28, amount: 125000 },
  { day: 29, amount: 95000 },
];

const totalSpent = 1360500; // Matching mockup approximately

export const BUDGET_SUMMARY: BudgetSummary = {
  monthlyBudget: MONTHLY_BUDGET,
  totalSpent: totalSpent,
  availableBalance: 2139500, // Matching mockup
  percentSpent: (totalSpent / MONTHLY_BUDGET) * 100,
  dailyAverage: 113350,
  highActivityDays: 5,
  maxExpense: 480000,
};

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount) + ' COP';
};
