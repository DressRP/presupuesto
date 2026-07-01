import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as Icons from 'lucide-react';
import { View } from '../types';

interface SidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
  onOpenAssistant: () => void;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
  { id: 'transactions', label: 'Movimientos', icon: 'History' },
  { id: 'reports', label: 'Reportes', icon: 'BarChart3' },
  { id: 'categories', label: 'Categorías', icon: 'Tag' },
  { id: 'notifications', label: 'Notificaciones', icon: 'Bell' },
  { id: 'settings', label: 'Configuración', icon: 'Settings' },
] as const;

export function Sidebar({ currentView, onViewChange, isCollapsed, setIsCollapsed, isMobileOpen, setIsMobileOpen, onOpenAssistant }: SidebarProps) {
  const [isHovered, setIsHovered] = React.useState(false);
  const effectiveCollapsed = isCollapsed && !isHovered;

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] lg:hidden"
          />
        )}
      </AnimatePresence>

      <motion.aside
        initial={false}
        onMouseEnter={() => isCollapsed && setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        animate={{ 
          width: effectiveCollapsed ? 80 : 280,
          backgroundColor: effectiveCollapsed ? 'rgba(19, 39, 61, 0.2)' : 'rgba(19, 39, 61, 0.6)',
          x: isMobileOpen ? 0 : (window.innerWidth < 1024 ? -280 : 0)
        }}
        className={`fixed lg:relative h-screen backdrop-blur-3xl border-r border-[#1C3A57]/30 flex flex-col transition-all duration-300 z-[70] overflow-hidden shadow-2xl shadow-black/50`}
      >
      {/* Logo Section */}
      <div className={`p-6 flex items-center ${effectiveCollapsed ? 'justify-center' : 'gap-4'}`}>
        <div className="min-w-10 w-10 h-10 bg-linear-to-br from-[#2AC9C0] to-[#1E5A9E] rounded-xl flex items-center justify-center shadow-lg shadow-[#2AC9C0]/20 shrink-0">
          <Icons.TrendingUp size={20} className="text-white" strokeWidth={3} />
        </div>
        {!effectiveCollapsed && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col overflow-hidden"
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#2AC9C0] whitespace-nowrap">Finanzas</span>
            <span className="text-sm font-bold text-white tracking-tight whitespace-nowrap">SmartFlow</span>
          </motion.div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-6 space-y-2">
        {/* Assistant Quick Access */}
        <button
          onClick={onOpenAssistant}
          className={`w-full flex items-center p-3.5 rounded-2xl transition-all relative group mb-4 ${
            effectiveCollapsed ? 'justify-center' : 'gap-4'
          } bg-linear-to-br from-[#2AC9C0]/20 to-[#1E5A9E]/20 text-white border border-[#2AC9C0]/30 hover:border-[#2AC9C0]`}
        >
          <div className="relative shrink-0 text-[#2AC9C0]">
            <Icons.Sparkles size={22} strokeWidth={2.5} />
          </div>
          {!effectiveCollapsed && (
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="font-bold text-sm whitespace-nowrap"
            >
              Asistente IA
            </motion.span>
          )}
        </button>

        <div className="h-px bg-[#1C3A57]/30 my-4" />

        {menuItems.map((item) => {
          const Icon = (Icons as any)[item.icon];
          const isActive = currentView === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id as View)}
              className={`w-full flex items-center p-3.5 rounded-2xl transition-all relative group ${
                effectiveCollapsed ? 'justify-center' : 'gap-4'
              } ${
                isActive 
                  ? 'bg-[#2AC9C0]/10 text-[#2AC9C0]' 
                  : 'text-[#717684] hover:bg-[#1C3A57]/40 hover:text-white'
              }`}
            >
              <div className={`relative shrink-0 ${isActive ? 'text-[#2AC9C0]' : 'group-hover:text-white'}`}>
                <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
              </div>
              
              {!effectiveCollapsed && (
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="font-bold text-sm whitespace-nowrap"
                >
                  {item.label}
                </motion.span>
              )}

              {isActive && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute left-0 w-1 h-8 bg-[#2AC9C0] rounded-r-full"
                />
              )}
            </button>
          );
        })}
      </nav>

      {/* Collapse Toggle */}
      <div className="p-3 border-t border-[#1C3A57]/20">
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className={`w-full flex items-center p-3.5 rounded-2xl text-[#717684] hover:bg-[#1C3A57]/40 hover:text-white transition-all group ${
            effectiveCollapsed ? 'justify-center' : 'gap-4'
          }`}
        >
          <div className="transition-transform duration-300 group-hover:scale-110 shrink-0">
            {isCollapsed ? <Icons.Maximize2 size={20} /> : <Icons.Minimize2 size={20} />}
          </div>
          {!effectiveCollapsed && <span className="font-bold text-sm whitespace-nowrap">Minimizar</span>}
        </button>
      </div>

      {/* Profile/Footer */}
      <div className="p-4">
        <div className={`flex items-center p-2 rounded-2xl bg-[#0B1929]/40 border border-[#1C3A57]/30 ${effectiveCollapsed ? 'justify-center' : 'gap-4'}`}>
          <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 border-2 border-[#1C3A57]/50">
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop" 
              alt="User" 
              className="w-full h-full object-cover"
            />
          </div>
          {!effectiveCollapsed && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col min-w-0"
            >
              <span className="text-xs font-bold text-white truncate whitespace-nowrap">Andrés Rubiano</span>
              <span className="text-[10px] text-[#717684] truncate whitespace-nowrap">Plan Premium</span>
            </motion.div>
          )}
        </div>
      </div>
    </motion.aside>
    </>
  );
}
