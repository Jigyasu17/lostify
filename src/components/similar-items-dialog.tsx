"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import type { Post } from "@/lib/types";
import { PostCard } from "./post-card";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface SimilarItemsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: Post[];
}

export function SimilarItemsDialog({ open, onOpenChange, items }: SimilarItemsDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[800px]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-headline">Wait! Is this your item?</DialogTitle>
          <DialogDescription>
            Our AI found some items that look similar to the one you're reporting. Please take a look before creating a new post.
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[60vh] overflow-y-auto p-1">
            {items.map((item) => (
                <PostCard key={item.id} post={item} />
            ))}
        </div>
        <div className="flex justify-end gap-4 mt-4">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
                None of these are mine
            </Button>
            <Button asChild>
                <Link href={`/posts/${items[0]?.id}`}>
                    Yes, check details <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
            </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
