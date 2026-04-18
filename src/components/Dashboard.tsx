import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area
} from 'recharts';
import { salesData, mockOrders, products } from '../data';
import { TrendingUp, Users, Package, DollarSign, ArrowUpRight } from 'lucide-react';
import { formatCurrency } from '../lib/utils';

export default function Dashboard() {
  const stats = [
    { label: 'Ventas del Mes', value: formatCurrency(24500), change: '+12.5%', icon: DollarSign },
    { label: 'Pedidos Hoy', value: '18', change: '+5.2%', icon: Package },
    { label: 'Nuevos Mayoristas', value: '4', change: '+2', icon: Users },
    { label: 'Artículos en Stock', value: '254', change: '-12', icon: TrendingUp },
  ];

  return (
    <div className="min-h-screen bg-editorial-bg pt-32 pb-24 px-6 font-sans uppercase">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <span className="section-title">Data Intelligence</span>
          <h2 className="text-5xl md:text-8xl font-display text-white uppercase italic tracking-tighter mb-4 leading-none">
            Panel de <br /><span className="text-editorial-accent">Rendimiento</span>
          </h2>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-editorial-panel border border-white/5 p-8 flex flex-col gap-6 rounded">
              <div className="flex justify-between items-start">
                <div className="w-12 h-12 bg-editorial-accent/10 border border-editorial-accent/20 flex items-center justify-center text-editorial-accent">
                  <stat.icon className="w-5 h-5" />
                </div>
                <span className={`text-[10px] font-bold px-3 py-1 rounded-full ${stat.change.startsWith('+') ? 'bg-green-600/10 text-green-500' : 'bg-red-600/10 text-red-500'}`}>
                  {stat.change}
                </span>
              </div>
              <div>
                <span className="section-title mb-1">{stat.label}</span>
                <h3 className="text-3xl font-display text-white italic">{stat.value}</h3>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Chart */}
          <div className="lg:col-span-2 bg-editorial-panel border border-white/5 p-10 rounded">
            <h3 className="text-[11px] font-bold text-white uppercase tracking-[0.3em] mb-12 flex items-center gap-3">
              <ArrowUpRight className="w-4 h-4 text-editorial-accent" />
              Progresión de Ingresos
            </h3>
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={salesData}>
                  <defs>
                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FF5A00" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#FF5A00" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#222" />
                  <XAxis 
                    dataKey="month" 
                    stroke="#444" 
                    fontSize={10} 
                    fontWeight="bold" 
                    tickFormatter={(val) => val.toUpperCase()} 
                  />
                  <YAxis stroke="#444" fontSize={10} fontWeight="bold" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#111', border: '1px solid #333', borderRadius: '4px' }}
                    labelStyle={{ color: '#aaa', textTransform: 'uppercase', fontSize: '10px', fontWeight: '900' }}
                  />
                  <Area type="monotone" dataKey="sales" stroke="#FF5A00" fillOpacity={1} fill="url(#colorSales)" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent Orders List */}
          <div className="bg-editorial-panel border border-white/5 p-10 rounded">
            <h3 className="text-[11px] font-bold text-white uppercase tracking-[0.3em] mb-12">Órdenes Críticas</h3>
            <div className="space-y-8">
              {mockOrders.map((order, idx) => (
                <div key={idx} className="flex justify-between items-center border-b border-white/5 pb-6 last:border-0 last:pb-0">
                  <div>
                    <h4 className="text-[11px] font-bold text-white uppercase tracking-widest leading-none mb-1">{order.customerName}</h4>
                    <p className="text-[9px] text-editorial-muted uppercase">{order.id} • {order.paymentMethod}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-display text-editorial-accent italic">{formatCurrency(order.total)}</p>
                    <span className="text-[9px] font-bold text-zinc-700 uppercase tracking-widest">{order.date}</span>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-12 py-4 bg-white/5 border border-white/10 text-[10px] text-white font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all rounded">
              Exportar Reporte
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
