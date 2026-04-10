"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PRODUCTS } from '@/lib/data';
import ProductCard from '@/components/shop/product-card';
import Navbar from '@/components/layout/navbar';
import Footer from '@/components/layout/footer';
import PageTransition from '@/components/layout/page-transition';

const categories = ['All', 'Single Origin', 'Blends', 'Cold Brew'];

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <PageTransition>
      <main className="bg-cream min-h-screen">
        <Navbar />
        
        {/* Header Section */}
        <section className="pt-48 pb-24 px-6">
          <div className="container mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-beige pb-12">
              <div className="max-w-2xl">
                <span className="text-gold font-sans text-xs tracking-[0.4em] uppercase mb-4 block">
                  The Curated Selection
                </span>
                <h1 className="text-espresso font-serif text-5xl md:text-7xl lg:text-8xl leading-[0.9]">
                  Elevated <br /> Elements
                </h1>
              </div>
              
              {/* Category Filter */}
              <div className="flex flex-wrap gap-8 items-center">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`relative py-2 font-sans text-xs uppercase tracking-widest transition-colors ${
                      activeCategory === cat ? 'text-espresso' : 'text-muted-foreground hover:text-espresso'
                    }`}
                  >
                    {cat}
                    {activeCategory === cat && (
                      <motion.div 
                        layoutId="category-underline"
                        className="absolute -bottom-1 left-0 right-0 h-[1px] bg-gold"
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Product Grid */}
        <section className="py-24 px-6">
          <div className="container mx-auto">
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24"
            >
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        <Footer />
      </main>
    </PageTransition>
  );
}


