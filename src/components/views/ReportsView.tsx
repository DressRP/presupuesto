import { motion } from 'motion/react';
import { Transaction } from '../../types';
import * as Icons from 'lucide-react';

interface ReportsViewProps {
  transactions: Transaction[];
  onTransactionClick: (t: Transaction) => void;
  onBack: () => void;
}

export default function ReportsView({ transactions, onTransactionClick, onBack }: ReportsViewProps) {
  const expenses = transactions.filter(t => t.type === 'expense');
  const incomes = transactions.filter(t => t.type === 'income');

  const totalExpenses = expenses.reduce((acc, t) => acc + t.amount, 0);
  const totalIncomes = incomes.reduce((acc, t) => acc + t.amount, 0);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const TransactionTable = ({ title, data, type }: { title: string, data: Transaction[], type: 'expense' | 'income' }) => (
    <div className="bg-[#13273D]/40 rounded-[32px] border border-[#1C3A57] p-8 overflow-hidden">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          {type === 'expense' ? <Icons.ArrowDownCircle className="text-[#F43F5E]" /> : <Icons.ArrowUpCircle className="text-[#10B981]" />}
          {title}
        </h3>
        <span className="text-sm font-bold text-[#717684]">{data.length} registros</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#1C3A57]/50">
              <th className="pb-4 text-[10px] font-bold uppercase tracking-widest text-[#717684]">Fecha</th>
              <th className="pb-4 text-[10px] font-bold uppercase tracking-widest text-[#717684]">Descripción</th>
              <th className="pb-4 text-[10px] font-bold uppercase tracking-widest text-[#717684]">Categoría</th>
              <th className="pb-4 text-[10px] font-bold uppercase tracking-widest text-[#717684] text-right">Monto</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1C3A57]/30">
            {data.length > 0 ? (
              data.map((t) => (
                <tr 
                  key={t.id} 
                  onClick={() => onTransactionClick(t)}
                  className="group cursor-pointer hover:bg-white/5 transition-colors"
                >
                  <td className="py-4 text-sm text-[#717684] font-medium">
                    {new Date(t.date).toLocaleDateString('es-CO', { day: '2-digit', month: 'short' })}
                  </td>
                  <td className="py-4 text-sm font-bold text-white group-hover:text-[#2AC9C0] transition-colors">
                    {t.description}
                  </td>
                  <td className="py-4">
                    <span className="px-3 py-1 bg-[#1C3A57]/50 rounded-full text-[10px] font-bold text-white/80">
                      {t.category}
                    </span>
                  </td>
                  <td className={`py-4 text-sm font-bold text-right ${type === 'expense' ? 'text-[#F43F5E]' : 'text-[#10B981]'}`}>
                    {type === 'expense' ? '-' : '+'}{formatCurrency(t.amount)}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="py-12 text-center text-[#717684] text-sm italic">
                  No hay registros disponibles en este momento.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-10"
    >
      {/* Resumen de Reportes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-[#1C3A57]/40 to-[#0B1929] p-8 rounded-[32px] border border-[#1C3A57]">
          <p className="text-[10px] font-bold text-[#717684] uppercase tracking-[0.2em] mb-2">Total Ingresos Histórico</p>
          <p className="text-3xl font-bold text-[#10B981]">{formatCurrency(totalIncomes)}</p>
        </div>
        <div className="bg-gradient-to-br from-[#1C3A57]/40 to-[#0B1929] p-8 rounded-[32px] border border-[#1C3A57]">
          <p className="text-[10px] font-bold text-[#717684] uppercase tracking-[0.2em] mb-2">Total Gastos Histórico</p>
          <p className="text-3xl font-bold text-[#F43F5E]">{formatCurrency(totalExpenses)}</p>
        </div>
      </div>

      {/* Tablas de Histórico */}
      <div className="space-y-12">
        <TransactionTable title="Histórico de Gastos" data={expenses} type="expense" />
        <TransactionTable title="Histórico de Ingresos" data={incomes} type="income" />
      </div>

      <button 
        onClick={onBack}
        className="w-full py-4 bg-[#1C3A57] hover:bg-[#2D313D] text-white rounded-2xl font-bold transition-all flex items-center justify-center gap-2 group"
      >
        <Icons.ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
        Volver al Dashboard
      </button>
    </motion.div>
  );
}
