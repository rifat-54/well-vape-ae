export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  productUrl: string;
  image: string;
}

export interface ProductCategory {
  id: string;
  name: string;
  description: string;
  viewAllUrl: string;
  products: Product[];
}