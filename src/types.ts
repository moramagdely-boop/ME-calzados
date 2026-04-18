
export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  priceRetail: number;
  priceWholesale: number;
  image: string;
  description: string;
  sizes: string[];
  colors: string[];
  stock: number;
}

export interface Order {
  id: string;
  customerName: string;
  customerID: string;
  phone: string;
  items: CartItem[];
  total: number;
  shippingAgency: 'Zoom' | 'MRW' | 'Tealca';
  shippingOffice: string;
  status: 'Procesando' | 'Enviado' | 'Entregado';
  trackingNumber?: string;
  paymentMethod: 'Zelle' | 'Pago Móvil' | 'Binance' | 'Transferencia';
  paymentReference: string;
  date: string;
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

export type View = 'shop' | 'tracking' | 'admin' | 'checkout' | 'custom-order' | 'settings';
