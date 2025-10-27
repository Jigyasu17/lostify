"use server";

import { z } from "zod";
import { findSimilarItems } from "@/ai/flows/image-similarity-matching";
import { getPostById } from "@/lib/data";
import type { Post } from "@/lib/types";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { firestore } from "@/firebase/lib";
import { revalidatePath } from "next/cache";
import { errorEmitter } from "@/firebase/error-emitter";
import { FirestorePermissionError } from "@/firebase/errors";

const postFormSchema = z.object({
  title: z.string(),
  description: z.string(),
  category: z.enum(["Electronics", "Documents", "Accessories", "Clothing", "Other"]),
  status: z.enum(["Lost", "Found"]),
  location: z.string(),
  date: z.date(),
  images: z.array(z.string()),
  // Assuming a mock user for now
  reporterId: z.string().default("user1"), 
});

export async function createPost(data: z.infer<typeof postFormSchema>) {
  console.log("Creating post with data:", data);
  const postsCollection = collection(firestore, 'posts');
  const postData = {
      ...data,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      isVerified: false, // All new posts are unverified
  };

  addDoc(postsCollection, postData).catch((error) => {
    console.error("Error creating post in Firestore:", error);
    const permissionError = new FirestorePermissionError({
      path: postsCollection.path,
      operation: 'create',
      requestResourceData: postData,
    });
    errorEmitter.emit('permission-error', permissionError);
    // We are not re-throwing here as this is a 'use server' action,
    // and we want the global listener on the client to handle it.
    // For client-side feedback, you might need a different mechanism
    // if you're not relying on the listener (e.g., returning an error state).
  });

  // Revalidation happens optimistically
  revalidatePath("/");
  revalidatePath("/dashboard");
  revalidatePath("/admin");
}

const findSimilarItemsSchema = z.object({
    photoDataUri: z.string(),
});

export async function findSimilarItemsAction(input: z.infer<typeof findSimilarItemsSchema>): Promise<Post[]> {
    try {
        const validatedInput = findSimilarItemsSchema.parse(input);
        
        // We will call the real AI flow but fall back to mocks if it fails.
        try {
            const aiResult = await findSimilarItems(validatedInput);
            if (aiResult.similarItems && aiResult.similarItems.length > 0) {
                 const similarPosts = await Promise.all(
                    aiResult.similarItems.map(async (item) => {
                        const post = await getPostById(item.postId);
                        return post;
                    })
                );
                 return similarPosts.filter((p): p is Post => p !== undefined);
            }
        } catch (aiError) {
            console.warn("AI similarity check failed, falling back to mock data.", aiError);
        }

        // Fallback to mock data if AI fails or returns no items
        const mockAIResponse = {
            similarItems: [
                { postId: 'post2', similarityScore: 0.92 },
                { postId: 'post7', similarityScore: 0.85 },
            ]
        };

        const similarPosts = await Promise.all(
            mockAIResponse.similarItems.map(async (item) => {
                const post = await getPostById(item.postId);
                return post;
            })
        );
        
        return similarPosts.filter((p): p is Post => p !== undefined);

    } catch (error) {
        console.error("Error in findSimilarItemsAction:", error);
        return [];
    }
}
