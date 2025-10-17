export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  images: string[];
}

export interface CartItem extends Product {
  quantity: number;
}
