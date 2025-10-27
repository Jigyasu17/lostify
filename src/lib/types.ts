import { type FieldValue } from "firebase/firestore";

export type Category =
  | "Electronics"
  | "Documents"
  | "Accessories"
  | "Clothing"
  | "Other";

export type PostStatus = "Lost" | "Found" | "Recovered";

export interface Post {
  id: string;
  title: string;
  description: string;
  category: Category;
  status: PostStatus;
  location: string;
  images: string[];
  reporterId: string;
  createdAt: Date | FieldValue;
  updatedAt?: Date | FieldValue;
  isVerified: boolean;
}

export interface User {
  id?: string;
  name: string;
  email: string;
  avatarUrl?: string;
  role: "user" | "admin";
}
