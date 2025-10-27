"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Construction, ArrowLeft, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";

interface ComingSoonProps {
  title: string;
  description?: string;
  category?: string;
  expectedFeatures?: string[];
}

export function ComingSoon({ 
  title, 
  description = "This visualizer is currently under development and will be available soon.",
  category = "Visualizer",
  expectedFeatures = []
}: ComingSoonProps) {
  const router = useRouter();

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => router.back()}
          className="rounded-full"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            {title}
            <Badge variant="secondary" className="ml-2">
              Coming Soon
            </Badge>
          </h1>
          <p className="text-muted-foreground mt-1">{category}</p>
        </div>
      </div>

      {/* Main Card */}
      <Card className="max-w-4xl mx-auto">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="relative w-64 h-64 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
              <Construction className="w-32 h-32 text-primary/40 animate-pulse" />
              <Sparkles className="w-8 h-8 text-yellow-500 absolute top-8 right-8 animate-bounce" />
              <Sparkles className="w-6 h-6 text-blue-500 absolute bottom-12 left-12 animate-bounce delay-75" />
              <Sparkles className="w-7 h-7 text-purple-500 absolute top-16 left-8 animate-bounce delay-150" />
            </div>
          </div>
          <CardTitle className="text-2xl">Under Construction</CardTitle>
          <CardDescription className="text-base mt-2">
            {description}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {expectedFeatures.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-semibold text-lg flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                Expected Features
              </h3>
              <ul className="space-y-2">
                {expectedFeatures.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2 text-muted-foreground">
                    <span className="text-primary mt-1">•</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="bg-muted/50 rounded-lg p-4 space-y-2">
            <p className="text-sm font-medium">📬 Stay Tuned!</p>
            <p className="text-sm text-muted-foreground">
              We're working hard to bring you this visualization. Check back soon or explore other available visualizers in the meantime.
            </p>
          </div>

          <div className="flex justify-center gap-3 pt-2">
            <Button onClick={() => router.push("/dashboard/visualizers")} variant="default">
              Browse All Visualizers
            </Button>
            <Button onClick={() => router.back()} variant="outline">
              Go Back
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
