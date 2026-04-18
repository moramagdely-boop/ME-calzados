import { useState, FormEvent } from 'react';
import { Search, Package, MapPin, CheckCircle2, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { mockOrders } from '../data';
import { Order } from '../types';

export default function OrderTracking() {
  const [orderId, setOrderId] = useState('');
  const [trackingResult, setTrackingResult] = useState<Order | null>(null);
  const [error, setError] = useState(false);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const result = mockOrders.find(o => o.id === orderId.toUpperCase());
    if (result) {
      setTrackingResult(result);
      setError(false);
    } else {
      setTrackingResult(null);
      setError(true);
    }
  };

  return (
    <div className="min-h-screen bg-editorial-bg pt-32 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <span className="section-title">Logística</span>
          <h2 className="text-5xl md:text-8xl font-display text-white uppercase italic tracking-tighter mb-4 leading-none text-center">
            Rastreo de <br /><span className="text-editorial-accent">Pedido</span>
          </h2>
        </div>

        <form onSubmit={handleSearch} className="relative mb-20">
          <input 
            value={orderId}
            onChange={e => setOrderId(e.target.value)}
            placeholder="NÚMERO DE ORDEN..."
            className="w-full bg-editorial-card border border-white/5 p-8 text-white text-2xl font-display uppercase tracking-widest focus:outline-none focus:border-editorial-accent transition-colors placeholder:text-zinc-800 rounded"
          />
          <button 
            type="submit"
            className="absolute right-3 top-3 bottom-3 px-10 bg-editorial-accent text-white font-bold uppercase tracking-widest text-[10px] hover:bg-white hover:text-black transition-all rounded"
          >
            Rastrear
          </button>
        </form>

        <AnimatePresence mode="wait">
          {error && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 bg-red-900/10 border border-red-900/20 text-red-500 text-center font-bold uppercase tracking-[0.2em] text-[10px]"
            >
              No se encontró ninguna orden con ese número.
            </motion.div>
          )}

          {trackingResult && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-editorial-panel border border-white/5 p-12 rounded shadow-2xl"
            >
              <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-16">
                <div>
                  <span className="section-title">Orden #{trackingResult.id}</span>
                  <h3 className="text-white text-3xl font-display uppercase leading-none italic">{trackingResult.customerName}</h3>
                </div>
                <div className="text-right">
                  <span className="section-title">Estatus Acual</span>
                  <span className={`px-4 py-1.5 text-[9px] font-black uppercase tracking-[0.2em] rounded-full ${
                    trackingResult.status === 'Entregado' ? 'bg-green-600 text-white' : 
                    trackingResult.status === 'Enviado' ? 'bg-blue-600 text-white' : 
                    'bg-editorial-accent text-white'
                  }`}>
                    {trackingResult.status}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
                <div className="space-y-3">
                  <span className="section-title">Agencia</span>
                  <p className="text-white text-sm font-bold uppercase tracking-widest">{trackingResult.shippingAgency}</p>
                </div>
                <div className="space-y-3">
                  <span className="section-title">Oficina</span>
                  <p className="text-white text-sm font-bold uppercase tracking-widest">{trackingResult.shippingOffice}</p>
                </div>
                <div className="space-y-3">
                  <span className="section-title">Nro. de Guía</span>
                  <p className="text-editorial-accent text-lg font-display tracking-widest">
                    {trackingResult.trackingNumber || 'PENDIENTE'}
                  </p>
                </div>
              </div>

              {/* Progress Stepper */}
              <div className="relative mt-24 px-8 pb-10">
                <div className="absolute top-1/2 left-8 right-8 h-px bg-zinc-800 -translate-y-1/2" />
                <div className="relative flex justify-between items-center">
                  {[
                    { label: 'Recibido', icon: Clock, active: true },
                    { label: 'Procesado', icon: CheckCircle2, active: trackingResult.status !== 'Procesando' },
                    { label: 'Enviado', icon: Package, active: trackingResult.status === 'Enviado' || trackingResult.status === 'Entregado' },
                    { label: 'Entregado', icon: CheckCircle2, active: trackingResult.status === 'Entregado' }
                  ].map((step, idx) => (
                    <div key={idx} className="flex flex-col items-center gap-4 relative z-10">
                      <div className={`w-14 h-14 rounded-full flex items-center justify-center border transition-all duration-700 ${
                        step.active ? 'bg-editorial-accent border-editorial-accent text-white shadow-[0_0_15px_rgba(255,90,0,0.4)]' : 'bg-editorial-bg border-zinc-800 text-zinc-800'
                      }`}>
                        <step.icon className="w-5 h-5" />
                      </div>
                      <span className={`text-[8px] font-bold uppercase tracking-[0.2em] ${step.active ? 'text-white' : 'text-zinc-800'}`}>
                        {step.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

