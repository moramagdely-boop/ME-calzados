import { useState } from 'react';
import { motion } from 'motion/react';
import { Product } from '../types';
import { formatCurrency } from '../lib/utils';
import { Plus, Check } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  isWholesale: boolean;
  onAddToCart: (p: Product, size: string, color: string) => void;
  key?: string | number;
}

function ProductCard({ product, isWholesale, onAddToCart }: ProductCardProps) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [added, setAdded] = useState(false);

  const price = isWholesale ? product.priceWholesale : product.priceRetail;

  const handleAdd = () => {
    onAddToCart(product, selectedSize, '');
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <motion.div 
      layout
      className="group bg-editorial-card border border-white/10 p-4 transition-all duration-300"
    >
      <div className="relative aspect-square bg-[#222] mb-6 overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-editorial-accent/0 group-hover:bg-editorial-accent/10 transition-colors" />
      </div>

      <div className="space-y-4">
        <div>
          <h3 className="text-white font-display text-2xl leading-none mb-1 uppercase tracking-tight">
            {product.name}
          </h3>
          <p className="text-editorial-muted text-[10px] uppercase font-bold tracking-widest">
            {product.brand} • {product.category}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="border border-white/10 border-dashed p-3 rounded">
            <span className="block text-[9px] text-editorial-muted uppercase tracking-widest mb-1">Cualquier Talla</span>
            <div className="flex gap-2">
              {product.sizes.slice(0, 3).map(size => (
                <button 
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`text-[9px] font-bold ${selectedSize === size ? 'text-editorial-accent' : 'text-zinc-600'}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
          <div className="border border-white/10 border-dashed p-3 rounded">
            <span className="block text-[9px] text-editorial-muted uppercase tracking-widest mb-1">
              {isWholesale ? 'Mayor (+6)' : 'Al Detal'}
            </span>
            <strong className="text-editorial-accent text-lg font-display tracking-tight leading-none">
              {formatCurrency(price)}
            </strong>
          </div>
        </div>

        <button 
          onClick={handleAdd}
          disabled={added}
          className={`w-full py-4 font-bold uppercase text-[10px] tracking-[0.2em] transition-all duration-300 rounded ${
            added 
              ? 'bg-green-600 text-white' 
              : 'bg-editorial-accent text-white hover:bg-white hover:text-black hover:scale-[1.02]'
          }`}
          style={{ boxShadow: added ? 'none' : '0 0 15px rgba(255, 90, 0, 0.3)' }}
        >
          {added ? 'Agregado' : 'Lo quiero'}
        </button>
      </div>
    </motion.div>
  );
}

export default function ProductGrid({ 
  products, 
  onAddToCart 
}: { 
  products: Product[], 
  onAddToCart: (p: Product, size: string, color: string) => void 
}) {
  const [isWholesale, setIsWholesale] = useState(false);

  return (
    <section className="bg-editorial-bg py-32 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-20 border-b border-white/5 pb-12">
          <div>
            <span className="section-title">Nuestra Colección</span>
            <h2 className="text-5xl md:text-8xl font-display text-white uppercase italic leading-[0.85] tracking-tighter">
              Catálogo <br /> <span className="text-editorial-accent">Exclusivo</span>
            </h2>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => setIsWholesale(false)}
              className={`px-8 py-3 text-[10px] font-bold uppercase tracking-[0.2em] border transition-all ${
                !isWholesale 
                  ? 'bg-editorial-accent border-editorial-accent text-white' 
                  : 'bg-transparent border-white/10 text-editorial-muted hover:border-white/30'
              }`}
            >
              Detal
            </button>
            <button
              onClick={() => setIsWholesale(true)}
              className={`px-8 py-3 text-[10px] font-bold uppercase tracking-[0.2em] border transition-all ${
                isWholesale 
                  ? 'bg-editorial-accent border-editorial-accent text-white' 
                  : 'bg-transparent border-white/10 text-editorial-muted hover:border-white/30'
              }`}
            >
              Mayor
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map(p => (
            <ProductCard 
              key={p.id} 
              product={p} 
              isWholesale={isWholesale} 
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
