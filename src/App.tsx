/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { products as initialProducts, mockOrders } from './data';
import { View, Product, CartItem } from './types';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import CheckoutPage from './components/CheckoutPage';
import OrderTracking from './components/OrderTracking';
import Dashboard from './components/Dashboard';
import OrderRequest from './components/OrderRequest';
import AdminSettings from './components/AdminSettings';
import { supabase } from './lib/supabase';

export default function App() {
  const [currentView, setView] = useState<View>('shop');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    async function fetchProducts() {
      const { data } = await supabase.from('products').select('*');
      if (data && data.length > 0) {
        setProducts(data.map((p: any) => ({
          ...p,
          priceRetail: p.price_retail,
          priceWholesale: p.price_wholesale
        })));
      } else {
        setProducts(initialProducts as Product[]);
      }
    }
    fetchProducts();
  }, []);

  const handleAddToCart = (product: Product, size: string, color: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id && item.selectedSize === size);
      if (existing) {
        return prev.map(item => 
          (item.id === product.id && item.selectedSize === size)
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1, selectedSize: size, selectedColor: color }];
    });
  };

  const handleCheckoutSubmit = (data: any) => {
    console.log('Order Submitted:', data);
    alert('¡Pedido enviado con éxito! Recibirás un correo de confirmación pronto.');
    setCart([]);
    setView('tracking');
  };

  const clearCart = () => setCart([]);

  return (
    <div className="min-h-screen bg-zinc-950 selection:bg-orange-600 selection:text-white">
      <Navbar 
        currentView={currentView} 
        setView={setView} 
        cartCount={cart.reduce((ac, it) => ac + it.quantity, 0)} 
      />

      <main>
        {currentView === 'shop' && (
          <>
            <Hero onAction={() => {
              const el = document.getElementById('catalog');
              el?.scrollIntoView({ behavior: 'smooth' });
            }} />
            <div id="catalog">
              <ProductGrid products={products} onAddToCart={handleAddToCart} />
            </div>
          </>
        )}

        {currentView === 'tracking' && <OrderTracking />}

        {currentView === 'custom-order' && <OrderRequest />}

        {currentView === 'settings' && <AdminSettings />}

        {currentView === 'checkout' && (
          <CheckoutPage 
            cart={cart} 
            onBack={() => setView('shop')} 
            onClear={clearCart} 
            onSubmit={handleCheckoutSubmit}
          />
        )}

        {currentView === 'admin' && <Dashboard />}
      </main>

      {/* Footer */}
      <footer className="bg-zinc-900 border-t border-white/5 py-20 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="max-w-sm">
            <h3 className="text-2xl font-black text-white uppercase italic tracking-tighter mb-6">
              M&E <span className="text-orange-600">CALZADOS</span>
            </h3>
            <p className="text-zinc-500 text-sm font-medium leading-relaxed">
              La distribuidora número uno de calzado deportivo en Venezuela. 
              Calidad premium y estilo que domina la calle.
            </p>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-16">
            <div>
              <p className="text-[10px] font-black text-white uppercase tracking-widest mb-6">Empresa</p>
              <ul className="space-y-3 text-sm text-zinc-500 font-medium">
                <li><button className="hover:text-orange-600 transition-colors">Nosotros</button></li>
                <li><button className="hover:text-orange-600 transition-colors">Catálogo</button></li>
                <li><button className="hover:text-orange-600 transition-colors">Ventas al Mayor</button></li>
              </ul>
            </div>
            <div>
              <p className="text-[10px] font-black text-white uppercase tracking-widest mb-6">Soporte</p>
              <ul className="space-y-3 text-sm text-zinc-500 font-medium">
                <li><button className="hover:text-orange-600 transition-colors">Envíos</button></li>
                <li><button className="hover:text-orange-600 transition-colors">Pagos</button></li>
                <li><button className="hover:text-orange-600 transition-colors">Contacto</button></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] text-zinc-600 font-black uppercase tracking-widest">
            © 2024 M&E CALZADOS. TODOS LOS DERECHOS RESERVADOS.
          </p>
          <div className="flex gap-4">
            <img src="https://img.icons8.com/color/48/000000/mrw.png" alt="MRW" className="h-4 grayscale hover:grayscale-0 transition-all cursor-crosshair opacity-30 hover:opacity-100" />
            <span className="text-[10px] font-black text-zinc-600 mt-0.5">ZOOM • TEALCA • MRW</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

