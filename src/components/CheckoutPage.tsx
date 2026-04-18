import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem } from '../types';
import { formatCurrency } from '../lib/utils';
import { ArrowLeft, Trash2, CreditCard, Truck, Receipt } from 'lucide-react';

interface CheckoutPageProps {
  cart: CartItem[];
  onBack: () => void;
  onClear: () => void;
  onSubmit: (data: any) => void;
}

export default function CheckoutPage({ cart, onBack, onClear, onSubmit }: CheckoutPageProps) {
  const [step, setStep] = useState(1);
  const total = cart.reduce((sum, item) => sum + (item.quantity * item.priceRetail), 0);

  const [formData, setFormData] = useState({
    name: '',
    idNumber: '',
    phone: '',
    shippingAgency: 'Zoom',
    shippingOffice: '',
    paymentMethod: 'Pago Móvil',
    paymentReference: ''
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit({ ...formData, cart, total });
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-editorial-bg flex flex-center pt-40 px-6">
        <div className="max-w-md mx-auto text-center">
          <h2 className="text-4xl font-display text-white uppercase italic mb-6">Tu carrito está vacío</h2>
          <button 
            onClick={onBack}
            className="text-editorial-accent font-bold uppercase tracking-[0.2em] text-[10px] hover:text-white transition-colors"
          >
            Volver a la tienda
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-editorial-bg pt-32 pb-24 px-6">
      <div className="max-w-5xl mx-auto">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-zinc-500 hover:text-white transition-all mb-16 text-[10px] font-bold tracking-[0.2em] uppercase"
        >
          <ArrowLeft className="w-3 h-3" />
          Volver a Catálogo
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Main Form */}
          <div className="space-y-12">
            <div className="flex gap-2">
              {[1, 2, 3].map(s => (
                <div 
                  key={s}
                  className={`flex-1 h-1 transition-all duration-500 ${step >= s ? 'bg-editorial-accent' : 'bg-zinc-800'}`}
                />
              ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-10">
              {step === 1 && (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }} 
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-8"
                >
                  <div>
                    <span className="section-title">01 Entregas</span>
                    <h3 className="text-3xl font-display text-white">Datos de Envío</h3>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Nombre Completo</label>
                      <input 
                        required
                        className="w-full bg-editorial-card border border-white/5 p-4 text-white text-sm focus:outline-none focus:border-editorial-accent transition-colors rounded"
                        value={formData.name}
                        onChange={e => setFormData({...formData, name: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Cédula</label>
                      <input 
                        required
                        placeholder="V-00.000.000"
                        className="w-full bg-editorial-card border border-white/5 p-4 text-white text-sm focus:outline-none focus:border-editorial-accent transition-colors rounded"
                        value={formData.idNumber}
                        onChange={e => setFormData({...formData, idNumber: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Agencia</label>
                      <select 
                        className="w-full bg-editorial-card border border-white/5 p-4 text-white text-sm focus:outline-none focus:border-editorial-accent transition-colors rounded appearance-none"
                        value={formData.shippingAgency}
                        onChange={e => setFormData({...formData, shippingAgency: e.target.value})}
                      >
                        <option>Zoom</option>
                        <option>MRW</option>
                        <option>Tealca</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Oficina de Destino</label>
                      <input 
                        required
                        className="w-full bg-editorial-card border border-white/5 p-4 text-white text-sm focus:outline-none focus:border-editorial-accent transition-colors rounded"
                        value={formData.shippingOffice}
                        onChange={e => setFormData({...formData, shippingOffice: e.target.value})}
                      />
                    </div>
                  </div>

                  <button 
                    type="button"
                    onClick={() => setStep(2)}
                    className="w-full py-5 bg-white text-black font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-editorial-accent hover:text-white transition-all rounded"
                  >
                    Siguiente: Pagos
                  </button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }} 
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-8"
                >
                  <div>
                    <span className="section-title">02 Transacciones</span>
                    <h3 className="text-3xl font-display text-white">Reporte de Pago</h3>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Método</label>
                    <select 
                      className="w-full bg-editorial-card border border-white/5 p-4 text-white text-sm focus:outline-none focus:border-editorial-accent transition-colors rounded appearance-none"
                      value={formData.paymentMethod}
                      onChange={e => setFormData({...formData, paymentMethod: e.target.value})}
                    >
                      <option>Pago Móvil</option>
                      <option>Zelle</option>
                      <option>Binance (USDT)</option>
                      <option>Transferencia</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Número de Referencia</label>
                    <input 
                      required
                      className="w-full bg-editorial-card border border-white/5 p-4 text-white text-sm focus:outline-none focus:border-editorial-accent transition-colors rounded"
                      value={formData.paymentReference}
                      onChange={e => setFormData({...formData, paymentReference: e.target.value})}
                    />
                  </div>

                  <div className="flex gap-4">
                    <button 
                      type="button"
                      onClick={() => setStep(1)}
                      className="flex-1 py-5 border border-white/10 text-white font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-white hover:text-black transition-all rounded"
                    >
                      Anterior
                    </button>
                    <button 
                      type="button"
                      onClick={() => setStep(3)}
                      className="flex-1 py-5 bg-white text-black font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-editorial-accent hover:text-white transition-all rounded"
                    >
                      Resumen
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }} 
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-10"
                >
                  <div>
                    <span className="section-title">03 Confirmación</span>
                    <h3 className="text-3xl font-display text-white">Finalizar Pedido</h3>
                  </div>

                  <div className="space-y-4 text-[11px] font-bold tracking-[0.1em] uppercase">
                    <div className="flex justify-between border-b border-white/5 pb-3">
                      <span className="text-editorial-muted">Cliente</span>
                      <span className="text-white">{formData.name}</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-3">
                      <span className="text-editorial-muted">Agencia</span>
                      <span className="text-white">{formData.shippingAgency}</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-3">
                      <span className="text-editorial-muted">Pago</span>
                      <span className="text-white">{formData.paymentMethod}</span>
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="cta-button w-full"
                  >
                    Confirmar Pedido - {formatCurrency(total)}
                  </button>
                </motion.div>
              )}
            </form>
          </div>

          {/* Cart Sidebar */}
          <div className="bg-editorial-panel p-10 border border-white/5 h-fit rounded">
            <h3 className="text-xs font-bold text-white uppercase tracking-[0.2em] mb-10 flex justify-between items-center">
              Resumen
              <span className="text-editorial-accent font-display text-lg">{cart.length}</span>
            </h3>
            
            <div className="space-y-8 mb-10 max-h-[40vh] overflow-y-auto pr-4 scrollbar-thin">
              {cart.map((item, idx) => (
                <div key={`${item.id}-${idx}`} className="flex gap-4">
                  <div className="w-16 h-16 bg-editorial-card border border-white/10 rounded overflow-hidden">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <p className="text-[11px] font-bold text-white tracking-widest uppercase leading-none mb-1">{item.name}</p>
                    <p className="text-editorial-accent font-display text-sm italic">{formatCurrency(item.priceRetail)}</p>
                  </div>
                  <button onClick={onClear} className="text-zinc-800 hover:text-editorial-accent transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="border-t border-white/5 pt-8 space-y-4">
              <div className="flex justify-between text-[11px] font-bold text-editorial-muted uppercase tracking-widest">
                <span>Total Bruto</span>
                <span className="text-white">{formatCurrency(total)}</span>
              </div>
              <div className="flex justify-between items-center pt-6 border-t border-white/10">
                <span className="text-[11px] font-black text-white uppercase tracking-[0.3em]">Total</span>
                <span className="text-3xl font-display text-white italic">{formatCurrency(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
