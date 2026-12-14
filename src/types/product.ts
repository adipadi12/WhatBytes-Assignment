export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  brand: string;
  images: [string, ...string[]];
  rating: number;
  reviewCount: number;
  stock: number;
}
