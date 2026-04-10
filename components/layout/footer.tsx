"use client";

import { motion } from 'framer-motion';
import { Instagram, Twitter, Facebook, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-cream border-t border-beige px-6 py-24 md:py-32">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-8">
          {/* Brand Info */}
          <div className="md:col-span-4">
            <h2 className="text-espresso font-serif text-3xl mb-8 tracking-tighter uppercase">L'ARÔME</h2>
            <p className="text-muted-foreground font-sans text-sm max-w-xs mb-8 leading-relaxed">
              Redefining the digital coffee experience. Sourced with integrity, roasted with precision, delivered with luxury.
            </p>
            <div className="flex space-x-6 text-espresso">
              <Instagram size={20} className="hover:text-gold cursor-pointer transition-colors" />
              <Twitter size={20} className="hover:text-gold cursor-pointer transition-colors" />
              <Facebook size={20} className="hover:text-gold cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Links */}
          <div className="md:col-span-2">
            <h3 className="text-espresso font-sans text-xs uppercase tracking-[0.3em] mb-8">Shop</h3>
            <ul className="space-y-4">
              {['Single Origin', 'Blends', 'Equipment', 'Subscibe'].map((link) => (
                <li key={link}>
                  <Link href="#" className="text-muted-foreground text-sm hover:text-espresso transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-espresso font-sans text-xs uppercase tracking-[0.3em] mb-8">Company</h3>
            <ul className="space-y-4">
              {['Our Story', 'Sustainability', 'Brew Guides', 'Journal'].map((link) => (
                <li key={link}>
                  <Link href="#" className="text-muted-foreground text-sm hover:text-espresso transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-4">
            <h3 className="text-espresso font-sans text-xs uppercase tracking-[0.3em] mb-8">Elevate Your Morning</h3>
            <p className="text-muted-foreground text-sm mb-8">Join the inner circle for rare drops and brewing secrets.</p>
            <div className="relative group">
              <input 
                type="email" 
                placeholder="Email Address"
                className="w-full bg-transparent border-b border-beige py-3 text-espresso focus:outline-none focus:border-gold transition-colors font-sans text-sm placeholder:text-muted-foreground/50"
              />
              <button className="absolute right-0 top-1/2 -translate-y-1/2 text-gold group-hover:translate-x-1 transition-transform">
                <ArrowUpRight size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-24 pt-8 border-t border-beige flex flex-col md:flex-row justify-between items-center text-[10px] text-muted-foreground uppercase tracking-widest font-sans space-y-4 md:space-y-0">
          <div>© 2026 L'Arôme Artisans. All Rights Reserved.</div>
          <div className="flex space-x-8">
            <Link href="#" className="hover:text-espresso transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-espresso transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-espresso transition-colors">Shipping</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
