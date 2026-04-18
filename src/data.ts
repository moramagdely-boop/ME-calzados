import { Product, Order } from './types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Air Max Pulse Street',
    brand: 'Nike',
    category: 'Deportivo',
    priceRetail: 120,
    priceWholesale: 85,
    image: 'https://picsum.photos/seed/shoes1/800/800',
    description: 'Calzado premium diseñado para el asfalto. Amortiguación de última generación.',
    sizes: ['38', '39', '40', '41', '42', '43'],
    colors: ['Negro/Rojo', 'Blanco/Azul', 'Gris'],
    stock: 50
  },
  {
    id: '2',
    name: 'Ultraboost V2 Urban',
    brand: 'Adidas',
    category: 'Running',
    priceRetail: 140,
    priceWholesale: 95,
    image: 'https://picsum.photos/seed/shoes2/800/800',
    description: 'Regreso de energía increíble en cada paso. Estilo urbano minimalista.',
    sizes: ['37', '38', '40', '41', '44'],
    colors: ['Negro', 'Blanco', 'Verde'],
    stock: 25
  },
  {
    id: '3',
    name: 'Jordan Retro High OG',
    brand: 'Jordan',
    category: 'Colección',
    priceRetail: 210,
    priceWholesale: 160,
    image: 'https://picsum.photos/seed/shoes3/800/800',
    description: 'El clásico que nunca muere. Cuero premium y diseño iconográfico.',
    sizes: ['40', '41', '42', '43', '44', '45'],
    colors: ['Rojo/Blanco', 'Azul/Negro'],
    stock: 12
  },
  {
    id: '4',
    name: 'RS-X Reinvention',
    brand: 'Puma',
    category: 'Lifestyle',
    priceRetail: 110,
    priceWholesale: 75,
    image: 'https://picsum.photos/seed/shoes4/800/800',
    description: 'Diseño retro-futurista con materiales mixtos. Máxima comodidad diaria.',
    sizes: ['36', '37', '38', '39', '40'],
    colors: ['Multicolor', 'Blanco/Gris'],
    stock: 40
  }
];

export const mockOrders: Order[] = [
  {
    id: 'ORD-12345',
    customerName: 'Juan Pérez',
    customerID: 'V-12.345.678',
    phone: '0414-1234567',
    items: [],
    total: 240,
    shippingAgency: 'MRW',
    shippingOffice: 'Oficina Chacao',
    status: 'Procesando',
    paymentMethod: 'Pago Móvil',
    paymentReference: '12345678',
    date: '2024-03-15'
  },
  {
    id: 'ORD-67890',
    customerName: 'María García',
    customerID: 'V-8.765.432',
    phone: '0412-7654321',
    items: [],
    total: 350,
    shippingAgency: 'Zoom',
    shippingOffice: 'Principal Barquisimeto',
    status: 'Enviado',
    trackingNumber: 'ZOOM-99887766',
    paymentMethod: 'Binance',
    paymentReference: 'TXID-A1B2C3',
    date: '2024-03-10'
  }
];

export const salesData = [
  { month: 'Ene', sales: 4500 },
  { month: 'Feb', sales: 5200 },
  { month: 'Mar', sales: 6100 },
  { month: 'Abr', sales: 5800 },
  { month: 'May', sales: 7200 },
  { month: 'Jun', sales: 8400 }
];
