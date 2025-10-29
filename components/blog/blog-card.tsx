import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { Calendar, Clock } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import type { BlogWithAuthor } from "@/types/database";

interface BlogCardProps {
  blog: BlogWithAuthor;
  showAuthor?: boolean;
}

export function BlogCard({ blog, showAuthor = true }: BlogCardProps) {
  // Extract plain text excerpt from HTML content
  const excerpt = blog.content
    .replace(/<[^>]*>/g, "") // Remove HTML tags
    .replace(/&nbsp;/g, " ") // Replace &nbsp; with space
    .slice(0, 150)
    .trim() + (blog.content.length > 150 ? "..." : "");

  // Calculate reading time (average 200 words per minute)
  const wordCount = blog.content.split(/\s+/).length;
  const readingTime = Math.ceil(wordCount / 200);

  // Get author name and initials
  const authorName = blog.author?.display_name || blog.author?.email?.split("@")[0] || "Anonymous";
  const authorInitials = authorName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <Link href={`/dashboard/blogs/${blog.slug}`} className="group">
      <Card className="flex h-full flex-col overflow-hidden transition-all hover:shadow-lg hover:shadow-primary/10">
        {/* Featured Image */}
        {blog.image_url && (
          <div className="aspect-video overflow-hidden bg-muted">
            <img
              src={blog.image_url}
              alt={blog.title}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        )}

        {/* Content */}
        <CardHeader className="flex-1">
          <div className="mb-3 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              <time dateTime={blog.created_at}>
                {formatDistanceToNow(new Date(blog.created_at), { addSuffix: true })}
              </time>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>{readingTime} min read</span>
            </div>
            {!blog.published && (
              <Badge variant="secondary" className="ml-auto">
                Draft
              </Badge>
            )}
          </div>

          <CardTitle className="line-clamp-2 transition-colors group-hover:text-primary">
            {blog.title}
          </CardTitle>
          
          <CardDescription className="line-clamp-3 text-base">
            {excerpt}
          </CardDescription>
        </CardHeader>

        {/* Author Info */}
        {showAuthor && (
          <CardFooter className="border-t pt-4">
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarImage src={blog.author?.photo_url || undefined} alt={authorName} />
                <AvatarFallback className="text-xs">{authorInitials}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="text-sm font-medium">{authorName}</p>
                <p className="text-xs text-muted-foreground">Author</p>
              </div>
            </div>
          </CardFooter>
        )}
      </Card>
    </Link>
  );
}
