import { motion } from 'motion/react';
import { Wallet, Info } from 'lucide-react';
import { BudgetSummary } from '../types';
import { formatCurrency } from '../data';

interface SummaryCardProps {
  summary: BudgetSummary;
}

export default function SummaryCard({ summary }: SummaryCardProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Saldo Disponible */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-[#13273D] rounded-[24px] p-8 border border-[#1C3A57] relative overflow-hidden flex items-center justify-between shadow-xl shadow-black/20"
      >
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#717684]">Saldo Disponible</p>
            <Info size={12} className="text-[#717684]" />
          </div>
          <h2 className="text-4xl font-bold tracking-tight text-white mb-1">
            {formatCurrency(summary.availableBalance).split(' ')[0]}
          </h2>
          <p className="text-xs font-bold text-[#717684] tracking-[0.2em]">COP</p>
        </div>
        
        <div className="relative w-24 h-24 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="48"
              cy="48"
              r="40"
              stroke="currentColor"
              strokeWidth="6"
              fill="transparent"
              className="text-[#1C3A57]"
            />
            <motion.circle
              cx="48"
              cy="48"
              r="40"
              stroke="currentColor"
              strokeWidth="6"
              fill="transparent"
              strokeDasharray={251.2}
              initial={{ strokeDashoffset: 251.2 }}
              animate={{ strokeDashoffset: 251.2 * (1 - (summary.availableBalance / summary.monthlyBudget)) }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="text-[#2AC9C0]"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="p-3 bg-[#2AC9C0]/10 rounded-full text-[#2AC9C0]">
              <Wallet size={20} />
            </div>
          </div>
        </div>

        {/* Glow */}
        <div className="absolute -left-20 -top-20 w-64 h-64 bg-[#2AC9C0]/5 rounded-full blur-[100px] pointer-events-none" />
      </motion.div>

      {/* Presupuesto Total */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="bg-[#13273D] rounded-[24px] p-8 border border-[#1C3A57] flex flex-col justify-center border-l-4 border-l-[#1C3A57] shadow-xl shadow-black/20"
      >
        <div className="space-y-6">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#717684] mb-2">Presupuesto Total</p>
            <p className="text-2xl font-bold text-white tracking-tight">{formatCurrency(summary.monthlyBudget)}</p>
          </div>
          
          <div className="space-y-2">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#717684]">Consumo: {summary.percentSpent.toFixed(1)}%</p>
            <div className="bg-[#1C3A57] h-1.5 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${summary.percentSpent}%` }}
                transition={{ duration: 1.2, delay: 0.5 }}
                className="h-full rounded-full bg-linear-to-r from-[#5B3DF5] to-[#2AC9C0]"
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Gasto Total */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="bg-[#13273D] rounded-[24px] p-8 border border-[#1C3A57] flex items-center justify-between shadow-xl shadow-black/20"
      >
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#717684] mb-2">Gasto Total</p>
          <p className="text-2xl font-bold text-[#F43F5E] tracking-tight">{formatCurrency(summary.totalSpent)}</p>
        </div>

        <div className="relative w-20 h-20">
           <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="40"
              cy="40"
              r="34"
              stroke="currentColor"
              strokeWidth="4"
              fill="transparent"
              className="text-[#1C3A57]"
            />
            <motion.circle
              cx="40"
              cy="40"
              r="34"
              stroke="currentColor"
              strokeWidth="4"
              fill="transparent"
              strokeDasharray={213.6}
              initial={{ strokeDashoffset: 213.6 }}
              animate={{ strokeDashoffset: 213.6 * (1 - (100 - summary.percentSpent) / 100) }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="text-[#F43F5E]"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xs font-bold text-white">{(100 - summary.percentSpent).toFixed(1)}%</span>
          </div>
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap">
            <span className="text-[9px] font-bold uppercase tracking-widest text-[#717684]">Disponible</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
