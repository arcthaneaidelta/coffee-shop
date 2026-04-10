"use client";

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Product } from '@/lib/data';
import { useShopStore } from '@/lib/store';
import { Plus } from 'lucide-react';

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useShopStore();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-beige/10 rounded-sm mb-6">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-espresso/0 group-hover:bg-espresso/10 transition-colors" />
        
        {/* Quick Add Button */}
        <button
          onClick={() => addToCart({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
          })}
          className="absolute bottom-6 right-6 w-12 h-12 bg-white flex items-center justify-center text-espresso hover:bg-gold hover:text-white transition-all transform translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 shadow-xl"
        >
          <Plus size={20} />
        </button>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-start">
          <div>
            <span className="text-gold font-sans text-[10px] uppercase tracking-[0.2em] mb-1 block">
              {product.region}
            </span>
            <h3 className="text-espresso font-serif text-xl group-hover:text-gold transition-colors">
              {product.name}
            </h3>
          </div>
          <span className="text-espresso font-sans font-medium">${product.price}</span>
        </div>
        <div className="flex flex-wrap gap-2 pt-2">
          {product.notes.slice(0, 3).map((note) => (
            <span 
              key={note} 
              className="text-[10px] uppercase font-sans tracking-widest text-muted-foreground/60 border border-beige px-2 py-1"
            >
              {note}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
