import { motion } from 'motion/react';
import * as Icons from 'lucide-react';

interface NotificationsViewProps {
  onBack: () => void;
}

export default function NotificationsView({ onBack }: NotificationsViewProps) {
  const notifications = [
    {
      id: 1,
      title: 'Alerta de Arriendo',
      description: 'Tu pago de arriendo vence en 3 días (Julio 03).',
      time: 'Hace 2 horas',
      type: 'date',
      icon: <Icons.Calendar className="text-[#F43F5E]" />
    },
    {
      id: 2,
      title: 'Límite de Gastos',
      description: 'Has consumido el 85% de tu presupuesto mensual de Alimentos.',
      time: 'Hace 5 horas',
      type: 'alert',
      icon: <Icons.AlertTriangle className="text-[#F59E0B]" />
    },
    {
      id: 3,
      title: 'Saldo Crítico',
      description: 'Te queda menos del 15% de tus ingresos disponibles.',
      time: 'Ayer',
      type: 'finance',
      icon: <Icons.TrendingDown className="text-[#F43F5E]" />
    },
    {
      id: 4,
      title: 'Sync Bancaria',
      description: 'Nueva transacción detectada desde tu App Bancaria (Simulado).',
      time: 'Ayer',
      type: 'external',
      icon: <Icons.Smartphone className="text-[#2AC9C0]" />
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="space-y-8"
    >
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Notificaciones y Alertas</h2>
        <button 
          onClick={onBack}
          className="p-2 bg-[#1C3A57] rounded-xl text-white hover:bg-[#2AC9C0]/20 transition-colors"
        >
          <Icons.ArrowLeft size={20} />
        </button>
      </div>

      <div className="space-y-4">
        {notifications.map((n) => (
          <div key={n.id} className="bg-[#13273D]/40 p-6 rounded-[28px] border border-[#1C3A57] flex gap-4 items-start hover:border-[#2AC9C0]/30 transition-all">
            <div className="p-3 bg-[#1C3A57] rounded-2xl shrink-0">
              {n.icon}
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-bold text-white">{n.title}</h3>
                <span className="text-[10px] text-[#717684] font-medium">{n.time}</span>
              </div>
              <p className="text-sm text-[#717684] leading-relaxed">
                {n.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#10B981]/10 border border-[#10B981]/20 p-6 rounded-[28px]">
        <div className="flex gap-4 items-center">
          <div className="p-3 bg-[#10B981]/20 rounded-2xl text-[#10B981]">
            <Icons.CheckCircle2 size={24} />
          </div>
          <div>
            <h4 className="font-bold text-white text-sm">Tu salud financiera es buena</h4>
            <p className="text-xs text-[#717684]">Estás ahorrando un 12% más que el mes pasado.</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
