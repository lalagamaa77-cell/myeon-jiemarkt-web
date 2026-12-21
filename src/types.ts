export type TabId =
  | "beranda"
  | "pricelist"
  | "stock"
  | "loyalty"
  | "testimoni"
  | "panduan";

export type StockLevel = "ready" | "terbatas" | "habis";

export interface PriceOption {
  duration: string;
  price: number;
  displayPrice?: string;
}

export interface PlanItem {
  name: string;
  options: PriceOption[];
}

export interface AppProduct {
  id: string;
  category: string;
  name: string;
  emoji: string;
  accent: string;
  note?: string;
  askAdmin?: boolean;
  plans: PlanItem[];
}

export interface CartItem {
  key: string; // `${appId}::${planName}::${duration}`
  appId: string;
  appName: string;
  emoji: string;
  planName: string;
  duration: string;
  price: number;
  quantity: number;
}

export interface TestimonialItem {
  id: string;
  name: string;
  rating: number;
  app: string;
  message: string;
  createdAt: string;
  colorIndex: number;
}
