import { HeroSection } from "@/components/home/hero-section";
import { FeaturesGrid } from "@/components/home/features-grid";
import { AlgorithmCategories } from "@/components/home/algorithm-categories";
import { LatestBlogs } from "@/components/home/latest-blogs";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export const metadata = {
  title: "OALV - Master Algorithms Through Interactive Visualization",
  description:
    "Learn algorithms and data structures through step-by-step interactive visualizations. Perfect for students and developers.",
};

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <FeaturesGrid />
        <AlgorithmCategories />
        <LatestBlogs />
      </main>
      <Footer />
    </div>
  );
}
