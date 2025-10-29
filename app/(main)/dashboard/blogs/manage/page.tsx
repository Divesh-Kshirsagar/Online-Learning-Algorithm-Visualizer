/**
 * Admin Blog Management Page
 * Allows admins to view, edit, and delete all blogs (including unpublished)
 */

import { createClient } from "@/lib/supabase/server";
import { getAllBlogs } from "@/lib/supabase/queries/blogs";
import { redirect } from "next/navigation";
import { Metadata } from "next";
import { BookOpen, Eye, EyeOff, Pencil, Trash2, Plus } from "lucide-react";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import type { BlogFilters } from "@/types/blog";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AdminBlogActions } from "@/components/blog/admin-blog-actions";

export const metadata: Metadata = {
  title: "Manage Blogs - Admin",
  description: "Admin panel for managing all blog posts",
};

interface AdminBlogPageProps {
  searchParams: Promise<{
    search?: string;
    status?: "all" | "published" | "draft";
    sort?: string;
    page?: string;
  }>;
}

export default async function AdminBlogManagePage({
  searchParams,
}: AdminBlogPageProps) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login");
  }

  // Check if user is admin
  const { data: profile } = await supabase
    .from("user_profiles")
    .select("is_admin")
    .eq("id", user.id)
    .single();

  if (!profile?.is_admin) {
    redirect("/dashboard/blogs");
  }

  const params = await searchParams;
  const search = params.search || "";
  const status = params.status || "all";
  const sortBy = (params.sort || "created_at") as "created_at" | "updated_at" | "title";
  const page = Number(params.page) || 1;
  const pageSize = 20;

  // Build filters
  const filters: BlogFilters = {
    sortBy,
    sortOrder: "desc",
  };

  if (search) {
    filters.search = search;
  }

  if (status === "published") {
    filters.published = true;
  } else if (status === "draft") {
    filters.published = false;
  }

  const { data: blogs, total, totalPages } = await getAllBlogs(filters, page, pageSize);

  // Calculate stats
  const allBlogsResponse = await getAllBlogs({}, 1, 1000); // Get all for stats
  const totalBlogs = allBlogsResponse.total;
  const publishedCount = allBlogsResponse.data.filter((b) => b.published).length;
  const draftCount = allBlogsResponse.data.filter((b) => !b.published).length;

  return (
    <div className="container mx-auto py-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Manage Blogs</h1>
          <p className="text-muted-foreground mt-2">
            Admin panel for managing all blog posts
          </p>
        </div>
        <Button asChild>
          <Link href="/dashboard/blogs/new">
            <Plus className="w-4 h-4 mr-2" />
            New Blog
          </Link>
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Blogs
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              <span className="text-2xl font-bold">{totalBlogs}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Published
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Eye className="w-5 h-5 text-green-600" />
              <span className="text-2xl font-bold">{publishedCount}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Drafts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <EyeOff className="w-5 h-5 text-orange-600" />
              <span className="text-2xl font-bold">{draftCount}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filters</CardTitle>
          <CardDescription>Search and filter blog posts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <Input
                placeholder="Search by title or content..."
                defaultValue={search}
                name="search"
                form="filter-form"
              />
            </div>
            <div>
              <Select defaultValue={status} name="status">
                <SelectTrigger>
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Blogs</SelectItem>
                  <SelectItem value="published">Published Only</SelectItem>
                  <SelectItem value="draft">Drafts Only</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Select defaultValue={sortBy} name="sort">
                <SelectTrigger>
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="created_at">Newest First</SelectItem>
                  <SelectItem value="updated_at">Recently Updated</SelectItem>
                  <SelectItem value="title">Title (A-Z)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Blogs Table */}
      <Card>
        <CardHeader>
          <CardTitle>
            All Blogs ({total} {total === 1 ? "blog" : "blogs"})
          </CardTitle>
          <CardDescription>
            Page {page} of {totalPages}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {blogs.length === 0 ? (
            <div className="text-center py-12">
              <BookOpen className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No blogs found</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Author</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead>Updated</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {blogs.map((blog) => (
                    <TableRow key={blog.id}>
                      <TableCell className="font-medium">
                        <Link
                          href={`/dashboard/blogs/${blog.slug}`}
                          className="hover:underline"
                        >
                          {blog.title}
                        </Link>
                      </TableCell>
                      <TableCell>
                        {blog.author?.display_name || blog.author?.email || "Unknown"}
                      </TableCell>
                      <TableCell>
                        <Badge variant={blog.published ? "default" : "secondary"}>
                          {blog.published ? (
                            <span className="flex items-center gap-1">
                              <Eye className="w-3 h-3" />
                              Published
                            </span>
                          ) : (
                            <span className="flex items-center gap-1">
                              <EyeOff className="w-3 h-3" />
                              Draft
                            </span>
                          )}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {formatDistanceToNow(new Date(blog.created_at), {
                          addSuffix: true,
                        })}
                      </TableCell>
                      <TableCell>
                        {formatDistanceToNow(new Date(blog.updated_at), {
                          addSuffix: true,
                        })}
                      </TableCell>
                      <TableCell className="text-right">
                        <AdminBlogActions blogId={blog.id} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2">
          {page > 1 && (
            <Button variant="outline" asChild>
              <Link
                href={`/dashboard/blogs/manage?page=${page - 1}${search ? `&search=${search}` : ""}${status !== "all" ? `&status=${status}` : ""}${sortBy !== "created_at" ? `&sort=${sortBy}` : ""}`}
              >
                Previous
              </Link>
            </Button>
          )}
          <span className="flex items-center px-4">
            Page {page} of {totalPages}
          </span>
          {page < totalPages && (
            <Button variant="outline" asChild>
              <Link
                href={`/dashboard/blogs/manage?page=${page + 1}${search ? `&search=${search}` : ""}${status !== "all" ? `&status=${status}` : ""}${sortBy !== "created_at" ? `&sort=${sortBy}` : ""}`}
              >
                Next
              </Link>
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
