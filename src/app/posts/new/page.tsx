import { PostForm } from "@/components/post-form";
import { Header } from "@/components/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { createPost } from "@/app/actions";

export default function NewPostPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 py-12 md:py-16">
        <div className="container mx-auto max-w-3xl px-4 md:px-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl font-headline">Report an Item</CardTitle>
              <CardDescription>
                Fill out the details below for the item you've lost or found. The more details, the better!
              </CardDescription>
            </CardHeader>
            <CardContent>
                <PostForm handleSubmit={createPost} />
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
