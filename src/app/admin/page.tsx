'use client';

import { useMemo } from 'react';
import { Header } from "@/components/header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, where, orderBy } from "firebase/firestore";
import { format } from "date-fns";
import { Check, X, FileText, Users, Briefcase, Loader2 } from "lucide-react";
import type { Post, User } from "@/lib/types";

export default function AdminPage() {
    const firestore = useFirestore();

    const postsQuery = useMemoFirebase(() => {
        if (!firestore) return null;
        return collection(firestore, 'posts');
    }, [firestore]);

    const usersQuery = useMemoFirebase(() => {
        if (!firestore) return null;
        return collection(firestore, 'users');
    }, [firestore]);

    const { data: allPosts, isLoading: isLoadingPosts } = useCollection<Post>(postsQuery);
    const { data: allUsers, isLoading: isLoadingUsers } = useCollection<User>(usersQuery);

    const unverifiedPosts = useMemo(() => allPosts?.filter(p => !p.isVerified) || [], [allPosts]);
    const recoveredPosts = useMemo(() => allPosts?.filter(p => p.status === 'Recovered') || [], [allPosts]);

    const stats = [
        { title: "Total Posts", value: allPosts?.length ?? '...', icon: FileText, color: "text-blue-500" },
        { title: "Total Users", value: allUsers?.length ?? '...', icon: Users, color: "text-green-500" },
        { title: "Recovered Items", value: recoveredPosts.length, icon: Briefcase, color: "text-yellow-500" },
        { title: "Pending Approval", value: unverifiedPosts.length, icon: Check, color: "text-red-500" },
    ];
    
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 py-12 md:py-16 bg-muted/40">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-8 space-y-1">
            <h1 className="text-3xl font-bold font-headline">Admin Panel</h1>
            <p className="text-muted-foreground">Moderate posts and view site analytics.</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
            {stats.map(stat => (
                <Card key={stat.title}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                        <stat.icon className={`h-4 w-4 text-muted-foreground ${stat.color}`} />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stat.value}</div>
                    </CardContent>
                </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
                <CardTitle>Pending Approval</CardTitle>
                <CardDescription>Review and approve or reject new posts.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Item</TableHead>
                            <TableHead>Reporter</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {isLoadingPosts ? (
                             <TableRow>
                                <TableCell colSpan={4} className="text-center py-12">
                                    <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
                                </TableCell>
                            </TableRow>
                        ) : unverifiedPosts.map(post => (
                            <TableRow key={post.id}>
                                <TableCell>
                                    <div className="font-medium">{post.title}</div>
                                    <div className="text-sm text-muted-foreground">{post.category}</div>
                                </TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        <Avatar className="h-8 w-8">
                                            <AvatarImage src={`https://i.pravatar.cc/150?u=${post.reporterId}`} />
                                            <AvatarFallback>{post.reporterId.charAt(0).toUpperCase()}</AvatarFallback>
                                        </Avatar>
                                        <span>{allUsers?.find(u => u.id === post.reporterId)?.name || post.reporterId}</span>
                                    </div>
                                </TableCell>
                                <TableCell>{post.createdAt ? format(new Date((post.createdAt as any).seconds * 1000), "PPP") : 'N/A'}</TableCell>
                                <TableCell className="text-right">
                                    <div className="flex gap-2 justify-end">
                                        <Button variant="outline" size="sm" className="bg-green-100 text-green-800 hover:bg-green-200">
                                            <Check className="h-4 w-4 mr-1" /> Approve
                                        </Button>
                                        <Button variant="outline" size="sm" className="bg-red-100 text-red-800 hover:bg-red-200">
                                            <X className="h-4 w-4 mr-1" /> Reject
                                        </Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                         {!isLoadingPosts && unverifiedPosts.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={4} className="text-center py-12">
                                    No posts pending approval.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
