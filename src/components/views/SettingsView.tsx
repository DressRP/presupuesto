import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { useState } from 'react';

interface SettingsViewProps {
  onBack: () => void;
}

export default function SettingsView({ onBack }: SettingsViewProps) {
  const [spendingLimit, setSpendingLimit] = useState(2500000);
  const [userName, setUserName] = useState('Rubiano');
  
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-10 pb-20"
    >
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Ajustes</h2>
        <button 
          onClick={onBack}
          className="p-2 bg-[#1C3A57] rounded-xl text-white hover:bg-[#2AC9C0]/20 transition-colors"
        >
          <Icons.ArrowLeft size={20} />
        </button>
      </div>

      {/* Perfil de Usuario */}
      <section className="space-y-6">
        <h3 className="text-xs font-bold text-[#717684] uppercase tracking-widest">Perfil</h3>
        <div className="bg-[#13273D]/40 p-8 rounded-[32px] border border-[#1C3A57] flex flex-col md:flex-row items-center gap-8">
          <div className="relative group">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#2AC9C0] to-[#1C3A57] flex items-center justify-center text-white text-3xl font-bold border-4 border-[#0B1929]">
              {userName[0]}
            </div>
            <button className="absolute bottom-0 right-0 p-2 bg-[#2AC9C0] rounded-full text-[#0B1929] shadow-lg border-2 border-[#0B1929]">
              <Icons.Camera size={14} />
            </button>
          </div>
          <div className="flex-1 space-y-4 w-full">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-[#717684] uppercase tracking-widest ml-1">Nombre de Usuario</label>
              <input 
                type="text" 
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="w-full bg-[#1C3A57]/30 border border-[#1C3A57] rounded-2xl p-4 text-white font-bold outline-none focus:border-[#2AC9C0]/50"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-2 p-4 bg-[#1C3A57] hover:bg-[#2D313D] rounded-2xl text-white text-sm font-bold transition-all">
                <Icons.Lock size={16} /> Cambiar Clave
              </button>
              <button className="flex items-center justify-center gap-2 p-4 bg-[#F43F5E]/10 hover:bg-[#F43F5E]/20 rounded-2xl text-[#F43F5E] text-sm font-bold transition-all">
                <Icons.LogOut size={16} /> Cerrar Sesión
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Control de Gastos */}
      <section className="space-y-6">
        <h3 className="text-xs font-bold text-[#717684] uppercase tracking-widest">Límite Mensual</h3>
        <div className="bg-[#13273D]/40 p-8 rounded-[32px] border border-[#1C3A57] space-y-6">
          <div className="flex justify-between items-end">
            <div>
              <p className="text-3xl font-bold text-white">{formatCurrency(spendingLimit)}</p>
              <p className="text-xs text-[#717684] mt-1">Presupuesto total configurado para el mes.</p>
            </div>
            <div className="p-3 bg-[#2AC9C0]/10 rounded-2xl text-[#2AC9C0]">
              <Icons.ShieldCheck size={28} />
            </div>
          </div>
          <input 
            type="range" 
            min="0" 
            max="10000000" 
            step="100000"
            value={spendingLimit}
            onChange={(e) => setSpendingLimit(Number(e.target.value))}
            className="w-full h-2 bg-[#1C3A57] rounded-lg appearance-none cursor-pointer accent-[#2AC9C0]"
          />
        </div>
      </section>

      {/* Acceso a otros usuarios */}
      <section className="space-y-6">
        <div className="flex justify-between items-center">
          <h3 className="text-xs font-bold text-[#717684] uppercase tracking-widest">Usuarios con Acceso</h3>
          <button className="text-[10px] font-bold text-[#2AC9C0] hover:underline">+ Invitar Usuario</button>
        </div>
        <div className="bg-[#13273D]/40 rounded-[32px] border border-[#1C3A57] divide-y divide-[#1C3A57]/30">
          <div className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#1C3A57] flex items-center justify-center text-[#717684] font-bold">
                A
              </div>
              <div>
                <p className="text-sm font-bold text-white">Andrea Gómez</p>
                <p className="text-[10px] text-[#717684]">Editor - Acceso Total</p>
              </div>
            </div>
            <button className="text-[#F43F5E] hover:bg-[#F43F5E]/10 p-2 rounded-xl transition-all">
              <Icons.UserMinus size={18} />
            </button>
          </div>
          <div className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-4 text-white/40 italic">
              <div className="w-10 h-10 rounded-full border border-dashed border-[#1C3A57] flex items-center justify-center">
                <Icons.UserPlus size={16} />
              </div>
              <p className="text-xs">Sin más invitados...</p>
            </div>
          </div>
        </div>
      </section>

      {/* Seguridad Extra */}
      <div className="bg-[#1C3A57]/20 p-6 rounded-[28px] border border-[#1C3A57] border-dashed text-center">
        <p className="text-xs text-[#717684]">Tus datos están protegidos con encriptación de grado bancario (Simulado).</p>
      </div>
    </motion.div>
  );
}
