"use client";

import DashboardLayout from '@/components/dashboard/layout';
import { motion } from 'framer-motion';
import { ShoppingBag, Coffee, Star, ArrowRight } from 'lucide-react';
import Image from 'next/image';

const stats = [
  { name: 'Total Orders', value: '14', icon: ShoppingBag },
  { name: 'Loyalty Points', value: '1,250', icon: Star },
  { name: 'Active Subs', value: '1', icon: Coffee },
];

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <span className="text-gold font-sans text-xs tracking-[0.4em] uppercase mb-4 block">Welcome back</span>
            <h1 className="text-espresso font-serif text-5xl md:text-6xl tracking-tight">James Harrison</h1>
          </div>
          <div className="flex items-center space-x-2 text-muted-foreground font-sans text-xs uppercase tracking-widest">
            <span>Membership Status:</span>
            <span className="text-gold font-medium">Gold Member</span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div 
                key={stat.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 border border-beige rounded-sm group hover:border-gold transition-colors"
              >
                <div className="flex items-center justify-between mb-4">
                  <Icon size={20} className="text-espresso opacity-40 group-hover:text-gold group-hover:opacity-100 transition-all" />
                  <span className="text-[10px] text-muted-foreground uppercase tracking-widest">Lifetime</span>
                </div>
                <div className="text-3xl font-serif text-espresso mb-1">{stat.value}</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider">{stat.name}</div>
              </motion.div>
            );
          })}
        </div>

        {/* Recent Order & Recommendations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Recent Order */}
          <div className="space-y-6">
            <h3 className="text-espresso font-sans text-xs uppercase tracking-[0.3em] pb-4 border-b border-beige">Recent Shipment</h3>
            <div className="flex items-start justify-between p-6 bg-white border border-beige rounded-sm">
              <div className="flex space-x-6">
                <div className="relative w-24 h-24 bg-beige/10 rounded-sm overflow-hidden">
                  <Image src="/images/bag.png" alt="Coffee Bag" fill className="object-cover" />
                </div>
                <div>
                  <h4 className="text-espresso font-serif text-xl mb-1">Ethiopia Yirgacheffe</h4>
                  <p className="text-muted-foreground text-xs uppercase tracking-widest mb-4">Delivered Apr 12</p>
                  <button className="flex items-center space-x-2 text-gold text-[10px] uppercase tracking-widest hover:underline">
                    <span>Reorder Item</span>
                    <ArrowRight size={12} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Recs */}
          <div className="space-y-6">
            <h3 className="text-espresso font-sans text-xs uppercase tracking-[0.3em] pb-4 border-b border-beige">Selected For You</h3>
            <div className="p-6 bg-espresso text-cream space-y-4 rounded-sm relative overflow-hidden group">
              <div className="relative z-10">
                <h4 className="text-2xl font-serif mb-2 italic">A Roaster's Rare Selection</h4>
                <p className="text-cream/60 text-sm max-w-xs leading-relaxed mb-6">
                  Based on your preference for floral notes, we recommend our new Kyoto Geisha Lot.
                </p>
                <button className="px-6 py-3 border border-gold text-gold text-[10px] uppercase tracking-widest hover:bg-gold hover:text-white transition-all">
                  Shop Release
                </button>
              </div>
              <div className="absolute top-0 right-0 w-48 h-full opacity-20 transition-transform group-hover:scale-110 duration-1000">
                 <Image src="/images/latte.png" alt="Latte" fill className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
