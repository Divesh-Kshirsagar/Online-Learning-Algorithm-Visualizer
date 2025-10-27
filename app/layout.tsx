import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const defaultUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(defaultUrl),
  title: {
    default: "OALV - Online Algorithm Learning Visualizer",
    template: "%s | OALV"
  },
  description: "Master algorithms through interactive step-by-step visualizations. Explore sorting, searching, graph traversal, dynamic programming, and data structures with real-time animations and educational insights.",
  keywords: [
    "algorithm visualizer",
    "data structures",
    "sorting algorithms",
    "graph algorithms",
    "dynamic programming",
    "binary search tree",
    "heap visualization",
    "pathfinding algorithms",
    "learning platform",
    "computer science education"
  ],
  authors: [{ name: "Divesh Sanjay Kshirsagar" }],
  creator: "OALV",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: defaultUrl,
    title: "OALV - Online Algorithm Learning Visualizer",
    description: "Master algorithms through interactive step-by-step visualizations. Explore sorting, searching, graph traversal, and more.",
    siteName: "OALV",
  },
  twitter: {
    card: "summary_large_image",
    title: "OALV - Online Algorithm Learning Visualizer",
    description: "Master algorithms through interactive step-by-step visualizations.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  display: "swap",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.className} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
