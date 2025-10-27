import { PlaceHolderImages } from "./placeholder-images";
import type { Post, User } from "./types";

const users: User[] = [
  {
    id: "user1",
    name: "Alice",
    email: "alice@example.com",
    role: "user",
    avatarUrl: "https://i.pravatar.cc/150?u=user1",
  },
  {
    id: "user2",
    name: "Bob",
    email: "bob@example.com",
    role: "user",
    avatarUrl: "https://i.pravatar.cc/150?u=user2",
  },
  {
    id: "admin1",
    name: "Admin",
    email: "admin@example.com",
    role: "admin",
    avatarUrl: "https://i.pravatar.cc/150?u=admin1",
  },
];

const posts: Post[] = [
  {
    id: "post1",
    title: "Lost: Black Leather Wallet",
    description: "Lost my black leather wallet near the central library. Contains ID and credit cards.",
    category: "Accessories",
    status: "Lost",
    location: "Central Library",
    images: [PlaceHolderImages[1].imageUrl],
    reporterId: "user1",
    createdAt: new Date("2024-07-20T10:00:00Z"),
    isVerified: true,
  },
  {
    id: "post2",
    title: "Found: iPhone 13",
    description: "Found an iPhone 13 in a blue case on the bus, route 5. The screen is slightly cracked. It's locked.",
    category: "Electronics",
    status: "Found",
    location: "Bus Route 5",
    images: [PlaceHolderImages[2].imageUrl],
    reporterId: "user2",
    createdAt: new Date("2024-07-21T14:30:00Z"),
    isVerified: true,
  },
  {
    id: "post3",
    title: "Lost: Set of Keys",
    description: "Lost a set of keys with a red fob attached. Probably somewhere on the main campus lawn.",
    category: "Accessories",
    status: "Lost",
    location: "Campus Lawn",
    images: [PlaceHolderImages[0].imageUrl],
    reporterId: "user1",
    createdAt: new Date("2024-07-22T09:00:00Z"),
    isVerified: true,
  },
  {
    id: "post4",
    title: "Found: Blue Backpack",
    description: "Found a blue Jansport backpack in the student union building. Seems to have some textbooks inside.",
    category: "Accessories",
    status: "Found",
    location: "Student Union",
    images: [PlaceHolderImages[3].imageUrl],
    reporterId: "user2",
    createdAt: new Date("2024-07-22T11:45:00Z"),
    isVerified: true,
  },
  {
    id: "post5",
    title: "Lost: Sunglasses",
    description: "Lost my Ray-Ban sunglasses, likely at the campus coffee shop.",
    category: "Accessories",
    status: "Lost",
    location: "Campus Coffee Shop",
    images: [PlaceHolderImages[4].imageUrl],
    reporterId: "user1",
    createdAt: new Date("2024-07-23T16:00:00Z"),
    isVerified: true,
  },
  {
    id: "post6",
    title: "Found: Red Umbrella",
    description: "A red umbrella was left behind in lecture hall 3B.",
    category: "Other",
    status: "Found",
    location: "Lecture Hall 3B",
    images: [PlaceHolderImages[5].imageUrl],
    reporterId: "user2",
    createdAt: new Date("2024-07-23T18:00:00Z"),
    isVerified: false,
  },
  {
    id: "post7",
    title: "Found: Laptop Charger",
    description: "Found a MacBook Pro charger in the library, 2nd floor.",
    category: "Electronics",
    status: "Found",
    location: "Library, 2nd Floor",
    images: [PlaceHolderImages[6].imageUrl],
    reporterId: "user1",
    createdAt: new Date("2024-07-24T12:00:00Z"),
    isVerified: true,
  },
  {
    id: "post8",
    title: "Lost: Passport",
    description: "Lost my passport. It's in a dark blue cover. Extremely important.",
    category: "Documents",
    status: "Lost",
    location: "Main Street",
    images: [PlaceHolderImages[7].imageUrl],
    reporterId: "user2",
    createdAt: new Date("2024-07-24T15:20:00Z"),
    isVerified: true,
  },
];

export async function getPosts(options?: { status?: "verified" | "unverified" | "all" }): Promise<Post[]> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500));
  
  if (options?.status === "unverified") {
    return posts.filter(p => !p.isVerified).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }
  
  return posts.filter(p => p.isVerified).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}

export async function getPostById(id: string): Promise<Post | undefined> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 300));
  return posts.find((post) => post.id === id);
}

export async function getUsers(): Promise<User[]> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 300));
    return users;
}

export async function getUserById(id: string): Promise<User | undefined> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 200));
  return users.find((user) => user.id === id);
}
