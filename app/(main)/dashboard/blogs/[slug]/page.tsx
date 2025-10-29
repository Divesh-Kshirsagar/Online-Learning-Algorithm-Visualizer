import { notFound } from "next/navigation";
import { formatDistanceToNow } from "date-fns";
import { Calendar, Clock, ArrowLeft, User } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { getBlogBySlug, getPublishedBlogs } from "@/lib/supabase/queries/blogs";
import { BlogCard } from "@/components/blog/blog-card";

interface BlogDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Generate metadata for SEO
export async function generateMetadata({ params }: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);

  if (!blog) {
    return {
      title: "Blog Not Found",
    };
  }

  const excerpt = blog.content
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .slice(0, 160)
    .trim();

  return {
    title: `${blog.title} - OALV Blog`,
    description: excerpt,
    openGraph: {
      title: blog.title,
      description: excerpt,
      type: "article",
      publishedTime: blog.created_at,
      modifiedTime: blog.updated_at,
      authors: [blog.author?.display_name || "Anonymous"],
      images: blog.image_url ? [blog.image_url] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description: excerpt,
      images: blog.image_url ? [blog.image_url] : [],
    },
  };
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);

  if (!blog || !blog.published) {
    notFound();
  }

  // Calculate reading time
  const wordCount = blog.content.split(/\s+/).length;
  const readingTime = Math.ceil(wordCount / 200);

  // Get author info
  const authorName = blog.author?.display_name || blog.author?.email?.split("@")[0] || "Anonymous";
  const authorInitials = authorName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  // Fetch related blogs (latest 3, excluding current)
  const { data: relatedBlogs } = await getPublishedBlogs({}, 1, 4);
  const filteredRelated = relatedBlogs.filter((b) => b.id !== blog.id).slice(0, 3);

  return (
    <div className="mx-auto max-w-5xl">
      {/* Back Button */}
      <Button asChild variant="ghost" className="mb-6">
        <Link href="/dashboard/blogs">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Blogs
        </Link>
      </Button>

      {/* Article Header */}
      <article className="space-y-8">
        {/* Title & Meta */}
        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{blog.title}</h1>

          <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <time dateTime={blog.created_at}>
                {formatDistanceToNow(new Date(blog.created_at), { addSuffix: true })}
              </time>
            </div>
            <Separator orientation="vertical" className="h-4" />
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>{readingTime} min read</span>
            </div>
          </div>
        </div>

        {/* Featured Image */}
        {blog.image_url && (
          <div className="aspect-video overflow-hidden rounded-lg border bg-muted">
            <img
              src={blog.image_url}
              alt={blog.title}
              className="h-full w-full object-cover"
            />
          </div>
        )}

        {/* Author Card */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16">
                <AvatarImage src={blog.author?.photo_url || undefined} alt={authorName} />
                <AvatarFallback className="text-lg">{authorInitials}</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm text-muted-foreground">Written by</p>
                <p className="text-lg font-semibold">{authorName}</p>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Blog Content */}
        <Card>
          <CardContent className="prose prose-slate dark:prose-invert max-w-none pt-6">
            <div dangerouslySetInnerHTML={{ __html: blog.content }} />
          </CardContent>
        </Card>

        {/* Related Blogs */}
        {filteredRelated.length > 0 && (
          <div className="space-y-6 border-t pt-12">
            <h2 className="text-2xl font-bold">Related Articles</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredRelated.map((relatedBlog) => (
                <BlogCard key={relatedBlog.id} blog={relatedBlog} />
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
