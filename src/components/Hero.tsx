import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export default function Hero({ onAction }: { onAction: () => void }) {
  const [title, setTitle] = useState('PISA FUERTE CON ESTILO.');
  const [imageUrl, setImageUrl] = useState('https://images.unsplash.com/photo-1516062423079-7ca13cdc7f5a?auto=format&fit=crop&q=80&w=1920');

  useEffect(() => {
    async function fetchSettings() {
      const { data } = await supabase.from('settings').select('*');
      if (data) {
        const hTitle = data.find(s => s.key === 'hero_title')?.value;
        const hImg = data.find(s => s.key === 'hero_image_url')?.value;
        if (hTitle) setTitle(hTitle);
        if (hImg) setImageUrl(hImg);
      }
    }
    fetchSettings();
  }, []);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-white">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0 flex items-center justify-end">
        <div className="w-full h-full lg:w-3/5 relative">
          <img 
            src={imageUrl} 
            alt="Hero image"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          {/* Subtle light gradient to blend with the left side */}
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/40 to-transparent" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex justify-start text-left">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <span className="text-sm font-bold tracking-[0.4em] uppercase text-zinc-400 mb-6 block">
            Youthful & Street Style
          </span>
          <h1 className="text-[10vw] md:text-[6.5vw] font-display font-black leading-[0.85] text-zinc-900 uppercase italic mb-8">
            {title}
          </h1>
          <p className="text-zinc-500 font-medium text-sm md:text-base mb-10 max-w-md tracking-wide uppercase">
            Colección importada. Diseño urbano para tu día a día con la mejor calidad.
          </p>
          <button 
            onClick={onAction}
            className="bg-black text-white px-10 py-5 font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-editorial-accent transition-all duration-300 rounded shadow-xl hover:shadow-editorial-accent/20"
          >
            Explorar Colección
          </button>
        </motion.div>
      </div>

      {/* Decorative vertical label for light theme */}
      <div className="absolute left-10 bottom-20 z-10 hidden lg:block">
        <div className="writing-vertical-rl rotate-180 text-zinc-200 text-[10px] uppercase font-bold tracking-[1em]">
          NEW VIBE • SKATE CULTURE • 2024
        </div>
      </div>
    </section>
  );
}
