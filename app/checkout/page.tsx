"use client";

import { useShopStore } from '@/lib/store';
import Navbar from '@/components/layout/navbar';
import Footer from '@/components/layout/footer';
import { motion } from 'framer-motion';
import { CreditCard, Truck, Lock, ChevronRight, ArrowLeft } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

export default function CheckoutPage() {
  const { cart } = useShopStore();
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = 0; // Free for luxury tier
  const total = subtotal + shipping;

  const [step, setStep] = useState(1);

  return (
    <main className="bg-cream min-h-screen">
      <Navbar />

      <section className="pt-32 pb-24 px-6 md:pt-48">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Left: Checkout Form */}
            <div className="lg:col-span-7 space-y-12">
              <div className="flex items-center justify-between border-b border-beige pb-8">
                <h1 className="text-espresso font-serif text-4xl">Finalizing Your Order</h1>
                <div className="flex items-center space-x-2 text-[10px] text-muted-foreground uppercase tracking-widest">
                  <span className={step >= 1 ? 'text-gold' : ''}>Shipping</span>
                  <ChevronRight size={10} />
                  <span className={step >= 2 ? 'text-gold' : ''}>Payment</span>
                  <ChevronRight size={10} />
                  <span>Review</span>
                </div>
              </div>

              {/* Step 1: Shipping */}
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-espresso text-cream flex items-center justify-center rounded-full font-serif">1</div>
                  <h3 className="text-espresso font-sans text-xs uppercase tracking-[0.3em]">Shipping Address</h3>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <input type="text" placeholder="First Name" className="bg-white border border-beige p-4 text-sm font-sans focus:border-gold outline-none" />
                  <input type="text" placeholder="Last Name" className="bg-white border border-beige p-4 text-sm font-sans focus:border-gold outline-none" />
                  <input type="text" placeholder="Street Address" className="col-span-2 bg-white border border-beige p-4 text-sm font-sans focus:border-gold outline-none" />
                  <input type="text" placeholder="City" className="bg-white border border-beige p-4 text-sm font-sans focus:border-gold outline-none" />
                  <input type="text" placeholder="Postal Code" className="bg-white border border-beige p-4 text-sm font-sans focus:border-gold outline-none" />
                </div>
              </motion.div>

              {/* Step 2: Payment (Mocked) */}
              <div className="space-y-8 opacity-50 pointer-events-none">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 border border-beige flex items-center justify-center rounded-full font-serif">2</div>
                  <h3 className="text-espresso font-sans text-xs uppercase tracking-[0.3em]">Payment Method</h3>
                </div>
                <div className="bg-white border border-beige p-8 flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <CreditCard size={20} className="text-espresso" />
                    <span className="text-sm font-sans">Payment handled by Stripe Secure</span>
                  </div>
                  <Lock size={16} className="text-muted-foreground" />
                </div>
              </div>

              <button className="w-full bg-espresso text-cream py-6 flex items-center justify-center space-x-4 hover:bg-espresso/90 transition-all rounded-sm uppercase tracking-[0.3em] text-sm shadow-xl">
                <span>Continue to Payment</span>
              </button>
            </div>

            {/* Right: Order Summary */}
            <div className="lg:col-span-5">
              <div className="bg-white border border-beige p-10 sticky top-32">
                <h3 className="text-espresso font-sans text-xs uppercase tracking-[0.3em] mb-10 pb-4 border-b border-beige">Order Summary</h3>
                
                <div className="space-y-8 mb-10">
                  {cart.map((item) => (
                    <div key={item.id} className="flex justify-between items-center">
                      <div className="flex items-center space-x-4">
                        <div className="relative w-16 h-16 bg-beige/10 overflow-hidden">
                          <Image src={item.image} alt={item.name} fill className="object-cover" />
                        </div>
                        <div>
                          <h4 className="text-espresso font-serif text-sm">{item.name}</h4>
                          <p className="text-muted-foreground text-[10px] uppercase tracking-widest">Qty: {item.quantity}</p>
                        </div>
                      </div>
                      <span className="text-espresso font-sans text-sm">${item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>

                <div className="space-y-4 pt-10 border-t border-beige">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground uppercase tracking-widest text-[10px]">Subtotal</span>
                    <span className="text-espresso font-sans">${subtotal}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground uppercase tracking-widest text-[10px]">Shipping</span>
                    <span className="text-green-600 font-sans uppercase tracking-[0.2em] text-[10px]">Complimentary</span>
                  </div>
                  <div className="flex justify-between items-center pt-6">
                    <span className="text-espresso font-serif text-xl">Total</span>
                    <span className="text-espresso font-serif text-3xl">${total}</span>
                  </div>
                </div>

                <div className="mt-12 flex items-center space-x-3 text-muted-foreground opacity-50">
                  <Truck size={14} />
                  <span className="text-[10px] uppercase tracking-widest">Expected Delivery: 2-3 Business Days</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
