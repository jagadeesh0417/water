export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  ingredients: string;
  benefits: string;
  directions: string;
  price: number;
  compare_price: number | null;
  stock: number;
  featured: boolean;
  active: boolean;
  created_at: string;
  images: ProductImage[];
}

export interface ProductImage {
  id: string;
  product_id: string;
  url: string;
  alt: string;
  sort_order: number;
}

export interface Order {
  id: string;
  customer_id: string;
  status: string;
  total: number;
  currency: string;
  shipping_address: Address;
  payment_intent: string;
  created_at: string;
  items: OrderItem[];
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  quantity: number;
  price: number;
  product?: Product;
}

export interface Customer {
  id: string;
  email: string;
  name: string;
  phone: string | null;
  country: string | null;
  created_at: string;
  total_orders: number;
  total_spent: number;
}

export interface Address {
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string | null;
  content: string;
  rating: number;
  featured: boolean;
  created_at: string;
}

export interface Faq {
  id: string;
  question: string;
  answer: string;
  sort_order: number;
  active: boolean;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  read: boolean;
  created_at: string;
}

export interface DistributorApplication {
  id: string;
  name: string;
  company: string;
  country: string;
  email: string;
  phone: string;
  message: string;
  status: string;
  created_at: string;
}

export interface CurrencyRate {
  code: string;
  symbol: string;
  name: string;
  rate: number;
}

export interface CartItem {
  id: string;
  product_id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  slug: string;
}

export interface SiteSettings {
  hero_title: string;
  hero_subtitle: string;
  about_content: string;
  mission: string;
  vision: string;
}
