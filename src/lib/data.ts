import { collection, doc, getDoc, getDocs, query, where, orderBy, limit, collectionGroup } from "firebase/firestore";
import { firestore } from "@/firebase/lib";
import type { Post, User } from "./types";

// NOTE: The functions in this file are designed to be used on the server side.
// They do not use real-time listeners.

/**
 * Fetches posts from Firestore.
 * @param options - Filtering and sorting options.
 * @returns A promise that resolves to an array of posts.
 */
export async function getPosts(options?: { 
    status?: "verified" | "unverified" | "all",
    authorId?: string;
    limit?: number;
}): Promise<Post[]> {
  const postsRef = collection(firestore, "posts");
  const queries = [];

  if (options?.status && options.status !== 'all') {
    queries.push(where("isVerified", "==", options.status === 'verified'));
  }
  if (options?.authorId) {
    queries.push(where("reporterId", "==", options.authorId));
  }
  
  queries.push(orderBy("createdAt", "desc"));

  if (options?.limit) {
      queries.push(limit(options.limit));
  }

  const q = query(postsRef, ...queries);

  try {
    const querySnapshot = await getDocs(q);
    const posts: Post[] = querySnapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        createdAt: data.createdAt.toDate(),
        updatedAt: data.updatedAt ? data.updatedAt.toDate() : undefined,
      } as Post;
    });
    return posts;
  } catch (error) {
    console.error("Error fetching posts:", error);
    return [];
  }
}

/**
 * Fetches a single post by its ID from Firestore.
 * @param id - The ID of the post to fetch.
 * @returns A promise that resolves to the post, or undefined if not found.
 */
export async function getPostById(id: string): Promise<Post | undefined> {
  const postRef = doc(firestore, "posts", id);
  try {
    const docSnap = await getDoc(postRef);
    if (docSnap.exists()) {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        ...data,
        createdAt: data.createdAt.toDate(),
        updatedAt: data.updatedAt ? data.updatedAt.toDate() : undefined,
      } as Post;
    }
    return undefined;
  } catch (error) {
    console.error("Error fetching post:", error);
    return undefined;
  }
}


/**
 * Fetches a user profile by ID from Firestore.
 * @param id - The ID of the user to fetch.
 * @returns A promise that resolves to the user, or a mock user if not found.
 */
export async function getUserById(id: string): Promise<User | undefined> {
    const userRef = doc(firestore, "users", id);
    try {
        const docSnap = await getDoc(userRef);
        if (docSnap.exists()) {
            const data = docSnap.data();
            return {
                id: docSnap.id,
                ...data,
                // Add a default avatar if one isn't provided
                avatarUrl: data.avatarUrl || `https://i.pravatar.cc/150?u=${id}`,
            } as User;
        }
        // Return a mock user for demonstration if not found.
        return { id: id, name: "Anonymous", email: "anon@example.com", role: "user", avatarUrl: `https://i.pravatar.cc/150?u=${id}` };
    } catch (error) {
        console.error("Error fetching user:", error);
        return { id: id, name: "Anonymous", email: "anon@example.com", role: "user", avatarUrl: `https://i.pravatar.cc/150?u=${id}` };
    }
}

/**
 * Fetches all users from Firestore.
 * @returns A promise that resolves to an array of users.
 */
export async function getUsers(): Promise<User[]> {
  const usersRef = collection(firestore, "users");
  const q = query(usersRef);

  try {
    const querySnapshot = await getDocs(q);
    const users: User[] = querySnapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        avatarUrl: data.avatarUrl || `https://i.pravatar.cc/150?u=${doc.id}`,
      } as User;
    });
    return users;
  } catch (error) {
    console.error("Error fetching users:", error);
    return [];
  }
}
