export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "iPhone 15",
    price: 1200,
    image: "https://via.placeholder.com/300",
    description: "Latest Apple smartphone with A17 chip."
  },
  {
    id: 2,
    name: "Gaming Laptop",
    price: 1800,
    image: "https://via.placeholder.com/300",
    description: "High performance laptop for gaming."
  },
  {
    id: 3,
    name: "Wireless Headphones",
    price: 250,
    image: "https://via.placeholder.com/300",
    description: "Noise cancelling premium headphones."
  }
];