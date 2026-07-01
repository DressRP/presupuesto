/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronDown,
  ShieldCheck,
  Zap,
  RefreshCw,
  TrendingUp
} from 'lucide-react';
import * as Icons from 'lucide-react';
import { BUDGET_SUMMARY, DAILY_EXPENSES, RECENT_TRANSACTIONS, MONTHLY_BUDGET } from './data';
import { Transaction, View, BudgetSummary, DailyExpense } from './types';
import { Sidebar } from './components/Sidebar';
import { AssistantDrawer } from './components/AssistantDrawer';
import DashboardView from './components/views/DashboardView';
import TransactionsListView from './components/views/TransactionsListView';
import TransactionDetailView from './components/views/TransactionDetailView';
import AddTransactionView from './components/views/AddTransactionView';
import AddIncomeView from './components/views/AddIncomeView';
import ReportsView from './components/views/ReportsView';
import CategoriesView from './components/views/CategoriesView';
import NotificationsView from './components/views/NotificationsView';
import SettingsView from './components/views/SettingsView';

export default function App() {
  const [view, setView] = useState<View>('dashboard');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>([]); // Start empty
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);

  useEffect(() => {
    const handleOpenAdd = () => setView('add');
    window.addEventListener('open-add-expense', handleOpenAdd);
    return () => window.removeEventListener('open-add-expense', handleOpenAdd);
  }, []);

  const summary = useMemo<BudgetSummary>(() => {
    const totalSpent = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
    const totalIncome = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
    
    const currentBudget = MONTHLY_BUDGET + totalIncome;
    const availableBalance = currentBudget - totalSpent;
    const percentSpent = (totalSpent / currentBudget) * 100;
    
    return {
      monthlyBudget: currentBudget,
      totalSpent,
      availableBalance,
      percentSpent,
      dailyAverage: totalSpent / 30, // Simplified
      highActivityDays: transactions.filter(t => t.type === 'expense' && t.amount > 150000).length,
      maxExpense: Math.max(...transactions.filter(t => t.type === 'expense').map(t => t.amount), 0)
    };
  }, [transactions]);

  const dailyExpenses = useMemo<DailyExpense[]>(() => {
    const dailyMap = new Map<number, number>();
    transactions.filter(t => t.type === 'expense').forEach(t => {
      const day = new Date(t.date).getDate();
      dailyMap.set(day, (dailyMap.get(day) || 0) + t.amount);
    });
    return Array.from(dailyMap.entries()).map(([day, amount]) => ({ day, amount }));
  }, [transactions]);

  const [previousView, setPreviousView] = useState<View>('dashboard');

  const handleTransactionClick = (t: Transaction) => {
    setSelectedTransaction(t);
    setPreviousView(view);
    setView('detail');
  };

  const handleSaveExpense = (newT: Omit<Transaction, 'id'>) => {
    const transaction: Transaction = {
      ...newT,
      id: Math.random().toString(36).substr(2, 9),
    };
    setTransactions([transaction, ...transactions]);
    setView('dashboard');
  };

  const handleSaveIncome = (newT: Omit<Transaction, 'id'>) => {
    const transaction: Transaction = {
      ...newT,
      id: Math.random().toString(36).substr(2, 9),
    };
    setTransactions([transaction, ...transactions]);
    setView('dashboard');
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions(transactions.filter(t => t.id !== id));
    setView(previousView);
  };

  const handleAssistantRegisterExpense = (data: {
    amount: number;
    description: string;
    category: string;
    date: string;
    type: 'expense' | 'income';
    items?: { name: string; price: number; quantity?: number }[];
    tax?: number;
  }) => {
    const transaction: Transaction = {
      ...data,
      id: Math.random().toString(36).substr(2, 9),
      category: data.category || (data.type === 'expense' ? 'Otros' : 'Ingresos'),
      icon: 'CreditCard', // Default icon for AI registered
      items: data.items,
      tax: data.tax
    };
    setTransactions(prev => [transaction, ...prev]);
  };

  return (
    <div className="min-h-screen bg-[#0B1929] text-white flex font-sans selection:bg-[#2AC9C0]/30 overflow-hidden">
      <Sidebar 
        currentView={view} 
        onViewChange={(v) => { setView(v); setIsMobileMenuOpen(false); }} 
        isCollapsed={isSidebarCollapsed} 
        setIsCollapsed={setIsSidebarCollapsed}
        isMobileOpen={isMobileMenuOpen}
        setIsMobileOpen={setIsMobileMenuOpen}
        onOpenAssistant={() => setIsAssistantOpen(true)}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header - Refined as a Context Header */}
        <header className="py-8 px-6 lg:px-12 border-b border-[#1C3A57]/30 bg-[#0B1929]/20 backdrop-blur-md">
          <div className="max-w-[1200px] mx-auto flex justify-between items-center">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setIsMobileMenuOpen(true)}
                className="p-2 bg-[#1C3A57] rounded-xl text-white lg:hidden"
              >
                <Icons.Menu size={20} />
              </button>
              <motion.div
                key={view}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-1"
              >
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#2AC9C0]">
                {view === 'dashboard' ? 'Resumen General' : 
                 view === 'transactions' ? 'Historial' :
                 view === 'reports' ? 'Análisis de Gastos' :
                 view === 'categories' ? 'Organización' :
                 view === 'settings' ? 'Preferencias' :
                 view === 'notifications' ? 'Centro de Avisos' : 'Movimiento'}
              </span>
              <h1 className="text-3xl font-bold tracking-tight text-white capitalize">
                {view === 'dashboard' ? 'Dashboard' : 
                 view === 'transactions' ? 'Transacciones' :
                 view === 'reports' ? 'Reportes' :
                 view === 'categories' ? 'Categorías' :
                 view === 'settings' ? 'Configuración' :
                 view === 'notifications' ? 'Notificaciones' : 'Detalle'}
              </h1>
            </motion.div>
          </div>
            
            <div className="flex items-center gap-6">
              <div className="hidden md:flex flex-col items-end">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#717684]">Balance Actual</span>
                <p className="text-xl font-bold text-white tabular-nums">
                  {new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(summary.availableBalance)}
                </p>
              </div>
              
              <div className="h-10 w-px bg-[#1C3A57]"></div>

              <div className="flex items-center gap-4">
                <div className="text-right hidden sm:block">
                  <div className="flex items-center gap-2 cursor-pointer group">
                    <p className="text-sm font-bold text-white group-hover:text-[#2AC9C0] transition-colors">
                      Junio 2026
                    </p>
                    <ChevronDown size={14} className="text-[#717684] group-hover:text-[#2AC9C0] transition-colors" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="max-w-[1200px] mx-auto px-12 py-12 relative">
            <AnimatePresence mode="wait">
            {view === 'dashboard' && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <DashboardView 
                  summary={summary}
                  transactions={transactions}
                  dailyExpenses={dailyExpenses}
                  onAddClick={() => setView('add')}
                  onIncomeClick={() => setView('add_income')}
                  onTransactionClick={handleTransactionClick}
                  onViewAllClick={() => setView('transactions')}
                />
              </motion.div>
            )}

            {view === 'detail' && (
              <motion.div
                key="detail"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <TransactionDetailView 
                  transaction={selectedTransaction}
                  onBack={() => setView(previousView)}
                  onDelete={handleDeleteTransaction}
                />
              </motion.div>
            )}

            {view === 'add' && (
              <motion.div
                key="add"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <AddTransactionView 
                  onSave={handleSaveExpense}
                  onBack={() => setView('dashboard')}
                />
              </motion.div>
            )}
            {view === 'add_income' && (
              <motion.div
                key="add_income"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <AddIncomeView 
                  onSave={handleSaveIncome}
                  onBack={() => setView('dashboard')}
                />
              </motion.div>
            )}

            {view === 'reports' && (
              <ReportsView 
                transactions={transactions}
                onTransactionClick={handleTransactionClick}
                onBack={() => setView('dashboard')}
              />
            )}

            {view === 'categories' && (
              <CategoriesView 
                transactions={transactions}
                onBack={() => setView('dashboard')}
              />
            )}

            {view === 'notifications' && (
              <NotificationsView 
                onBack={() => setView('dashboard')}
              />
            )}

            {view === 'settings' && (
              <SettingsView 
                onBack={() => setView('dashboard')}
              />
            )}
          </AnimatePresence>

          <AnimatePresence>
            {view === 'transactions' && (
              <TransactionsListView 
                transactions={transactions}
                onTransactionClick={handleTransactionClick}
                onBack={() => setView('dashboard')}
              />
            )}
          </AnimatePresence>

          {/* Persistent Bottom Bar when in Dashboard and has transactions */}
          {view === 'dashboard' && transactions.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch mt-12">
              <div className="md:col-span-3 bg-[#13273D] rounded-[24px] p-6 border border-[#1C3A57] flex items-center gap-4 hover:bg-[#1C3A57]/50 transition-colors cursor-pointer">
                <div className="p-3 bg-[#10B981]/10 rounded-xl text-[#10B981]">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-white mb-1">Control Financiero</p>
                  <p className="text-[10px] font-bold text-[#717684]">Mantén tus finanzas bajo control</p>
                </div>
              </div>

              <div className="md:col-span-4 bg-[#13273D] rounded-[24px] p-6 border border-[#1C3A57] flex items-center justify-between group hover:bg-[#1C3A57]/50 transition-colors cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-[#2AC9C0]/10 rounded-xl text-[#2AC9C0]">
                    <Zap size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-white mb-1">Tip del Mes</p>
                    <p className="text-[10px] font-bold text-[#717684]">Vas por buen camino, ¡sigue así!</p>
                  </div>
                </div>
                <ChevronDown size={18} className="-rotate-90 text-[#717684] group-hover:text-white transition-colors" />
              </div>

              <div className="md:col-span-5 bg-[#13273D] rounded-[24px] p-6 border border-[#1C3A57] flex items-center justify-between">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-6">
                    <p className="text-[9px] font-bold text-[#717684] uppercase tracking-widest">ID: 4882-990</p>
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#10B981] shadow-lg shadow-[#10B981]/20 animate-pulse"></div>
                      <span className="text-[9px] font-bold text-[#10B981] uppercase tracking-widest">Estado: Actualizado</span>
                    </div>
                  </div>
                  <p className="text-[9px] font-bold text-[#717684] uppercase tracking-widest">Última actualización: Hoy, 4:48 PM</p>
                </div>
                <div className="p-3 bg-[#1C3A57] rounded-xl border border-[#2D313D] text-[#717684] cursor-pointer hover:text-white transition-all hover:rotate-180 duration-500">
                  <RefreshCw size={16} />
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      
      {/* Botón Flotante de IA */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsAssistantOpen(true)}
        className="fixed bottom-8 right-8 w-16 h-16 bg-[#2AC9C0] text-[#0B1929] rounded-full shadow-2xl shadow-[#2AC9C0]/30 flex items-center justify-center z-50 hover:bg-[#2AC9C0]/90 transition-all border-4 border-[#0B1929]"
        title="Hablar con Smarty"
      >
        <Icons.Sparkles size={28} />
        <motion.div 
          animate={{ scale: [1, 1.2, 1] }} 
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute -top-1 -right-1 w-4 h-4 bg-white rounded-full border-2 border-[#2AC9C0]"
        />
      </motion.button>
    </div>
    
    <AssistantDrawer 
      isOpen={isAssistantOpen}
      onClose={() => setIsAssistantOpen(false)}
      onRegisterExpense={handleAssistantRegisterExpense}
      userContext={{
        name: "Andrés Rubiano",
        balance: new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' }).format(summary.availableBalance),
        date: new Date().toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' })
      }}
    />
  </div>
);
}
