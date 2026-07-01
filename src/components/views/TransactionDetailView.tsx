import { useState } from 'react';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { Transaction } from '../../types';
import { formatCurrency } from '../../data';

interface TransactionDetailViewProps {
  transaction: Transaction | null;
  onBack: () => void;
  onDelete?: (id: string) => void;
}

export default function TransactionDetailView({ transaction, onBack, onDelete }: TransactionDetailViewProps) {
  if (!transaction) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center text-center p-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-4"
        >
          <div className="w-20 h-20 bg-[#13273D]/50 rounded-3xl flex items-center justify-center text-[#717684] mx-auto border border-[#1C3A57]/30">
            <Icons.MousePointer2 size={32} />
          </div>
          <p className="text-[#717684] font-medium max-w-[240px] mx-auto">
            Selecciona un gasto en Movimientos para ver el detalle
          </p>
        </motion.div>
      </div>
    );
  }

  const isIncome = transaction.type === 'income';
  const IconComponent = (Icons as any)[transaction.icon] || (isIncome ? Icons.DollarSign : Icons.HelpCircle);

  const categoryColors: Record<string, { bg: string, text: string, iconColor: string }> = {
    'ALIMENTACIÓN': { bg: 'bg-orange-500/10', text: 'text-orange-500', iconColor: 'text-orange-500' },
    'TRANSPORTE': { bg: 'bg-blue-500/10', text: 'text-blue-500', iconColor: 'text-blue-500' },
    'SERVICIOS PÚBLICOS': { bg: 'bg-yellow-500/10', text: 'text-yellow-500', iconColor: 'text-yellow-500' },
    'ENTRETENIMIENTO': { bg: 'bg-purple-500/10', text: 'text-purple-500', iconColor: 'text-purple-500' },
    'ROPA Y COMPRAS': { bg: 'bg-pink-500/10', text: 'text-pink-500', iconColor: 'text-pink-500' },
    'SALARIO': { bg: 'bg-emerald-500/10', text: 'text-emerald-500', iconColor: 'text-emerald-500' },
    'TRABAJO INDEPENDIENTE': { bg: 'bg-emerald-500/10', text: 'text-emerald-500', iconColor: 'text-emerald-500' },
    'NEGOCIO': { bg: 'bg-emerald-500/10', text: 'text-emerald-500', iconColor: 'text-emerald-500' },
    'INVERSIONES': { bg: 'bg-emerald-500/10', text: 'text-emerald-500', iconColor: 'text-emerald-500' },
    'REGALO': { bg: 'bg-emerald-500/10', text: 'text-emerald-500', iconColor: 'text-emerald-500' },
    'BONIFICACIÓN': { bg: 'bg-emerald-500/10', text: 'text-emerald-500', iconColor: 'text-emerald-500' },
    'REEMBOLSO': { bg: 'bg-emerald-500/10', text: 'text-emerald-500', iconColor: 'text-emerald-500' },
  };
  const colors = isIncome 
    ? (categoryColors[transaction.category] || { bg: 'bg-emerald-500/10', text: 'text-emerald-500', iconColor: 'text-emerald-500' })
    : (categoryColors[transaction.category] || { bg: 'bg-slate-500/10', text: 'text-slate-500', iconColor: 'text-slate-500' });

  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-2xl mx-auto"
    >
      <div className="flex items-center gap-4 mb-8">
        <button 
          onClick={onBack}
          className="p-3 bg-[#11131A] rounded-2xl border border-[#1F222C] text-[#717684] hover:text-white transition-all"
        >
          <Icons.ArrowLeft size={20} />
        </button>
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">{transaction.type === 'income' ? 'Detalle del Ingreso' : 'Detalle del Gasto'}</h2>
          <p className="text-[10px] font-bold text-[#717684] uppercase tracking-[0.2em] mt-1">{transaction.type === 'income' ? 'Suma al presupuesto' : 'Resta del presupuesto'}</p>
        </div>
      </div>

      <div className="bg-[#11131A] rounded-[32px] border border-[#1F222C] p-10 shadow-2xl shadow-black/40 overflow-hidden relative">
        {/* Glow effect */}
        <div className={`absolute -right-20 -top-20 w-64 h-64 ${colors.bg} rounded-full blur-[120px] pointer-events-none opacity-50`} />

        <div className="relative z-10 flex flex-col items-center text-center">
          <div className={`w-20 h-20 rounded-[24px] flex items-center justify-center ${colors.bg} ${colors.text} mb-6 shadow-xl`}>
            <IconComponent size={36} strokeWidth={2.5} />
          </div>
          
          <p className={`text-[10px] font-bold uppercase tracking-[0.3em] ${colors.text} mb-2`}>{transaction.category}</p>
          <h3 className="text-3xl font-bold text-white mb-2">{transaction.description}</h3>
          <p className={`text-5xl font-bold mb-10 tracking-tighter ${isIncome ? 'text-emerald-500' : 'text-white'}`}>
            {isIncome ? '+' : ''}{formatCurrency(transaction.amount)}
          </p>

          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            <div className="bg-[#0A0B10]/40 p-6 rounded-3xl border border-[#1F222C] text-left">
              <p className="text-[10px] font-bold text-[#717684] uppercase tracking-widest mb-1">Fecha</p>
              <p className="text-sm font-bold text-white">
                {new Date(transaction.date).toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
              </p>
            </div>
            {transaction.paymentMethod && (
              <div className="bg-[#0A0B10]/40 p-6 rounded-3xl border border-[#1F222C] text-left">
                <p className="text-[10px] font-bold text-[#717684] uppercase tracking-widest mb-1">Medio de Pago</p>
                <p className="text-sm font-bold text-white uppercase">{transaction.paymentMethod}</p>
              </div>
            )}
            <div className="bg-[#0A0B10]/40 p-6 rounded-3xl border border-[#1F222C] text-left">
              <p className="text-[10px] font-bold text-[#717684] uppercase tracking-widest mb-1">Tipo de Movimiento</p>
              <p className={`text-sm font-bold uppercase ${isIncome ? 'text-emerald-500' : 'text-rose-500'}`}>
                {isIncome ? 'Ingreso' : 'Gasto'}
              </p>
            </div>
            <div className="bg-[#0A0B10]/40 p-6 rounded-3xl border border-[#1F222C] text-left">
              <p className="text-[10px] font-bold text-[#717684] uppercase tracking-widest mb-1">ID Transacción</p>
              <p className="text-sm font-bold text-white uppercase">{transaction.id}</p>
            </div>
          </div>

          {transaction.items && transaction.items.length > 0 && (
            <div className="w-full bg-[#0A0B10]/40 rounded-3xl border border-[#1F222C] p-6 mb-10 text-left">
              <p className="text-[10px] font-bold text-[#717684] uppercase tracking-widest mb-4">Detalle de Compra</p>
              <div className="space-y-4">
                {transaction.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center pb-3 border-b border-[#1F222C] last:border-0 last:pb-0">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-white">{item.name}</span>
                      {item.quantity && <span className="text-[10px] text-[#717684]">Cantidad: {item.quantity}</span>}
                    </div>
                    <span className="text-sm font-bold text-[#2AC9C0]">{formatCurrency(item.price)}</span>
                  </div>
                ))}
              </div>
              {transaction.tax && (
                <div className="mt-6 pt-4 border-t border-[#1F222C] flex justify-between items-center">
                  <span className="text-sm font-bold text-[#717684]">Impuestos (IVA)</span>
                  <span className="text-sm font-bold text-white">{formatCurrency(transaction.tax)}</span>
                </div>
              )}
            </div>
          )}

          {transaction.tax && !transaction.items && (
            <div className="w-full bg-[#0A0B10]/40 p-6 rounded-3xl border border-[#1F222C] text-left mb-10">
              <p className="text-[10px] font-bold text-[#717684] uppercase tracking-widest mb-2">Impuestos Extraídos</p>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-white/80 italic">IVA / Otros impuestos</span>
                <span className="text-sm font-bold text-[#2AC9C0]">{formatCurrency(transaction.tax)}</span>
              </div>
            </div>
          )}

          {transaction.observations && (
            <div className="w-full bg-[#0A0B10]/40 p-6 rounded-3xl border border-[#1F222C] text-left mb-10">
              <p className="text-[10px] font-bold text-[#717684] uppercase tracking-widest mb-2">Observaciones</p>
              <p className="text-sm font-medium text-white/80 italic">"{transaction.observations}"</p>
            </div>
          )}

          <div className="w-full flex flex-col gap-4">
            {!isConfirmingDelete ? (
              <>
                <div className="flex gap-4">
                  <button 
                    className="flex-1 py-4 bg-[#1F222C] rounded-2xl font-bold text-white hover:bg-[#2D313D] transition-colors border border-[#2D313D] flex items-center justify-center gap-2"
                    onClick={() => {}}
                  >
                    <Icons.Edit3 size={18} />
                    {isIncome ? 'Editar Ingreso' : 'Editar Gasto'}
                  </button>
                  <button 
                    onClick={onBack}
                    className="flex-1 py-4 bg-blue-500 rounded-2xl font-bold text-white hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2"
                  >
                    Volver
                  </button>
                </div>
                
                {onDelete && (
                  <button 
                    onClick={() => setIsConfirmingDelete(true)}
                    className="w-full py-4 bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 rounded-2xl font-bold transition-all border border-rose-500/20 flex items-center justify-center gap-2"
                  >
                    <Icons.Trash2 size={18} />
                    Eliminar {isIncome ? 'Ingreso' : 'Gasto'}
                  </button>
                )}
              </>
            ) : (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full p-6 bg-rose-500/10 border border-rose-500/20 rounded-[24px] flex flex-col gap-4"
              >
                <div className="flex items-center gap-3 text-rose-500">
                  <Icons.AlertTriangle size={20} />
                  <p className="text-sm font-bold uppercase tracking-widest">¿Confirmas la eliminación?</p>
                </div>
                <div className="flex gap-4">
                  <button 
                    onClick={() => onDelete?.(transaction.id)}
                    className="flex-1 py-4 bg-rose-500 hover:bg-rose-600 text-white rounded-2xl font-bold transition-all shadow-lg shadow-rose-500/20"
                  >
                    Sí, eliminar
                  </button>
                  <button 
                    onClick={() => setIsConfirmingDelete(false)}
                    className="flex-1 py-4 bg-[#1F222C] text-white rounded-2xl font-bold transition-all border border-[#2D313D]"
                  >
                    Cancelar
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
