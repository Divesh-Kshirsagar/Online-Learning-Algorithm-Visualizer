import { Zap, Eye, Code2, Users } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: Eye,
    title: "Visual Learning",
    description:
      "Watch algorithms execute step-by-step with beautiful, interactive visualizations that make complex concepts simple to understand.",
  },
  {
    icon: Zap,
    title: "Instant Feedback",
    description:
      "Control playback speed, step through each operation, and see exactly what's happening at every stage of the algorithm.",
  },
  {
    icon: Code2,
    title: "Multiple Languages",
    description:
      "View implementation examples in Python, JavaScript, Java, and C++ to learn the algorithm in your preferred language.",
  },
  {
    icon: Users,
    title: "Learn at Your Pace",
    description:
      "From beginner sorting algorithms to advanced graph traversals, progress through curated lessons designed for all skill levels.",
  },
];

export function FeaturesGrid() {
  return (
    <section className="py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Everything you need to master algorithms
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A comprehensive platform designed to make algorithm learning intuitive and engaging
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
          {features.map((feature) => (
            <Card key={feature.title} className="border-2 transition-colors hover:border-primary/50">
              <CardHeader>
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
