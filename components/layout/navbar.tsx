"use client";

import { motion, useScroll, useTransform } from 'framer-motion';
import { ShoppingBag, User, Search, Menu } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useShopStore } from '@/lib/store';

export default function Navbar() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const { toggleCart, cart } = useShopStore();

  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  
  const backgroundColor = useTransform(
    scrollY,
    [0, 50],
    ["rgba(249, 245, 242, 0)", "rgba(249, 245, 242, 0.8)"]
  );

  const backdropFilter = useTransform(
    scrollY,
    [0, 50],
    ["blur(0px)", "blur(12px)"]
  );

  useEffect(() => {
    return scrollY.onChange((latest) => {
      setIsScrolled(latest > 50);
    });
  }, [scrollY]);

  return (
    <motion.nav
      style={{ backgroundColor, backdropFilter, WebkitBackdropFilter: backdropFilter }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'py-4 border-b border-beige/20' : 'py-8'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Mobile Menu */}
        <button className="md:hidden text-espresso">
          <Menu size={24} />
        </button>

        {/* Links - Left */}
        <div className="hidden md:flex items-center space-x-8">
          {['Shop', 'Story', 'Sustainability'].map((item) => (
            <Link 
              key={item} 
              href={`/${item.toLowerCase()}`}
              className="text-espresso font-sans text-sm uppercase tracking-widest hover:text-gold transition-colors relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gold transition-all group-hover:w-full" />
            </Link>
          ))}
        </div>

        {/* Logo */}
        <Link href="/" className="absolute left-1/2 -translate-x-1/2 text-espresso font-serif text-2xl tracking-tighter">
          L'ARÔME
        </Link>

        {/* Icons - Right */}
        <div className="flex items-center space-x-6">
          <button className="text-espresso hover:text-gold transition-colors">
            <Search size={20} />
          </button>
          <Link href="/account" className="text-espresso hover:text-gold transition-colors">
            <User size={20} />
          </Link>
          <button 
            onClick={toggleCart}
            className="text-espresso hover:text-gold transition-colors relative"
          >
            <ShoppingBag size={20} />
            {cartItemCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-gold text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {cartItemCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </motion.nav>
  );
}

