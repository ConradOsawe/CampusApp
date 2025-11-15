export type Category = 
  | "Textbooks"
  | "Electronics"
  | "Hostel Items"
  | "Clothing"
  | "Stationery"
  | "Bicycles"
  | "Others";

export enum Condition {
  NEW = "New",
  LIKE_NEW = "Like New",
  GOOD = "Good",
  USED = "Used",
}

export interface Seller {
  name: string;
  avatarUrl: string;
}

export interface ListingItem {
  id: number;
  title: string;
  description: string;
  price: number;
  category: Category;
  condition: Condition;
  imageUrl: string;
  seller: Seller;
  postedDate: string;
}

export interface ChatMessage {
  id: number;
  text: string;
  sender: 'user' | 'seller';
}