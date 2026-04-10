"use client";

import DashboardLayout from '@/components/dashboard/layout';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { PRODUCTS } from '@/lib/data';
import { useShopStore } from '@/lib/store';

export default function FavoritesPage() {
  const favorites = PRODUCTS.slice(0, 3); // Mocking favorites
  const { addToCart } = useShopStore();

  return (
    <DashboardLayout>
      <div className="space-y-12">
        {/* Header */}
        <div className="border-b border-beige pb-12">
          <span className="text-gold font-sans text-xs tracking-[0.4em] uppercase mb-4 block">Curation</span>
          <h1 className="text-espresso font-serif text-5xl md:text-6xl tracking-tight">Your Favorites</h1>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {favorites.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white border border-beige p-6 rounded-sm group hover:border-gold transition-all"
            >
              <div className="relative aspect-square overflow-hidden mb-6 bg-beige/10">
                <Image src={product.image} alt={product.name} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                <button className="absolute top-4 right-4 p-2 bg-white rounded-full text-gold shadow-lg">
                  <Heart size={16} fill="currentColor" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-espresso font-serif text-xl mb-1">{product.name}</h3>
                  <p className="text-muted-foreground text-[10px] uppercase tracking-widest">{product.region}</p>
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t border-beige">
                  <span className="text-espresso font-sans text-sm">${product.price}</span>
                  <button 
                    onClick={() => addToCart({
                      id: product.id,
                      name: product.name,
                      price: product.price,
                      image: product.image,
                      quantity: 1
                    })}
                    className="flex items-center space-x-2 text-gold text-[10px] uppercase tracking-widest hover:underline"
                  >
                    <span>Add to Bag</span>
                    <ShoppingBag size={12} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Curation Footer */}
        <div className="p-12 bg-espresso text-cream text-center space-y-6 rounded-sm">
          <h3 className="text-gold font-sans text-xs uppercase tracking-[0.4em]">Personalized Blending</h3>
          <p className="max-w-md mx-auto text-cream/70 text-sm italic font-serif leading-relaxed">
            "We analyze your favorites to curate rare micro-lots that align with your unique aromatic profile."
          </p>
          <button className="text-gold text-[10px] uppercase tracking-widest font-bold flex items-center space-x-2 mx-auto hover:underline">
            <span>Explore Custom Blends</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
