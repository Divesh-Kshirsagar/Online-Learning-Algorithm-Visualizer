"use client";

import { ArrowRight, Play, Sparkles } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-32">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(45rem_50rem_at_top,theme(colors.indigo.100),white)] dark:bg-[radial-gradient(45rem_50rem_at_top,theme(colors.indigo.950),black)] opacity-20" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          {/* Badge */}
          <Badge variant="secondary" className="mb-4 gap-2 px-4 py-2">
            <Sparkles className="h-4 w-4" />
            <span>15+ Interactive Algorithm Visualizations</span>
          </Badge>

          {/* Main heading */}
          <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-6xl">
            Master Algorithms Through{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent dark:from-indigo-400 dark:to-violet-400">
              Interactive Visualization
            </span>
          </h1>

          {/* Subheading */}
          <p className="mb-10 text-lg leading-8 text-muted-foreground sm:text-xl">
            Watch algorithms come to life with step-by-step visualizations. Perfect for students,
            developers, and anyone wanting to understand how algorithms really work.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg" className="gap-2">
              <Link href="/auth/sign-up">
                <Play className="h-5 w-5" />
                Start Learning Free
              </Link>
            </Button>

            <Button asChild size="lg" variant="outline" className="gap-2">
              <Link href="/dashboard/visualizers">
                Explore Visualizers
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </div>

          {/* Social proof */}
          <p className="mt-8 text-sm text-muted-foreground">
            Trusted by developers from{" "}
            <span className="font-semibold text-foreground">100+ universities</span> worldwide
          </p>
        </div>

        {/* Visual preview - Interactive demo */}
        <div className="relative mx-auto mt-16 max-w-5xl">
          <div className="rounded-xl border bg-card p-2 shadow-2xl">
            <div className="aspect-video rounded-lg bg-gradient-to-br from-indigo-50 to-violet-50 dark:from-indigo-950 dark:to-violet-950 p-8">
              {/* Demo visualization - Array sorting preview */}
              <div className="flex h-full flex-col items-center justify-center gap-4">
                <div className="flex items-end gap-1">
                  {[64, 34, 25, 12, 22, 11, 90].map((height, idx) => (
                    <div
                      key={idx}
                      className="w-12 rounded-t-md bg-gradient-to-t from-indigo-600 to-violet-600 transition-all hover:from-indigo-500 hover:to-violet-500"
                      style={{ height: `${height}px` }}
                    />
                  ))}
                </div>
                <p className="text-sm font-medium text-muted-foreground">
                  Interactive Algorithm Visualization
                </p>
              </div>
            </div>
          </div>

          {/* Decorative elements */}
          <div className="absolute -left-4 -top-4 h-20 w-20 rounded-full bg-indigo-500/10 blur-3xl" />
          <div className="absolute -bottom-4 -right-4 h-32 w-32 rounded-full bg-violet-500/10 blur-3xl" />
        </div>
      </div>
    </section>
  );
}
