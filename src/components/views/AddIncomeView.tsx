import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Check, AlertCircle, DollarSign, Wallet, Briefcase, TrendingUp, Gift, RefreshCcw, MoreHorizontal, Calendar, CreditCard, Landmark } from 'lucide-react';
import { Transaction } from '../../types';

interface AddIncomeViewProps {
  onSave: (t: Omit<Transaction, 'id'>) => void;
  onBack: () => void;
}

const CATEGORIES = [
  { name: 'SALARIO', icon: 'Landmark', iconEl: Landmark },
  { name: 'TRABAJO INDEPENDIENTE', icon: 'Briefcase', iconEl: Briefcase },
  { name: 'NEGOCIO', icon: 'TrendingUp', iconEl: TrendingUp },
  { name: 'INVERSIONES', icon: 'DollarSign', iconEl: DollarSign },
  { name: 'REGALO', icon: 'Gift', iconEl: Gift },
  { name: 'BONIFICACIÓN', icon: 'TrendingUp', iconEl: TrendingUp },
  { name: 'REEMBOLSO', icon: 'RefreshCcw', iconEl: RefreshCcw },
  { name: 'OTRO', icon: 'MoreHorizontal', iconEl: MoreHorizontal },
];

const METHODS = [
  { name: 'EFECTIVO', icon: 'Wallet' },
  { name: 'CUENTA BANCARIA', icon: 'Landmark' },
  { name: 'NEQUI', icon: 'Smartphone' },
  { name: 'DAVIPLATA', icon: 'Smartphone' },
  { name: 'TARJETA', icon: 'CreditCard' },
  { name: 'OTRO', icon: 'MoreHorizontal' },
];

export default function AddIncomeView({ onSave, onBack }: AddIncomeViewProps) {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0].name);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [method, setMethod] = useState(METHODS[0].name);
  const [observations, setObservations] = useState('');
  const [error, setError] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSave = () => {
    const numAmount = Number(amount.replace(/\D/g, ''));
    
    if (!amount || isNaN(numAmount) || numAmount <= 0) {
      setError('Por favor ingresa un monto válido mayor a cero');
      return;
    }
    if (!description) {
      setError('Por favor ingresa una descripción');
      return;
    }
    if (!category) {
      setError('Por favor selecciona una categoría');
      return;
    }

    setShowSuccess(true);
    
    // Auto-save after showing success message
    setTimeout(() => {
      onSave({
        amount: numAmount,
        description,
        category,
        date,
        icon: CATEGORIES.find(c => c.name === category)?.icon || 'DollarSign',
        type: 'income',
        paymentMethod: method,
        observations: observations,
      });
    }, 1500);
  };

  const formatCOP = (val: string) => {
    const clean = val.replace(/\D/g, '');
    if (!clean) return '';
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(Number(clean));
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    const clean = val.replace(/\D/g, '');
    setAmount(clean);
    setError('');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto pb-12"
    >
      <div className="flex items-center gap-4 mb-8">
        <button 
          onClick={onBack}
          className="p-3 bg-[#11131A] rounded-2xl border border-[#1F222C] text-[#717684] hover:text-white transition-all shadow-lg"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Registrar Nuevo Ingreso</h2>
          <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-[0.2em]">Suma al presupuesto disponible</p>
        </div>
      </div>

      <div className="bg-[#11131A] rounded-[32px] border border-[#1F222C] p-8 shadow-2xl shadow-black/40 relative overflow-hidden">
        {/* Decorative background glow */}
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-[#5B3DF5]/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="space-y-8 relative z-10">
          {/* Amount Input */}
          <div className="space-y-3">
            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#717684] flex items-center gap-2">
              <DollarSign size={14} className="text-[#5B3DF5]" />
              Valor del ingreso (COP)
            </label>
            <div className="relative group">
              <input 
                type="text"
                value={formatCOP(amount)}
                onChange={handleAmountChange}
                placeholder="$ 0"
                className="w-full bg-[#0A0B10]/40 border border-[#1F222C] rounded-[24px] py-6 px-8 text-4xl font-bold text-white focus:outline-none focus:border-[#5B3DF5] transition-all placeholder:text-[#1F222C] group-hover:border-[#2D313D] shadow-inner"
              />
              <div className="absolute right-6 top-1/2 -translate-y-1/2 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                <span className="text-[10px] font-bold text-[#717684] uppercase tracking-widest">Activo</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Description Input */}
            <div className="space-y-3">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#717684] flex items-center gap-2">
                <Briefcase size={14} className="text-[#5B3DF5]" />
                Descripción
              </label>
              <input 
                type="text"
                value={description}
                onChange={(e) => {
                  setDescription(e.target.value);
                  setError('');
                }}
                placeholder="Ej: Salario, Freelance..."
                className="w-full bg-[#0A0B10]/40 border border-[#1F222C] rounded-2xl py-4 px-6 text-base font-bold text-white focus:outline-none focus:border-[#5B3DF5] transition-all placeholder:text-[#1F222C] hover:border-[#2D313D]"
              />
            </div>

            {/* Date Input */}
            <div className="space-y-3">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#717684] flex items-center gap-2">
                <Calendar size={14} className="text-[#5B3DF5]" />
                Fecha del ingreso
              </label>
              <input 
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-[#0A0B10]/40 border border-[#1F222C] rounded-2xl py-4 px-6 text-base font-bold text-white focus:outline-none focus:border-[#5B3DF5] transition-all hover:border-[#2D313D] [color-scheme:dark]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Category Dropdown */}
            <div className="space-y-3">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#717684] flex items-center gap-2">
                <TrendingUp size={14} className="text-[#5B3DF5]" />
                Categoría
              </label>
              <div className="relative">
                <select 
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-[#0A0B10]/40 border border-[#1F222C] rounded-2xl py-4 px-6 text-base font-bold text-white focus:outline-none focus:border-[#5B3DF5] transition-all hover:border-[#2D313D] appearance-none cursor-pointer"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat.name} value={cat.name} className="bg-[#11131A]">{cat.name}</option>
                  ))}
                </select>
                <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-[#717684]">
                  <TrendingUp size={18} />
                </div>
              </div>
            </div>

            {/* Payment Method Dropdown */}
            <div className="space-y-3">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#717684] flex items-center gap-2">
                <CreditCard size={14} className="text-[#5B3DF5]" />
                Medio de pago
              </label>
              <div className="relative">
                <select 
                  value={method}
                  onChange={(e) => setMethod(e.target.value)}
                  className="w-full bg-[#0A0B10]/40 border border-[#1F222C] rounded-2xl py-4 px-6 text-base font-bold text-white focus:outline-none focus:border-[#5B3DF5] transition-all hover:border-[#2D313D] appearance-none cursor-pointer"
                >
                  {METHODS.map((m) => (
                    <option key={m.name} value={m.name} className="bg-[#11131A]">{m.name}</option>
                  ))}
                </select>
                <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-[#717684]">
                  <CreditCard size={18} />
                </div>
              </div>
            </div>
          </div>

          {/* Observations */}
          <div className="space-y-3">
            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#717684] flex items-center gap-2">
              <MoreHorizontal size={14} className="text-[#5B3DF5]" />
              Observaciones (Opcional)
            </label>
            <textarea 
              value={observations}
              onChange={(e) => setObservations(e.target.value)}
              placeholder="Detalles adicionales..."
              rows={3}
              className="w-full bg-[#0A0B10]/40 border border-[#1F222C] rounded-2xl py-4 px-6 text-base font-bold text-white focus:outline-none focus:border-[#5B3DF5] transition-all placeholder:text-[#1F222C] hover:border-[#2D313D] resize-none"
            />
          </div>

          {/* Error Message */}
          <AnimatePresence>
            {error && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="flex items-center gap-3 text-rose-500 bg-rose-500/10 p-5 rounded-2xl border border-rose-500/20"
              >
                <AlertCircle size={20} />
                <p className="text-xs font-bold uppercase tracking-widest">{error}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Success Message */}
          <AnimatePresence>
            {showSuccess && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center justify-center gap-3 text-emerald-500 bg-emerald-500/10 p-5 rounded-2xl border border-emerald-500/20"
              >
                <Check size={24} strokeWidth={3} />
                <p className="text-sm font-bold uppercase tracking-[0.2em]">Ingreso registrado correctamente.</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSave}
              disabled={showSuccess}
              className="flex-1 py-5 bg-[#5B3DF5] rounded-[24px] font-bold text-lg text-white hover:bg-[#4a2fd9] transition-all shadow-xl shadow-[#5B3DF5]/30 flex items-center justify-center gap-3 disabled:opacity-50"
            >
              <Check size={24} strokeWidth={3} />
              Guardar ingreso
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onBack}
              disabled={showSuccess}
              className="flex-1 py-5 bg-[#1F222C] rounded-[24px] font-bold text-lg text-[#717684] hover:text-white hover:bg-[#2D313D] transition-all border border-[#2D313D] flex items-center justify-center gap-3 disabled:opacity-50"
            >
              Cancelar
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
