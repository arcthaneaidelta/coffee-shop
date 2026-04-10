"use client";

import DashboardLayout from '@/components/dashboard/layout';
import { motion } from 'framer-motion';
import { Package, Search, ChevronRight, ArrowRight } from 'lucide-react';
import Image from 'next/image';

const orders = [
  { id: '#ORD-9281', date: 'Apr 02, 2026', total: '$56.00', status: 'Delivered', items: 2 },
  { id: '#ORD-8912', date: 'Mar 15, 2026', total: '$28.00', status: 'Delivered', items: 1 },
  { id: '#ORD-8772', date: 'Feb 28, 2026', total: '$124.00', status: 'Delivered', items: 4 },
];

export default function OrdersPage() {
  return (
    <DashboardLayout>
      <div className="space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-beige pb-12">
          <div>
            <span className="text-gold font-sans text-xs tracking-[0.4em] uppercase mb-4 block">Archive</span>
            <h1 className="text-espresso font-serif text-5xl md:text-6xl tracking-tight">Order History</h1>
          </div>
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search orders..." 
              className="pl-10 pr-4 py-2 border-b border-beige bg-transparent text-xs font-sans outline-none focus:border-gold w-64"
            />
          </div>
        </div>

        {/* Orders Table */}
        <div className="space-y-6">
          {orders.map((order, i) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white border border-beige p-8 rounded-sm group hover:border-gold transition-all"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="flex items-center space-x-8">
                  <div className="w-12 h-12 bg-beige/20 rounded-full flex items-center justify-center">
                    <Package size={20} className="text-espresso" />
                  </div>
                  <div>
                    <div className="text-espresso font-serif text-xl mb-1">{order.id}</div>
                    <div className="text-muted-foreground text-[10px] uppercase tracking-widest">{order.date}</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-16">
                  <div>
                    <div className="text-muted-foreground text-[8px] uppercase tracking-widest mb-1">Items</div>
                    <div className="text-espresso font-sans text-sm">{order.items} Selection(s)</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground text-[8px] uppercase tracking-widest mb-1">Total</div>
                    <div className="text-espresso font-sans text-sm">{order.total}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground text-[8px] uppercase tracking-widest mb-1">Status</div>
                    <div className="inline-block px-2 py-0.5 rounded-full bg-green-50 text-green-700 text-[8px] uppercase tracking-widest font-bold">
                      {order.status}
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-6">
                  <button className="flex items-center space-x-2 text-gold text-[10px] uppercase tracking-widest hover:underline whitespace-nowrap">
                    <span>Invoice</span>
                    <ArrowRight size={12} />
                  </button>
                  <button className="bg-espresso text-cream px-6 py-2 text-[10px] uppercase tracking-widest rounded-sm hover:bg-gold transition-colors">
                    Reorder
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pagination/Empty Footer */}
        <div className="text-center pt-8">
          <button className="text-[10px] text-muted-foreground uppercase tracking-widest hover:text-espresso transition-colors">
            Show more orders
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
