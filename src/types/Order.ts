export interface Buyer {
  name: string;
  email: string;
  phone: string;
}

export interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export interface Order {
  buyer: Buyer;
  items: OrderItem[];
  total: number;
  createdAt: Date;
}
