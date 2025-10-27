import { Header } from "@/components/header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { getPostById, getUserById } from "@/lib/data";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { Calendar, Mail, MapPin, Tag, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function PostDetailsPage({ params }: { params: { id: string } }) {
  const post = await getPostById(params.id);
  if (!post) {
    notFound();
  }
  const reporter = await getUserById(post.reporterId);

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 py-12 md:py-16 lg:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
            <div className="lg:col-span-2 space-y-8">
              <div className="space-y-4">
                <Badge
                  className={cn(
                    "w-fit",
                    post.status === "Lost" ? "bg-red-500" : "bg-green-600",
                    "text-white"
                  )}
                >
                  {post.status}
                </Badge>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-headline">{post.title}</h1>
              </div>

              <Carousel className="w-full">
                <CarouselContent>
                  {post.images.map((img, index) => (
                    <CarouselItem key={index}>
                      <div className="relative aspect-video w-full">
                        <Image
                          src={img}
                          alt={`${post.title} - image ${index + 1}`}
                          fill
                          className="rounded-lg object-cover"
                        />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="ml-16" />
                <CarouselNext className="mr-16" />
              </Carousel>
              
              <Card>
                <CardHeader>
                    <CardTitle>Description</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-foreground/80">{post.description}</p>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle>Item Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <Calendar className="h-5 w-5 mt-1 text-muted-foreground" />
                    <div>
                      <p className="font-semibold">Date</p>
                      <p className="text-muted-foreground">{format(post.createdAt, "PPP")}</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <MapPin className="h-5 w-5 mt-1 text-muted-foreground" />
                    <div>
                      <p className="font-semibold">Location</p>
                      <p className="text-muted-foreground">{post.location}</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <Tag className="h-5 w-5 mt-1 text-muted-foreground" />
                    <div>
                      <p className="font-semibold">Category</p>
                      <p className="text-muted-foreground">{post.category}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {reporter && (
                 <Card>
                 <CardHeader>
                   <CardTitle>Reported By</CardTitle>
                 </CardHeader>
                 <CardContent>
                    <div className="flex items-center space-x-4">
                        <Avatar>
                            <AvatarImage src={reporter.avatarUrl} alt={reporter.name} />
                            <AvatarFallback>{reporter.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-semibold">{reporter.name}</p>
                            <p className="text-sm text-muted-foreground">Member</p>
                        </div>
                    </div>
                 </CardContent>
               </Card>
              )}

              <Card>
                <CardHeader>
                  <CardTitle>Contact Reporter</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">Your contact information will remain anonymous.</p>
                    <div className="space-y-2">
                        <Label htmlFor="contact-email">Your Email (for response)</Label>
                        <Input id="contact-email" placeholder="you@example.com" type="email" />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="contact-message">Message</Label>
                        <Textarea id="contact-message" placeholder="I think I found your item..." />
                    </div>
                    <Button className="w-full">
                        <Mail className="mr-2 h-4 w-4" /> Send Message
                    </Button>
                </CardContent>
              </Card>

            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
