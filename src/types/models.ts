export interface User {
  id: string;
  email: string;
}

export interface Product {
  id: string;
  user_id: string;
  name: string;
  created_at: string;
}

export interface Sale {
  id: string;
  user_id: string;
  product_id: string;
  quantity: number;
  unit_price: number;
  total: number;
  created_at: string;
}

export interface SaleWithProduct extends Sale {
  product: Product;
}
