import Link from "next/link";
import Image from "next/image";
import { format } from "date-fns";
import { MapPin, Tag } from "lucide-react";

import type { Post } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "./ui/button";

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="p-0">
        <Link href={`/posts/${post.id}`}>
          <div className="relative aspect-video">
            <Image
              src={post.images[0]}
              alt={post.title}
              fill
              className="object-cover"
              data-ai-hint="lost item"
            />
            <Badge
              className={cn(
                "absolute top-3 right-3",
                post.status === "Lost" ? "bg-red-500" : "bg-green-600",
                "text-white"
              )}
            >
              {post.status}
            </Badge>
          </div>
        </Link>
      </CardHeader>
      <CardContent className="flex-1 p-4">
        <CardTitle className="mb-2 text-lg font-headline leading-tight">
          <Link href={`/posts/${post.id}`} className="hover:text-accent">
            {post.title}
          </Link>
        </CardTitle>
        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            <span>{post.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Tag className="h-4 w-4" />
            <span>{post.category}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex justify-between items-center text-xs text-muted-foreground">
        <span>{format(post.createdAt, "MMM d, yyyy")}</span>
        <Button asChild variant="secondary" size="sm">
            <Link href={`/posts/${post.id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
