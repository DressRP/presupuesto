import { motion } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { ChevronDown, MoreHorizontal, TrendingUp, Calendar, Zap } from 'lucide-react';
import { DailyExpense, BudgetSummary } from '../types';
import { formatCurrency } from '../data';

interface ExpensesChartProps {
  data: DailyExpense[];
  summary: BudgetSummary;
}

export default function ExpensesChart({ data, summary }: ExpensesChartProps) {
  // Fill in missing days for a better visualization
  const fullMonthData = Array.from({ length: 30 }, (_, i) => {
    const day = i + 1;
    const expense = data.find(d => d.day === day);
    return {
      day,
      amount: expense ? expense.amount : 0,
      label: `Día ${day}`
    };
  });

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="bg-[#13273D] rounded-[24px] p-8 border border-[#1C3A57] shadow-xl shadow-black/20"
    >
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-white">Histórico de Gastos Diarios</h3>
          <div className="flex items-center gap-4 mt-3">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#2AC9C0]"></div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#717684]">Promedio</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#F43F5E]"></div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#717684]">Alta Actividad</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 bg-[#1C3A57] px-3 py-1.5 rounded-xl border border-[#2D313D] text-[#717684] cursor-pointer hover:bg-[#2D313D] transition-colors">
            <Calendar size={14} />
            <span className="text-xs font-bold">Junio de 2026</span>
            <ChevronDown size={14} />
          </div>
          <div className="p-2 bg-[#1C3A57] rounded-xl border border-[#2D313D] text-[#717684] cursor-pointer hover:bg-[#2D313D] transition-colors">
            <MoreHorizontal size={16} />
          </div>
        </div>
      </div>
      
      <div className="h-[240px] w-full relative">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={fullMonthData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1C3A57" />
            <XAxis 
              dataKey="day" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#9499A8', fontSize: 10, fontWeight: 700 }}
              dy={15}
              interval={4} // Show every 5th day to keep it clean but visible
              tickFormatter={(day) => `Día ${day}`}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#717684', fontSize: 9, fontWeight: 700 }}
              tickFormatter={(value) => `${value / 1000}K`}
              width={35}
            />
            <Tooltip 
              cursor={{ fill: '#1C3A57', opacity: 0.4 }}
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const day = payload[0].payload.day;
                  const dateStr = `${day} de Junio, 2026`;
                  return (
                    <div className="bg-[#13273D] text-white p-4 rounded-2xl shadow-2xl border border-[#1C3A57] backdrop-blur-xl">
                      <p className="text-[10px] font-bold text-[#717684] mb-1.5 uppercase tracking-[0.2em]">{dateStr}</p>
                      <p className="text-lg font-bold text-[#2AC9C0]">{formatCurrency(payload[0].value as number)}</p>
                      <div className="mt-2 pt-2 border-t border-[#1C3A57]">
                        <p className="text-[9px] font-bold text-white/40 uppercase tracking-widest">Actividad Diaria</p>
                      </div>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Bar 
              dataKey="amount" 
              radius={[4, 4, 0, 0]}
              animationDuration={1500}
              barSize={14}
            >
              {fullMonthData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.amount > 250000 ? '#F43F5E' : '#2AC9C0'} 
                  fillOpacity={0.9}
                  className="hover:fill-opacity-100 transition-all cursor-pointer"
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-[#1C3A57]">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#2AC9C0]/10 rounded-lg text-[#2AC9C0]">
            <TrendingUp size={16} />
          </div>
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#717684] mb-0.5">Promedio Diario</p>
            <p className="text-sm font-bold text-white">{formatCurrency(summary.dailyAverage)}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2 bg-rose-500/10 rounded-lg text-rose-500">
            <Zap size={16} />
          </div>
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#717684] mb-0.5">Días Alta Actividad</p>
            <p className="text-sm font-bold text-white">{summary.highActivityDays} días</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-500">
            <TrendingUp size={16} className="rotate-45" />
          </div>
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#717684] mb-0.5">Mayor Gasto</p>
            <p className="text-sm font-bold text-white">{formatCurrency(summary.maxExpense)}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
