"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import LoadingScreen from "@/components/intro/loading-screen";
import Navbar from "@/components/layout/navbar";
import Hero from "@/components/home/hero";
import Showcase from "@/components/home/showcase";
import Story from "@/components/home/story";
import Footer from "@/components/layout/footer";

import PageTransition from "@/components/layout/page-transition";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <main className="relative min-h-screen bg-cream">
      <AnimatePresence mode="wait">
        {loading && (
          <LoadingScreen onComplete={() => setLoading(false)} />
        )}
      </AnimatePresence>

      {!loading && (
        <PageTransition>
          <Navbar />
          <Hero imageUrl="/images/hero.png" />
          <Showcase />
          <Story />
          <Footer />
        </PageTransition>
      )}
    </main>
  );
}


