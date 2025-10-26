import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { Calendar, ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { getLatestBlogs } from "@/lib/supabase/queries/blogs";

export async function LatestBlogs() {
  const blogs = await getLatestBlogs(3);

  if (blogs.length === 0) {
    return null;
  }

  return (
    <section className="py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Latest from Our Blog</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Insights, tutorials, and deep dives into algorithms and data structures
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog) => {
            const excerpt = blog.content.replace(/<[^>]*>/g, "").slice(0, 150) + "...";
            const authorName = blog.author?.display_name || blog.author?.email.split("@")[0] || "Anonymous";
            const authorInitials = authorName
              .split(" ")
              .map((n) => n[0])
              .join("")
              .toUpperCase()
              .slice(0, 2);

            return (
              <Card key={blog.id} className="flex flex-col overflow-hidden transition-all hover:shadow-lg">
                {/* Blog image */}
                {blog.image_url && (
                  <div className="aspect-video overflow-hidden bg-muted">
                    <img
                      src={blog.image_url}
                      alt={blog.title}
                      className="h-full w-full object-cover transition-transform hover:scale-105"
                    />
                  </div>
                )}

                <CardHeader className="flex-1">
                  <div className="mb-3 flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <time dateTime={blog.created_at}>
                      {formatDistanceToNow(new Date(blog.created_at), { addSuffix: true })}
                    </time>
                  </div>
                  <CardTitle className="line-clamp-2">{blog.title}</CardTitle>
                  <CardDescription className="line-clamp-3 text-base">{excerpt}</CardDescription>
                </CardHeader>

                <CardFooter className="flex items-center justify-between border-t pt-4">
                  <div className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={blog.author?.photo_url || undefined} alt={authorName} />
                      <AvatarFallback className="text-xs">{authorInitials}</AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-medium">{authorName}</span>
                  </div>

                  <Button asChild variant="ghost" size="sm" className="gap-1">
                    <Link href={`/dashboard/blogs/${blog.slug}`}>
                      Read
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Button asChild variant="outline" size="lg">
            <Link href="/dashboard/blogs">View All Posts</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
