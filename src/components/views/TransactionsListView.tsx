import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { Transaction } from '../../types';
import { formatCurrency } from '../../data';

interface TransactionsListViewProps {
  transactions: Transaction[];
  onTransactionClick: (t: Transaction) => void;
  onBack: () => void;
}

export default function TransactionsListView({ transactions, onTransactionClick, onBack }: TransactionsListViewProps) {
  // Sort transactions by date descending
  const sortedTransactions = [...transactions].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
        onClick={onBack}
      />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-3xl bg-[#13273D] rounded-[32px] border border-[#1C3A57] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        <div className="p-8 border-b border-[#1C3A57] flex items-center justify-between bg-[#13273D]/80 backdrop-blur-xl sticky top-0 z-10">
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight">Historial de Movimientos</h2>
            <p className="text-xs font-bold text-[#717684] uppercase tracking-[0.2em] mt-1">Todos tus gastos de Junio</p>
          </div>
          <button 
            onClick={onBack}
            className="p-3 bg-[#1C3A57] rounded-2xl text-[#717684] hover:text-white transition-colors border border-[#2D313D]"
          >
            <Icons.X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-8">
          {sortedTransactions.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-6 py-12">
              <div className="w-20 h-20 bg-[#1C3A57]/40 rounded-3xl flex items-center justify-center text-[#717684]">
                <Icons.ListX size={40} />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-white">Tus gastos van a vivir aquí</h3>
                <p className="text-[#717684] text-sm max-w-[280px] mx-auto">
                  cada vez que pagues algo, lo registras y aparece en esta lista
                </p>
              </div>
              <button 
                onClick={() => { onBack(); window.dispatchEvent(new CustomEvent('open-add-expense')); }}
                className="px-8 py-3 bg-[#5B3DF5] hover:bg-[#4a2fd9] text-white rounded-2xl font-bold transition-all shadow-lg shadow-[#5B3DF5]/20"
              >
                Registrar gasto
              </button>
            </div>
          ) : (
            <div className="bg-[#0B1929]/40 rounded-[24px] border border-[#1C3A57] overflow-hidden divide-y divide-[#1C3A57]">
            {sortedTransactions.map((transaction, index) => {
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
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.03 }}
                  onClick={() => onTransactionClick(transaction)}
                  className={`flex items-center justify-between p-6 hover:bg-[#1C3A57]/60 transition-all cursor-pointer border-l-4 ${colors.border} group`}
                >
                  <div className="flex items-center gap-6">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${colors.bg} ${colors.text} shadow-inner`}>
                      <IconComponent size={20} strokeWidth={2.5} />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-white mb-0.5 group-hover:text-[#2AC9C0] transition-colors">{transaction.description}</h4>
                      <p className="text-[10px] font-bold text-[#717684] uppercase tracking-widest">
                        {transaction.category} • {isIncome ? 'INGRESO' : new Date(transaction.date).toLocaleDateString('es-CO', { day: 'numeric', month: 'short' }).toUpperCase()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right flex items-center gap-4">
                    <div>
                      <p className={`text-lg font-bold tabular-nums ${isIncome ? 'text-emerald-500' : 'text-white'}`}>
                        {isIncome ? '+' : ''}{formatCurrency(transaction.amount)}
                      </p>
                      <Icons.ChevronRight size={16} className="text-[#1C3A57] group-hover:text-[#2AC9C0] ml-auto mt-1 transition-colors" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
          )}
        </div>

        <div className="p-8 border-t border-[#1C3A57] bg-[#13273D]/80 backdrop-blur-xl flex justify-center">
          <p className="text-[10px] font-bold text-[#717684] uppercase tracking-[0.3em]">Fin del historial</p>
        </div>
      </motion.div>
    </div>
  );
}
