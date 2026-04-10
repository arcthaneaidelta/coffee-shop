"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Plus, Minus, ArrowRight } from 'lucide-react';
import { useShopStore } from '@/lib/store';
import Image from 'next/image';

export default function CartDrawer() {
  const { cart, isCartOpen, toggleCart, removeFromCart, addToCart } = useShopStore();

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleCart}
            className="fixed inset-0 bg-espresso/40 backdrop-blur-sm z-[100]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-cream z-[101] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-8 flex items-center justify-between border-b border-beige">
              <div className="flex items-center space-x-4">
                <ShoppingBag size={20} className="text-espresso" />
                <h2 className="text-espresso font-serif text-2xl tracking-tight">Your Selection</h2>
              </div>
              <button 
                onClick={toggleCart}
                className="p-2 hover:bg-beige rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-8 space-y-8">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 bg-beige/30 rounded-full flex items-center justify-center">
                    <ShoppingBag size={24} className="text-espresso opacity-20" />
                  </div>
                  <p className="text-muted-foreground font-sans text-sm tracking-wide uppercase">Your cart is empty</p>
                  <button 
                    onClick={toggleCart}
                    className="text-gold font-sans text-xs uppercase tracking-widest hover:underline"
                  >
                    Browse Collection
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <motion.div 
                    layout
                    key={item.id} 
                    className="flex space-x-6"
                  >
                    <div className="relative w-24 h-24 bg-beige/10 rounded-sm overflow-hidden flex-shrink-0">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <div className="flex justify-between items-start">
                          <h3 className="text-espresso font-serif text-lg">{item.name}</h3>
                          <span className="text-espresso font-sans font-medium text-sm">
                            ${item.price * item.quantity}
                          </span>
                        </div>
                        <p className="text-muted-foreground text-[10px] uppercase tracking-widest mt-1">Whole Bean / 250g</p>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 border border-beige px-3 py-1 rounded-sm">
                          <button onClick={() => {}} className="text-espresso hover:text-gold"><Minus size={14} /></button>
                          <span className="text-espresso text-xs font-medium w-4 text-center">{item.quantity}</span>
                          <button onClick={() => addToCart(item)} className="text-espresso hover:text-gold"><Plus size={14} /></button>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-[10px] uppercase tracking-widest text-espresso/40 hover:text-espresso underline underline-offset-4"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-8 border-t border-beige space-y-6">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground uppercase tracking-[0.2em] text-[10px]">Estimated Total</span>
                  <span className="text-2xl font-serif text-espresso">${subtotal}</span>
                </div>
                <button className="w-full bg-espresso text-cream py-6 flex items-center justify-center space-x-4 hover:bg-espresso/90 transition-all rounded-sm group">
                  <span className="font-sans text-sm uppercase tracking-[0.3em]">Begin Checkout</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <p className="text-center text-[10px] text-muted-foreground/60 uppercase tracking-widest">
                  Shipping & taxes calculated at checkout
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
