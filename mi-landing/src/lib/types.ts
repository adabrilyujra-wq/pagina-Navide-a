export type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  thumbnail?: string;
  image?: string;
  category: string;
};

export type CartItem = {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
  qty: number;
};

export type Order = {
  id: string;
  date: string;
  customer: { name: string; email: string };
  items: CartItem[];
  total: number;
  emailStatus: "pending" | "sent" | "failed";
  local?: boolean;
};

export type User = {
  name: string;
  email: string;
};
