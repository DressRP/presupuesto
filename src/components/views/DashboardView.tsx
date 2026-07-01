import { motion } from 'motion/react';
import { Plus, ArrowUpRight } from 'lucide-react';
import * as Icons from 'lucide-react';
import SummaryCard from '../SummaryCard';
import ExpensesChart from '../ExpensesChart';
import RecentMovements from '../RecentMovements';
import { Transaction, BudgetSummary, DailyExpense } from '../../types';

interface DashboardViewProps {
  summary: BudgetSummary;
  transactions: Transaction[];
  dailyExpenses: DailyExpense[];
  onAddClick: () => void;
  onIncomeClick: () => void;
  onTransactionClick: (t: Transaction) => void;
  onViewAllClick: () => void;
}

export default function DashboardView({ 
  summary, 
  transactions, 
  dailyExpenses, 
  onAddClick, 
  onIncomeClick,
  onTransactionClick,
  onViewAllClick
}: DashboardViewProps) {
  const hasTransactions = transactions.length > 0;

  if (!hasTransactions) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-32 h-32 bg-[#13273D]/50 rounded-[40px] border border-[#1C3A57] flex items-center justify-center text-[#717684]"
        >
          <Icons.CloudOff size={48} />
        </motion.div>
        <div className="space-y-2">
          <h2 className="text-3xl font-bold text-white tracking-tight">Aún no hay gastos este mes</h2>
          <p className="text-[#717684] max-w-sm mx-auto">
            Registra el primero y empieza a ver en qué se va la plata
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onAddClick}
          className="px-10 py-4 bg-[#5B3DF5] text-white rounded-[24px] font-bold text-lg shadow-xl shadow-[#5B3DF5]/30 flex items-center gap-3"
        >
          <Icons.Plus size={24} strokeWidth={3} />
          Registrar tu primer gasto
        </motion.button>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12">
      {/* Section Title */}
      <div className="flex justify-between items-center mb-2">
        <div>
          <h2 className="text-sm font-bold text-[#717684] uppercase tracking-[0.3em]">Resumen Financiero</h2>
        </div>
      </div>

      {/* Overview Stats */}
      <SummaryCard summary={summary} />

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8">
          <ExpensesChart data={dailyExpenses} summary={summary} />
        </div>
        <div className="lg:col-span-4">
          <RecentMovements 
            transactions={transactions.slice(0, 5)} 
            onViewAll={onViewAllClick}
            onTransactionClick={handleTransactionClickInternal}
          />
        </div>
      </div>

      {/* Action Block - Senior UX Refinement (Flow-based) */}
      <div className="mt-12 w-full max-w-lg mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="bg-[#13273D]/50 backdrop-blur-xl p-3 rounded-[32px] border border-[#1C3A57] shadow-2xl shadow-black/40 flex items-center justify-between gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.02, backgroundColor: "#4a2fd9", boxShadow: "0 10px 25px -5px rgba(91, 61, 245, 0.4)" }}
            whileTap={{ scale: 0.98 }}
            onClick={onAddClick}
            className="flex-1 flex items-center justify-center gap-3 px-6 py-4 bg-[#5B3DF5] text-white rounded-[24px] font-bold text-sm shadow-xl shadow-[#5B3DF5]/20 transition-all h-[64px]"
          >
            <div className="w-8 h-8 bg-white/20 rounded-xl flex items-center justify-center">
              <Plus size={18} strokeWidth={3} />
            </div>
            <span className="hidden sm:inline">Registrar</span> Gasto
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02, backgroundColor: "#059669", boxShadow: "0 10px 25px -5px rgba(16, 185, 129, 0.4)" }}
            whileTap={{ scale: 0.98 }}
            onClick={onIncomeClick}
            className="flex-1 flex items-center justify-center gap-3 px-6 py-4 bg-[#10B981] text-white rounded-[24px] font-bold text-sm shadow-xl shadow-[#10B981]/20 transition-all h-[64px]"
          >
            <div className="w-8 h-8 bg-white/20 rounded-xl flex items-center justify-center">
              <ArrowUpRight size={18} strokeWidth={3} />
            </div>
            <span className="hidden sm:inline">Nuevo</span> Ingreso
          </motion.button>
        </motion.div>
      </div>
    </div>
  );

  function handleTransactionClickInternal(t: Transaction) {
    onTransactionClick(t);
  }
}
