import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Check, AlertCircle, ShoppingCart, Bus, Zap, Film, ShoppingBag } from 'lucide-react';
import { Transaction } from '../../types';

interface AddTransactionViewProps {
  onSave: (t: Omit<Transaction, 'id'>) => void;
  onBack: () => void;
}

const CATEGORIES = [
  { name: 'ALIMENTACIÓN', icon: 'UtensilsCrossed', iconEl: ShoppingCart, color: 'text-orange-500', bg: 'bg-orange-500/10' },
  { name: 'TRANSPORTE', icon: 'Bus', iconEl: Bus, color: 'text-blue-500', bg: 'bg-blue-500/10' },
  { name: 'SERVICIOS PÚBLICOS', icon: 'Zap', iconEl: Zap, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
  { name: 'ENTRETENIMIENTO', icon: 'Film', iconEl: Film, color: 'text-purple-500', bg: 'bg-purple-500/10' },
  { name: 'ROPA Y COMPRAS', icon: 'ShoppingBag', iconEl: ShoppingBag, color: 'text-pink-500', bg: 'bg-pink-500/10' },
];

export default function AddTransactionView({ onSave, onBack }: AddTransactionViewProps) {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [error, setError] = useState('');

  const handleSave = () => {
    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
      setError('Por favor ingresa un monto válido');
      return;
    }
    if (!description) {
      setError('Por favor ingresa una descripción');
      return;
    }

    onSave({
      amount: Number(amount),
      description,
      category: category.name,
      icon: category.icon,
      date: new Date().toISOString().split('T')[0],
      type: 'expense',
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-xl mx-auto"
    >
      <div className="flex items-center gap-4 mb-8">
        <button 
          onClick={onBack}
          className="p-3 bg-[#11131A] rounded-2xl border border-[#1F222C] text-[#717684] hover:text-white transition-all"
        >
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-2xl font-bold text-white tracking-tight">Nuevo Gasto</h2>
      </div>

      <div className="bg-[#11131A] rounded-[32px] border border-[#1F222C] p-8 shadow-2xl shadow-black/40">
        <div className="space-y-8">
          {/* Amount Input */}
          <div>
            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#717684] mb-3 block">Monto (COP)</label>
            <div className="relative">
              <span className="absolute left-6 top-1/2 -translate-y-1/2 text-2xl font-bold text-[#717684]">$</span>
              <input 
                type="number"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value);
                  setError('');
                }}
                placeholder="0"
                className="w-full bg-[#0A0B10]/40 border border-[#1F222C] rounded-[24px] py-6 pl-12 pr-6 text-3xl font-bold text-white focus:outline-none focus:border-blue-500 transition-colors placeholder:text-[#1F222C]"
              />
            </div>
          </div>

          {/* Description Input */}
          <div>
            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#717684] mb-3 block">Descripción</label>
            <input 
              type="text"
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                setError('');
              }}
              placeholder="Ej: Café, Supermercado..."
              className="w-full bg-[#0A0B10]/40 border border-[#1F222C] rounded-2xl py-4 px-6 text-base font-bold text-white focus:outline-none focus:border-blue-500 transition-colors placeholder:text-[#1F222C]"
            />
          </div>

          {/* Category Selection */}
          <div>
            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#717684] mb-3 block">Categoría</label>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.name}
                  onClick={() => setCategory(cat)}
                  className={`flex flex-col items-center gap-2 p-3 rounded-2xl border transition-all ${
                    category.name === cat.name 
                      ? `bg-blue-500/10 border-blue-500 text-blue-500` 
                      : 'bg-[#0A0B10]/40 border-[#1F222C] text-[#717684] hover:border-[#2D313D]'
                  }`}
                >
                  <cat.iconEl size={20} />
                  <span className="text-[8px] font-bold uppercase tracking-widest text-center leading-tight">{cat.name.split(' ')[0]}</span>
                </button>
              ))}
            </div>
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2 text-rose-500 bg-rose-500/10 p-4 rounded-xl border border-rose-500/20"
            >
              <AlertCircle size={18} />
              <p className="text-xs font-bold uppercase tracking-widest">{error}</p>
            </motion.div>
          )}

          <button 
            onClick={handleSave}
            className="w-full py-5 bg-blue-500 rounded-[24px] font-bold text-lg text-white hover:bg-blue-600 transition-all shadow-xl shadow-blue-500/20 flex items-center justify-center gap-2 mt-4"
          >
            <Check size={24} strokeWidth={3} />
            Guardar Gasto
          </button>
        </div>
      </div>
    </motion.div>
  );
}
