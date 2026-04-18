import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle2, FileSpreadsheet, FileText } from 'lucide-react';
import * as XLSX from 'xlsx';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

interface OrderData {
  nombre: string;
  producto: string;
  cantidad: string;
  tallas: string;
  colores: string;
}

export default function OrderRequest() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [lastSubmittedData, setLastSubmittedData] = useState<OrderData | null>(null);
  const [formData, setFormData] = useState<OrderData>({
    nombre: '',
    producto: '',
    cantidad: '',
    tallas: '',
    colores: ''
  });

  // User can replace this URL with their Make webhook URL
  const MAKE_WEBHOOK_URL = import.meta.env.VITE_MAKE_WEBHOOK_URL || '';

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (!MAKE_WEBHOOK_URL) {
        console.warn('MAKE_WEBHOOK_URL is not defined in environment variables.');
        await new Promise(resolve => setTimeout(resolve, 1500));
      } else {
        const response = await fetch(MAKE_WEBHOOK_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        });

        if (!response.ok) throw new Error('Error al enviar la solicitud');
      }

      setLastSubmittedData({ ...formData });
      setSubmitted(true);
      setFormData({ nombre: '', producto: '', cantidad: '', tallas: '', colores: '' });
    } catch (error) {
      console.error('Submission error:', error);
      alert('Hubo un error al enviar el pedido. Por favor intente más tarde.');
    } finally {
      setLoading(false);
    }
  };

  const downloadExcel = () => {
    if (!lastSubmittedData) return;
    const worksheet = XLSX.utils.json_to_sheet([lastSubmittedData]);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Solicitud");
    XLSX.writeFile(workbook, `Pedido_${lastSubmittedData.nombre.replace(/\s/g, '_')}.xlsx`);
  };

  const downloadPDF = () => {
    if (!lastSubmittedData) return;
    const doc = new jsPDF();
    
    doc.setFontSize(20);
    doc.text("M&E CALZADOS - SOLICITUD DE PEDIDO", 14, 22);
    
    doc.setFontSize(11);
    doc.setTextColor(100);
    doc.text(`Fecha: ${new Date().toLocaleDateString()}`, 14, 30);
    
    autoTable(doc, {
      startY: 40,
      head: [['Campo', 'Detalle']],
      body: [
        ['Nombre del Cliente', lastSubmittedData.nombre],
        ['Producto Solicitado', lastSubmittedData.producto],
        ['Cantidad', lastSubmittedData.cantidad],
        ['Tallas', lastSubmittedData.tallas],
        ['Colores', lastSubmittedData.colores],
      ],
      theme: 'grid',
      headStyles: { fillColor: [255, 90, 0] }, // Editorial Accent
    });
    
    doc.save(`Pedido_${lastSubmittedData.nombre.replace(/\s/g, '_')}.pdf`);
  };

  return (
    <div className="min-h-screen bg-editorial-bg pt-32 pb-24 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <span className="section-title">Special Orders</span>
          <h2 className="text-5xl md:text-8xl font-display text-white uppercase italic tracking-tighter mb-4 leading-none">
            Solicitud de <br /><span className="text-editorial-accent">Pedido Personalizado</span>
          </h2>
          <p className="text-editorial-muted text-sm uppercase tracking-widest font-bold mt-6">
            ¿No encuentras lo que buscas en el catálogo? Cuéntanos qué necesitas.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-editorial-panel border border-white/5 p-12 rounded shadow-2xl"
            >
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Nombre Completo</label>
                    <input
                      required
                      type="text"
                      className="w-full bg-editorial-card border border-white/5 p-4 text-white text-sm focus:outline-none focus:border-editorial-accent transition-colors rounded"
                      placeholder="Ej: Juan Pérez"
                      value={formData.nombre}
                      onChange={e => setFormData({ ...formData, nombre: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Producto / Modelo</label>
                    <input
                      required
                      type="text"
                      className="w-full bg-editorial-card border border-white/5 p-4 text-white text-sm focus:outline-none focus:border-editorial-accent transition-colors rounded"
                      placeholder="Ej: Nike Air Jordan Retro"
                      value={formData.producto}
                      onChange={e => setFormData({ ...formData, producto: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Cantidad</label>
                    <input
                      required
                      type="number"
                      min="1"
                      className="w-full bg-editorial-card border border-white/5 p-4 text-white text-sm focus:outline-none focus:border-editorial-accent transition-colors rounded"
                      placeholder="Ej: 1"
                      value={formData.cantidad}
                      onChange={e => setFormData({ ...formData, cantidad: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2 md:col-span-1">
                    <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Tallas</label>
                    <input
                      required
                      type="text"
                      className="w-full bg-editorial-card border border-white/5 p-4 text-white text-sm focus:outline-none focus:border-editorial-accent transition-colors rounded"
                      placeholder="Ej: 38, 39, 42"
                      value={formData.tallas}
                      onChange={e => setFormData({ ...formData, tallas: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2 md:col-span-1">
                    <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Colores</label>
                    <input
                      required
                      type="text"
                      className="w-full bg-editorial-card border border-white/5 p-4 text-white text-sm focus:outline-none focus:border-editorial-accent transition-colors rounded"
                      placeholder="Ej: Rojo/Blanco"
                      value={formData.colores}
                      onChange={e => setFormData({ ...formData, colores: e.target.value })}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="cta-button w-full flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  {loading ? (
                    'Enviando...'
                  ) : (
                    <>
                      Enviar Solicitud
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-editorial-panel border border-white/5 p-16 text-center rounded shadow-2xl"
            >
              <div className="w-20 h-20 bg-green-500/10 border border-green-500/20 rounded-full flex items-center justify-center mx-auto mb-8 text-green-500">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-4xl font-display text-white uppercase italic mb-4">¡Solicitud Enviada!</h3>
              <p className="text-editorial-muted text-sm uppercase tracking-widest font-bold mb-10">
                Hemos recibido tu pedido. Puedes descargar una copia de tu solicitud a continuación.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12 justify-center">
                <button
                  onClick={downloadExcel}
                  className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-4 rounded font-bold uppercase tracking-widest text-[10px] transition-all"
                >
                  <FileSpreadsheet className="w-4 h-4" />
                  Descargar Excel
                </button>
                <button
                  onClick={downloadPDF}
                  className="flex items-center justify-center gap-2 bg-rose-600 hover:bg-rose-700 text-white px-6 py-4 rounded font-bold uppercase tracking-widest text-[10px] transition-all"
                >
                  <FileText className="w-4 h-4" />
                  Descargar PDF
                </button>
              </div>

              <button
                onClick={() => setSubmitted(false)}
                className="text-editorial-accent font-bold uppercase tracking-[0.2em] text-[10px] hover:text-white transition-colors"
              >
                Realizar otra solicitud
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

