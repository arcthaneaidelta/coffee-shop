"use client";

import { motion } from 'framer-motion';
import { Check, ArrowRight, Package, Calendar } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/layout/navbar';
import Footer from '@/components/layout/footer';

export default function SuccessPage() {
  return (
    <main className="bg-cream min-h-screen">
      <Navbar />
      
      <section className="pt-48 pb-32 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          {/* Animated Check */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', damping: 12, stiffness: 200 }}
            className="w-24 h-24 bg-espresso text-gold rounded-full flex items-center justify-center mx-auto mb-12 shadow-2xl"
          >
            <Check size={40} />
          </motion.div>

          {/* Text reveal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="space-y-6"
          >
            <span className="text-gold font-sans text-xs tracking-[0.5em] uppercase block">Curated Successfully</span>
            <h1 className="text-espresso font-serif text-5xl md:text-7xl lg:text-8xl tracking-tight leading-none">
              The Journey <br /> <span className="italic text-gold">Has Begun</span>
            </h1>
            <p className="max-w-xl mx-auto text-muted-foreground text-lg font-sans leading-relaxed">
              Your selection is being meticulously packed and nitrogen-flushed to ensure perfection upon arrival.
            </p>
          </motion.div>

          {/* Details Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-8 text-left border border-beige p-12 bg-white rounded-sm"
          >
            <div className="flex items-start space-x-6">
              <div className="w-12 h-12 bg-beige/10 rounded-full flex items-center justify-center text-gold">
                <Package size={20} />
              </div>
              <div>
                <h3 className="text-espresso font-serif text-xl mb-1">Order #LRM-9281</h3>
                <p className="text-muted-foreground text-[10px] uppercase tracking-widest leading-loose">
                   Meticulously tracked and insured.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-6">
              <div className="w-12 h-12 bg-beige/10 rounded-full flex items-center justify-center text-gold">
                <Calendar size={20} />
              </div>
              <div>
                <h3 className="text-espresso font-serif text-xl mb-1">Est. Arrival</h3>
                <p className="text-muted-foreground text-[10px] uppercase tracking-widest leading-loose">
                   Expected within 2-3 business days.
                </p>
              </div>
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="mt-16 flex flex-col md:flex-row items-center justify-center gap-8"
          >
            <Link href="/dashboard/orders" className="text-espresso font-sans text-xs uppercase tracking-[0.3em] font-bold border-b border-espresso/20 pb-1 hover:border-espresso transition-all">
              Track Your Experience
            </Link>
            <Link href="/shop" className="bg-espresso text-cream px-10 py-5 rounded-sm flex items-center space-x-4 hover:bg-gold transition-colors">
              <span className="font-sans text-xs uppercase tracking-widest">Continue Exploring</span>
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
