"use client";

import { useParams } from 'next/navigation';
import { PRODUCTS } from '@/lib/data';
import Navbar from '@/components/layout/navbar';
import Footer from '@/components/layout/footer';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { useShopStore } from '@/lib/store';
import { Plus, Minus, ArrowLeft, Info, Coffee } from 'lucide-react';
import Link from 'next/link';

export default function ProductDetailPage() {
  const params = useParams();
  const product = PRODUCTS.find(p => p.id === params.id);
  const { addToCart } = useShopStore();

  if (!product) return <div>Product Not Found</div>;

  return (
    <main className="bg-cream min-h-screen">
      <Navbar />

      <section className="pt-32 pb-24 px-6 md:pt-48">
        <div className="container mx-auto">
          {/* Back Button */}
          <Link 
            href="/shop" 
            className="inline-flex items-center space-x-2 text-espresso/40 hover:text-espresso transition-colors text-xs uppercase tracking-widest mb-12"
          >
            <ArrowLeft size={14} />
            <span>Back to Collection</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-start">
            {/* Image Section */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative aspect-[4/5] bg-beige/10 rounded-sm overflow-hidden"
            >
              <Image 
                src={product.image} 
                alt={product.name} 
                fill 
                className="object-cover"
                priority 
              />
              <div className="absolute top-8 left-8 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full text-[10px] uppercase tracking-widest font-medium">
                Rare Lot: {product.id}
              </div>
            </motion.div>

            {/* Content Section */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-12"
            >
              <div>
                <span className="text-gold font-sans text-xs tracking-[0.4em] uppercase mb-4 block">
                  {product.category} — {product.region}
                </span>
                <h1 className="text-espresso font-serif text-5xl md:text-7xl mb-6 tracking-tight">
                  {product.name}
                </h1>
                <p className="text-muted-foreground text-lg font-sans leading-relaxed max-w-xl italic">
                  "{product.description}"
                </p>
              </div>

              {/* Specs */}
              <div className="grid grid-cols-2 gap-8 py-8 border-y border-beige">
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2">Roast Profile</h4>
                  <div className="flex items-center space-x-2">
                    <Coffee size={16} className="text-gold" />
                    <span className="font-serif text-xl">{product.roast}</span>
                  </div>
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2">Aromatic Notes</h4>
                  <div className="flex flex-wrap gap-2 text-espresso font-serif text-lg">
                    {product.notes.join(' · ')}
                  </div>
                </div>
              </div>

              {/* Add to Cart Area */}
              <div className="space-y-8">
                <div className="flex items-end justify-between">
                  <span className="text-3xl font-serif text-espresso">${product.price}.00</span>
                  <div className="flex items-center space-x-6 border border-beige px-6 py-3 rounded-full bg-white/50">
                    <button className="text-espresso hover:text-gold"><Minus size={18} /></button>
                    <span className="font-sans font-medium text-lg w-8 text-center">1</span>
                    <button className="text-espresso hover:text-gold"><Plus size={18} /></button>
                  </div>
                </div>

                <button 
                  onClick={() => addToCart({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    quantity: 1
                  })}
                  className="w-full bg-espresso text-cream py-6 flex items-center justify-center space-x-4 hover:bg-espresso/90 transition-all rounded-sm group uppercase tracking-[0.3em] text-sm"
                >
                  <span>Add To Selection</span>
                </button>
              </div>

              {/* Details List */}
              <div className="space-y-6 pt-12">
                <div className="flex items-start space-x-4">
                  <div className="mt-1 text-gold"><Info size={18} /></div>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest leading-loose">
                    Ethically sourced directly from farmers. Sustainably roasted in Kyoto using precision fluid-bed technology. 250g nitrogen-flushed bag for peak freshness.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
