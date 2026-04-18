import { ShoppingCart, LogIn, Menu, Search, Package, LayoutDashboard } from 'lucide-react';
import { View } from '../types';

interface NavbarProps {
  currentView: View;
  setView: (view: View) => void;
  cartCount: number;
}

export default function Navbar({ currentView, setView, cartCount }: NavbarProps) {
  const isLightMode = currentView === 'shop' || currentView === 'custom-order'; 

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b h-20 transition-all duration-300 ${
      isLightMode 
        ? 'bg-white/70 border-zinc-100' 
        : 'bg-[#0A0A0A]/80 border-white/10'
    }`}>
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        <div className="flex items-center gap-12">
          <button 
            onClick={() => setView('shop')}
            className={`text-2xl font-display tracking-widest uppercase italic transition-colors ${
              isLightMode ? 'text-zinc-900' : 'text-white'
            }`}
          >
            M&E <span className="text-editorial-accent">CALZADOS</span>
          </button>
          
          <div className="hidden md:flex items-center gap-8">
            {[
              { id: 'shop', label: 'Catálogo' },
              { id: 'tracking', label: 'Rastreo' },
              { id: 'custom-order', label: 'Solicitud' },
              { id: 'settings', label: 'Config' },
              { id: 'admin', label: 'Panel' }
            ].map(item => (
              <button 
                key={item.id}
                onClick={() => setView(item.id as View)}
                className={`text-[10px] font-bold uppercase tracking-[0.2em] transition-colors ${
                  currentView === item.id 
                    ? 'text-editorial-accent' 
                    : (isLightMode ? 'text-zinc-500 hover:text-black' : 'text-zinc-500 hover:text-white')
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-6">
          <button className={`transition-colors ${isLightMode ? 'text-zinc-500 hover:text-black' : 'text-zinc-500 hover:text-white'}`}>
            <Search className="w-4 h-4" />
          </button>
          <button 
            onClick={() => setView('checkout')}
            className={`transition-colors relative ${isLightMode ? 'text-zinc-500 hover:text-black' : 'text-zinc-500 hover:text-white'}`}
          >
            <ShoppingCart className="w-4 h-4" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-editorial-accent text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}
