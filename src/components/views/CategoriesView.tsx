import { motion } from 'motion/react';
import { Transaction } from '../../types';
import * as Icons from 'lucide-react';
import { useMemo } from 'react';

interface CategoriesViewProps {
  transactions: Transaction[];
  onBack: () => void;
}

export default function CategoriesView({ transactions, onBack }: CategoriesViewProps) {
  const categoryStats = useMemo(() => {
    const stats = new Map<string, { total: number; count: number; type: string }>();
    
    transactions.forEach(t => {
      const current = stats.get(t.category) || { total: 0, count: 0, type: t.type };
      stats.set(t.category, {
        total: current.total + t.amount,
        count: current.count + 1,
        type: t.type
      });
    });
    
    return Array.from(stats.entries()).sort((a, b) => b[1].total - a[1].total);
  }, [transactions]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getCategoryIcon = (name: string) => {
    const n = name.toLowerCase();
    if (n.includes('alimento') || n.includes('comida') || n.includes('mercado')) return <Icons.UtensilsCrossed size={24} />;
    if (n.includes('ropa') || n.includes('vestuario') || n.includes('shopping')) return <Icons.Shirt size={24} />;
    if (n.includes('mascota') || n.includes('perro') || n.includes('gato')) return <Icons.Dog size={24} />;
    if (n.includes('servicio') || n.includes('publico') || n.includes('luz') || n.includes('agua') || n.includes('gas')) return <Icons.Zap size={24} />;
    if (n.includes('arriendo') || n.includes('renta') || n.includes('vivienda')) return <Icons.Home size={24} />;
    if (n.includes('transporte') || n.includes('uber') || n.includes('taxi') || n.includes('bus')) return <Icons.Car size={24} />;
    if (n.includes('salud') || n.includes('medico') || n.includes('farmacia')) return <Icons.HeartPulse size={24} />;
    if (n.includes('entretenimiento') || n.includes('cine') || n.includes('ocio')) return <Icons.Gamepad2 size={24} />;
    if (n.includes('educacion') || n.includes('curso') || n.includes('universidad')) return <Icons.GraduationCap size={24} />;
    return <Icons.Tag size={24} />;
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-8"
    >
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Análisis por Categorías</h2>
        <button 
          onClick={onBack}
          className="p-2 bg-[#1C3A57] rounded-xl text-white hover:bg-[#2AC9C0]/20 transition-colors"
        >
          <Icons.ArrowLeft size={20} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categoryStats.length > 0 ? (
          categoryStats.map(([name, stat]) => (
            <div key={name} className="bg-[#13273D]/40 p-6 rounded-[28px] border border-[#1C3A57] hover:border-[#2AC9C0]/50 transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-[#1C3A57] rounded-2xl text-[#2AC9C0] group-hover:bg-[#2AC9C0] group-hover:text-[#0B1929] transition-all">
                  {getCategoryIcon(name)}
                </div>
                <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded-md ${stat.type === 'expense' ? 'bg-[#F43F5E]/10 text-[#F43F5E]' : 'bg-[#10B981]/10 text-[#10B981]'}`}>
                  {stat.type === 'expense' ? 'Gasto' : 'Ingreso'}
                </span>
              </div>
              <h3 className="text-lg font-bold text-white mb-1">{name}</h3>
              <p className="text-2xl font-bold text-[#2AC9C0] mb-4">{formatCurrency(stat.total)}</p>
              <div className="flex items-center gap-2 text-[#717684] text-xs font-medium">
                <Icons.Layers size={14} />
                <span>{stat.count} transacciones</span>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-20 text-center space-y-4">
             <div className="w-16 h-16 bg-[#1C3A57] rounded-full flex items-center justify-center mx-auto text-[#717684]">
               <Icons.Inbox size={32} />
             </div>
             <p className="text-[#717684]">No hay categorías registradas aún.</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
