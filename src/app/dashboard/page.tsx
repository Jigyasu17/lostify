
'use client';
import { Header } from "@/components/header";
import { PostCard } from "@/components/post-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useUser, useFirestore, useMemoFirebase } from "@/firebase";
import { useCollection } from "@/firebase/firestore/use-collection";
import { Post } from "@/lib/types";
import { collection, query, where } from "firebase/firestore";
import { PlusCircle, Loader2 } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const myPostsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(collection(firestore, 'posts'), where('reporterId', '==', user.uid));
  }, [firestore, user]);

  const { data: myPosts, isLoading: isLoadingPosts } = useCollection<Post>(myPostsQuery);

  if (isUserLoading) {
    return (
        <div className="flex min-h-screen w-full flex-col">
            <Header />
            <div className="flex flex-1 items-center justify-center">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
        </div>
    )
  }

  if (!user) {
    return (
        <div className="flex min-h-screen w-full flex-col">
            <Header />
            <main className="flex-1 py-12 md:py-16">
                <div className="container mx-auto max-w-xl px-4 md:px-6">
                    <Card className="text-center">
                        <CardHeader>
                            <CardTitle>Please Log In</CardTitle>
                            <CardDescription>You need to be logged in to view your dashboard.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Button asChild>
                                <Link href="/login">Log In</Link>
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </main>
        </div>
    )
  }

  const isLoading = isLoadingPosts;

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between mb-8">
            <div className="space-y-1">
              <h1 className="text-3xl font-bold font-headline">My Dashboard</h1>
              <p className="text-muted-foreground">Manage your lost and found items.</p>
            </div>
            <Button asChild>
              <Link href="/posts/new">
                <PlusCircle className="mr-2 h-4 w-4" />
                New Post
              </Link>
            </Button>
          </div>
          <Card>
            <CardHeader>
                <CardTitle>My Posts</CardTitle>
                <CardDescription>A list of items you've reported.</CardDescription>
            </CardHeader>
            <CardContent>
                {isLoading ? (
                    <div className="flex justify-center py-12">
                        <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    </div>
                ) : myPosts && myPosts.length > 0 ? (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {myPosts.map((post) => (
                            <PostCard key={post.id} post={post} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12 border-2 border-dashed rounded-lg">
                        <h3 className="text-lg font-semibold">No posts yet</h3>
                        <p className="text-muted-foreground mt-1">Click "New Post" to report an item.</p>
                    </div>
                )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
