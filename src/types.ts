export interface Product {
  id: string;
  title: string;
  description?: string;
  price: number;
  image: string;
  category: string;
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
}
