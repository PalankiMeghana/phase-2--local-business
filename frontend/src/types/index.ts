export interface User {
  id: string;
  email: string;
  name: string;
  role: 'customer' | 'vendor';
}

export interface Business {
  id: string;
  name: string;
  category: 'Food' | 'Salon' | 'Repair' | 'Services' | string;
  description: string;
  logo_url?: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  latitude: number;
  longitude: number;
  rating: number;
  review_count: number;
  website?: string;
  hours?: string;
  created_at?: string;
}

export interface Product {
  id: string;
  business_id: string;
  name: string;
  description: string;
  price: number;
  image_url?: string;
  category: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  role: 'customer' | 'vendor';
}

export interface AuthResponse {
  token: string;
  user: User;
}
