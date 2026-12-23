import { lazy, Suspense } from "react";
import { Navbar } from "@/components/portfolio/navbar";
import { Hero } from "@/components/portfolio/hero";

const BelowFold = lazy(() => import("@/components/portfolio/below-fold"));

export default function Home() {
  return (
    <div className="min-h-screen w-full">
      <Navbar />
      <Hero />
      <Suspense fallback={null}>
        <BelowFold />
      </Suspense>
    </div>
  );
}
