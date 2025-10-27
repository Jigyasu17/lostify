import { Header } from "@/components/header";
import { PostCard } from "@/components/post-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getPosts } from "@/lib/data";
import { PlusCircle } from "lucide-react";
import Link from "next/link";

export default async function DashboardPage() {
  // In a real app, this would fetch posts for the currently logged-in user.
  const myPosts = (await getPosts()).slice(0, 4);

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
                {myPosts.length > 0 ? (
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
