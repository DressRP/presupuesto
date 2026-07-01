import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { Transaction } from '../types';
import { formatCurrency } from '../data';

interface RecentMovementsProps {
  transactions: Transaction[];
  onTransactionClick?: (t: Transaction) => void;
  onViewAll?: () => void;
}

export default function RecentMovements({ transactions, onTransactionClick, onViewAll }: RecentMovementsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="bg-[#13273D] rounded-[24px] p-8 border border-[#1C3A57] h-full shadow-xl shadow-black/20"
    >
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-white">Últimos Movimientos</h3>
        <button 
          onClick={onViewAll}
          className="text-[10px] font-bold uppercase tracking-widest text-[#717684] px-3 py-1.5 rounded-lg border border-[#1C3A57] hover:bg-[#1C3A57] transition-colors"
        >
          Ver todos
        </button>
      </div>

      <div className="space-y-4">
        {transactions.map((transaction, index) => {
          const isIncome = transaction.type === 'income';
          const IconComponent = (Icons as any)[transaction.icon] || (isIncome ? Icons.DollarSign : Icons.HelpCircle);
          
          const categoryColors: Record<string, { bg: string, text: string, border: string }> = {
            'ALIMENTACIÓN': { bg: 'bg-orange-500/10', text: 'text-orange-500', border: 'border-l-orange-500' },
            'TRANSPORTE': { bg: 'bg-blue-500/10', text: 'text-blue-500', border: 'border-l-blue-500' },
            'SERVICIOS PÚBLICOS': { bg: 'bg-yellow-500/10', text: 'text-yellow-500', border: 'border-l-yellow-500' },
            'ENTRETENIMIENTO': { bg: 'bg-purple-500/10', text: 'text-purple-500', border: 'border-l-purple-500' },
            'ROPA Y COMPRAS': { bg: 'bg-pink-500/10', text: 'text-pink-500', border: 'border-l-pink-500' },
            'SALARIO': { bg: 'bg-emerald-500/10', text: 'text-emerald-500', border: 'border-l-emerald-500' },
            'TRABAJO INDEPENDIENTE': { bg: 'bg-emerald-500/10', text: 'text-emerald-500', border: 'border-l-emerald-500' },
            'NEGOCIO': { bg: 'bg-emerald-500/10', text: 'text-emerald-500', border: 'border-l-emerald-500' },
            'INVERSIONES': { bg: 'bg-emerald-500/10', text: 'text-emerald-500', border: 'border-l-emerald-500' },
            'REGALO': { bg: 'bg-emerald-500/10', text: 'text-emerald-500', border: 'border-l-emerald-500' },
            'BONIFICACIÓN': { bg: 'bg-emerald-500/10', text: 'text-emerald-500', border: 'border-l-emerald-500' },
            'REEMBOLSO': { bg: 'bg-emerald-500/10', text: 'text-emerald-500', border: 'border-l-emerald-500' },
          };
          const colors = isIncome 
            ? (categoryColors[transaction.category] || { bg: 'bg-emerald-500/10', text: 'text-emerald-500', border: 'border-l-emerald-500' })
            : (categoryColors[transaction.category] || { bg: 'bg-slate-500/10', text: 'text-slate-500', border: 'border-l-slate-500' });

          return (
            <motion.div
              key={transaction.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              onClick={() => onTransactionClick?.(transaction)}
              className={`flex items-center justify-between p-4 rounded-2xl bg-[#0B1929]/40 border border-[#1C3A57] border-l-4 ${colors.border} group hover:bg-[#0B1929]/60 transition-colors cursor-pointer`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${colors.bg} ${colors.text} shadow-inner`}>
                  <IconComponent size={20} strokeWidth={2.5} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white mb-0.5 group-hover:text-blue-400 transition-colors">{transaction.description}</h4>
                  <p className="text-[9px] font-bold text-[#717684] uppercase tracking-widest">
                    {transaction.category} • {isIncome ? 'INGRESO' : new Date(transaction.date).toLocaleDateString('es-CO', { day: 'numeric', month: 'short' }).toUpperCase()}
                  </p>
                </div>
              </div>
              <p className={`text-sm font-bold tabular-nums ${isIncome ? 'text-emerald-500' : 'text-white'}`}>
                {isIncome ? '+' : ''}{formatCurrency(transaction.amount).split(' ')[0]}
              </p>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
