import React, { Suspense, lazy } from "react";
import SkeletonHero from "@/components/SkeletonHero";
import SkeletonAbout from "@/components/SkeletonAbout";
import SkeletonChefs from "@/components/SkeletonChefs";
import SkeletonFooter from "@/components/SkeletonFooter";

const Header = lazy(() => import("@/components/Header"));
const Footer = lazy(() => import("@/components/Footer"));
const Hero = lazy(() => import("@/components/Hero"));
const About = lazy(() => import("@/components/About"));
const Chefs = lazy(() => import("@/components/Chefs"));

// Define the main sections of the homepage for easy customization and reordering
const SECTIONS = [
  { id: "hero", Component: Hero, Skeleton: SkeletonHero },
  { id: "about", Component: About, Skeleton: SkeletonAbout },
  { id: "chefs", Component: Chefs, Skeleton: SkeletonChefs },
];

const HomePage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Top navigation header */}
      <Suspense fallback={<div className="min-h-[10rem] flex items-center justify-center bg-background"><div className="loader"></div></div>}>
        <Header />
      </Suspense>

      {/* Render all page sections in defined order */}
      {SECTIONS.map(({ id, Component, Skeleton }) => (
        <section key={id} id={id}>
          <Suspense fallback={<Skeleton />}>
            <Component />
          </Suspense>
        </section>
      ))}

      {/* Page footer */}
      <Suspense fallback={<SkeletonFooter />}>
        <Footer />
      </Suspense>
    </div>
  );
};

export default HomePage;
