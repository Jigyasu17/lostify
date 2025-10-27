"use server";

import { z } from "zod";
import { findSimilarItems } from "@/ai/flows/image-similarity-matching";
import { getPostById } from "@/lib/data";
import type { Post } from "@/lib/types";

const postFormSchema = z.object({
  title: z.string(),
  description: z.string(),
  category: z.enum(["Electronics", "Documents", "Accessories", "Clothing", "Other"]),
  status: z.enum(["Lost", "Found"]),
  location: z.string(),
  date: z.date(),
  images: z.array(z.string()),
});

// This is a placeholder. In a real app, you would save to Firestore.
export async function createPost(data: z.infer<typeof postFormSchema>) {
  console.log("Creating post with data:", data);
  // Simulate database operation
  await new Promise(resolve => setTimeout(resolve, 1000));
  // In a real app, you would get an ID from Firestore
  const newPostId = `post${Math.floor(Math.random() * 1000)}`;
  console.log("Post created with ID:", newPostId);
}

const findSimilarItemsSchema = z.object({
    photoDataUri: z.string(),
});

export async function findSimilarItemsAction(input: z.infer<typeof findSimilarItemsSchema>): Promise<Post[]> {
    try {
        const validatedInput = findSimilarItemsSchema.parse(input);
        
        // In a real application, the AI would return IDs which we would use to fetch
        // full post objects from Firestore. Here, we simulate this.
        // We will return a couple of hardcoded posts for demonstration.
        const mockAIResponse = {
            similarItems: [
                { postId: 'post2', similarityScore: 0.92 },
                { postId: 'post7', similarityScore: 0.85 },
            ]
        };
        // const aiResult = await findSimilarItems(validatedInput);

        const similarPosts = await Promise.all(
            mockAIResponse.similarItems.map(async (item) => {
                const post = await getPostById(item.postId);
                return post;
            })
        );
        
        return similarPosts.filter((p): p is Post => p !== undefined);

    } catch (error) {
        console.error("Error in findSimilarItemsAction:", error);
        // Returning an empty array on error to ensure the client doesn't break
        return [];
    }
}
