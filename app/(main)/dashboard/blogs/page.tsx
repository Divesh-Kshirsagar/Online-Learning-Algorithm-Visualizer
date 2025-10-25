import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen } from "lucide-react";

export default function BlogsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Blogs & Learning Resources</h2>
        <p className="text-muted-foreground">
          Deep dive into algorithms and data structures
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            <CardTitle>Coming Soon</CardTitle>
          </div>
          <CardDescription>
            Educational blog posts about algorithms, data structures, and best practices
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            We're preparing comprehensive tutorials and articles to help you master algorithms.
            Check back soon!
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
