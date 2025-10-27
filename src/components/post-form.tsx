"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { CalendarIcon, Loader2, Upload } from "lucide-react";
import Image from "next/image";
import { useToast } from "@/hooks/use-toast";
import { findSimilarItemsAction } from "@/app/actions";
import { SimilarItemsDialog } from "./similar-items-dialog";
import { Post } from "@/lib/types";

const postFormSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters long."),
  description: z.string().min(10, "Description must be at least 10 characters long."),
  category: z.enum(["Electronics", "Documents", "Accessories", "Clothing", "Other"]),
  status: z.enum(["Lost", "Found"]),
  location: z.string().min(3, "Location is required."),
  date: z.date(),
  images: z.array(z.string()).min(1, "At least one image is required."),
});

type PostFormValues = z.infer<typeof postFormSchema>;

interface PostFormProps {
    handleSubmit: (data: PostFormValues) => Promise<void>;
}

export function PostForm({ handleSubmit }: PostFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCheckingSimilarity, setIsCheckingSimilarity] = useState(false);
  const [similarItems, setSimilarItems] = useState<Post[]>([]);
  const [showSimilarItemsDialog, setShowSimilarItemsDialog] = useState(false);
  const { toast } = useToast();

  const form = useForm<PostFormValues>({
    resolver: zodResolver(postFormSchema),
    defaultValues: {
      title: "",
      description: "",
      status: "Lost",
      location: "",
      date: new Date(),
      images: [],
    },
  });

  async function onSubmit(data: PostFormValues) {
    setIsSubmitting(true);
    try {
        await handleSubmit(data);
        toast({
            title: "Success!",
            description: "Your post has been submitted for review.",
        });
        form.reset();
    } catch (error) {
        toast({
            title: "Error",
            description: "Something went wrong. Please try again.",
            variant: "destructive"
        });
    } finally {
        setIsSubmitting(false);
    }
  }

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      if (file.size > 2 * 1024 * 1024) {
          toast({ title: "Image too large", description: "Please upload an image smaller than 2MB.", variant: "destructive" });
          return;
      }
      setIsCheckingSimilarity(true);
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = async () => {
        const dataUri = reader.result as string;
        form.setValue("images", [dataUri]); // Using data URI for preview

        try {
            const result = await findSimilarItemsAction({ photoDataUri: dataUri });
            if (result && result.length > 0) {
                setSimilarItems(result);
                setShowSimilarItemsDialog(true);
            } else {
                 toast({ title: "No similar items found", description: "We didn't find any immediate matches for your item."});
            }
        } catch (error) {
            console.error("AI Similarity Check Error:", error);
            toast({ title: "AI Check Failed", description: "Could not perform similarity check at this time.", variant: "destructive"});
        } finally {
            setIsCheckingSimilarity(false);
        }
      };
    }
  };

  const images = form.watch("images");

  return (
    <>
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="status"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Is this item lost or found?</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="Lost">I Lost Something</SelectItem>
                  <SelectItem value="Found">I Found Something</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
            control={form.control}
            name="images"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Item Image</FormLabel>
                <FormControl>
                    <div>
                        <Input
                            type="file"
                            id="image-upload"
                            className="hidden"
                            accept="image/*"
                            onChange={handleImageUpload}
                            disabled={isCheckingSimilarity}
                        />
                        <label
                            htmlFor="image-upload"
                            className={cn(
                                "flex items-center justify-center w-full p-6 border-2 border-dashed rounded-md cursor-pointer hover:border-primary",
                                { "cursor-not-allowed opacity-50": isCheckingSimilarity }
                            )}
                        >
                            {isCheckingSimilarity ? (
                                <div className="flex flex-col items-center gap-2">
                                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                                    <span className="text-sm font-medium">Checking for similar items...</span>
                                </div>
                            ) : images && images.length > 0 ? (
                                <div className="relative w-48 h-32">
                                <Image src={images[0]} alt="Uploaded preview" layout="fill" objectFit="cover" className="rounded-md" />
                                </div>
                            ) : (
                                <div className="flex flex-col items-center gap-2">
                                <Upload className="h-8 w-8 text-muted-foreground" />
                                <span className="text-sm font-medium">Click to upload an image</span>
                                <span className="text-xs text-muted-foreground">PNG, JPG, GIF up to 2MB</span>
                                </div>
                            )}
                        </label>
                    </div>
                </FormControl>
                <FormDescription>
                    Uploading an image will automatically check for similar items.
                </FormDescription>
                <FormMessage />
                </FormItem>
            )}
            />

        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Item Title</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Black Leather Wallet" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Provide as much detail as possible: brand, color, distinguishing marks, etc."
                  rows={5}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Category</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                    <SelectItem value="Electronics">Electronics</SelectItem>
                    <SelectItem value="Documents">Documents</SelectItem>
                    <SelectItem value="Accessories">Accessories</SelectItem>
                    <SelectItem value="Clothing">Clothing</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                </Select>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                    <FormItem className="flex flex-col">
                    <FormLabel>Date Lost/Found</FormLabel>
                    <Popover>
                        <PopoverTrigger asChild>
                        <FormControl>
                            <Button
                            variant={"outline"}
                            className={cn(
                                "pl-3 text-left font-normal",
                                !field.value && "text-muted-foreground"
                            )}
                            >
                            {field.value ? (
                                format(field.value, "PPP")
                            ) : (
                                <span>Pick a date</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                        </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) =>
                            date > new Date() || date < new Date("1900-01-01")
                            }
                            initialFocus
                        />
                        </PopoverContent>
                    </Popover>
                    <FormMessage />
                    </FormItem>
                )}
            />
        </div>

        <FormField
          control={form.control}
          name="location"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Last Known Location</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Central Library, 2nd Floor" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Submit Post
        </Button>
      </form>
    </Form>
    <SimilarItemsDialog 
        open={showSimilarItemsDialog}
        onOpenChange={setShowSimilarItemsDialog}
        items={similarItems}
    />
    </>
  );
}
