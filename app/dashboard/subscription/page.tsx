"use client";

import DashboardLayout from '@/components/dashboard/layout';
import { motion } from 'framer-motion';
import { Coffee, Calendar, RefreshCw, ChevronRight, Check } from 'lucide-react';
import Image from 'next/image';

const plans = [
  { id: '1', name: 'Curated Rarity', frequency: 'Bi-weekly', price: '$42', status: 'Active' },
  { id: '2', name: 'Roaster’s Choice', frequency: 'Monthly', price: '$28', status: 'Paused' },
];

export default function SubscriptionPage() {
  return (
    <DashboardLayout>
      <div className="space-y-12">
        {/* Header */}
        <div className="border-b border-beige pb-12">
          <span className="text-gold font-sans text-xs tracking-[0.4em] uppercase mb-4 block">Your Coffee Journey</span>
          <h1 className="text-espresso font-serif text-5xl md:text-6xl tracking-tight">Subscriptions</h1>
        </div>

        {/* Active Subs */}
        <div className="space-y-8">
          <h3 className="text-espresso font-sans text-xs uppercase tracking-[0.3em]">Active Plans</h3>
          <div className="grid grid-cols-1 gap-6">
            {plans.map((plan) => (
              <div 
                key={plan.id}
                className="flex flex-col md:flex-row items-center justify-between p-8 bg-white border border-beige group hover:border-gold transition-colors"
              >
                <div className="flex items-center space-x-8 mb-6 md:mb-0">
                  <div className="w-16 h-16 bg-beige/20 rounded-full flex items-center justify-center">
                    <Coffee size={24} className="text-espresso" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-3 mb-1">
                      <h4 className="text-espresso font-serif text-2xl">{plan.name}</h4>
                      <span className={`text-[8px] uppercase tracking-widest px-2 py-0.5 rounded-full ${
                        plan.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                      }`}>
                        {plan.status}
                      </span>
                    </div>
                    <div className="flex items-center space-x-4 text-muted-foreground text-xs uppercase tracking-widest">
                      <div className="flex items-center space-x-1">
                        <Calendar size={12} />
                        <span>{plan.frequency}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <RefreshCw size={12} />
                        <span>Next: Apr 24</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-12">
                  <div className="text-right">
                    <div className="text-espresso font-serif text-2xl">{plan.price}</div>
                    <div className="text-[10px] text-muted-foreground uppercase tracking-widest">Per shipment</div>
                  </div>
                  <button className="flex items-center space-x-2 text-espresso hover:text-gold transition-colors font-sans text-xs uppercase tracking-[0.2em]">
                    <span>Manage</span>
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Customization Options */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-8">
          <div className="p-10 bg-espresso text-cream space-y-6 rounded-sm">
            <h3 className="text-gold font-sans text-xs uppercase tracking-[0.4em]">Subscription Settings</h3>
            <div className="space-y-4">
              {[
                'Skip next delivery',
                'Change grind preference',
                'Update delivery frequency',
                'Edit roast profile preference'
              ].map((setting) => (
                <button 
                  key={setting}
                  className="w-full flex items-center justify-between py-4 border-b border-white/10 hover:border-gold transition-colors group"
                >
                  <span className="font-sans text-sm uppercase tracking-widest opacity-80 group-hover:opacity-100">{setting}</span>
                  <ChevronRight size={14} className="opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white border border-beige p-10 flex flex-col justify-center space-y-6 rounded-sm">
            <div className="flex items-center space-x-4 text-gold italic font-serif">
              <Check size={20} />
              <span>You have saved $142 this year with subscriptions.</span>
            </div>
            <p className="text-muted-foreground text-sm font-sans leading-relaxed">
              Subscribers receive priority access to rare lots, 15% off all recurring orders, and complimentary invitation to our seasonal immersive tastings.
            </p>
            <button className="w-full py-4 border border-espresso text-espresso font-sans text-xs uppercase tracking-[0.3em] hover:bg-espresso hover:text-cream transition-all">
              Upgrade to Connoisseur
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
