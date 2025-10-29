import { BookOpen, FileText } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BlogCard } from "@/components/blog/blog-card";
import { BlogFilters } from "@/components/blog/blog-filters";
import { BlogPagination } from "@/components/blog/blog-pagination";
import { getPublishedBlogs } from "@/lib/supabase/queries/blogs";
import type { BlogFilters as BlogFiltersType } from "@/types/blog";

export const metadata = {
  title: "Blogs - OALV",
  description: "Explore articles and tutorials about algorithms, data structures, and programming concepts.",
};

interface BlogsPageProps {
  searchParams: Promise<{
    page?: string;
    search?: string;
    sort?: "created_at" | "updated_at" | "title";
  }>;
}

export default async function BlogsPage({ searchParams }: BlogsPageProps) {
  const params = await searchParams;
  const page = parseInt(params.page || "1", 10);
  const search = params.search;
  const sortBy = params.sort || "created_at";

  // Build filters
  const filters: BlogFiltersType = {
    search,
    sortBy,
    sortOrder: "desc",
  };

  // Fetch published blogs
  const { data: blogs, total, totalPages } = await getPublishedBlogs(filters, page, 12);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Blogs & Learning Resources</h1>
        <p className="mt-2 text-muted-foreground">
          Deep dive into algorithms, data structures, and programming concepts
        </p>
      </div>

      {/* Filters */}
      <BlogFilters />

      {/* Blog Grid or Empty State */}
      {blogs.length > 0 ? (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {blogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>

          {/* Pagination */}
          <BlogPagination currentPage={page} totalPages={totalPages} totalItems={total} />
        </>
      ) : (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              {search ? <FileText className="h-5 w-5" /> : <BookOpen className="h-5 w-5" />}
              <CardTitle>{search ? "No Results Found" : "No Blogs Yet"}</CardTitle>
            </div>
            <CardDescription>
              {search
                ? `No blogs found matching "${search}". Try a different search term.`
                : "Educational blog posts about algorithms, data structures, and best practices coming soon!"}
            </CardDescription>
          </CardHeader>
          {!search && (
            <CardContent>
              <p className="text-sm text-muted-foreground">
                We're preparing comprehensive tutorials and articles to help you master algorithms.
                Check back soon!
              </p>
            </CardContent>
          )}
        </Card>
      )}
    </div>
  );
}
