"use client";

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';

export default function Hero({ imageUrl }: { imageUrl: string }) {
  const { scrollY } = useScroll();
  
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 500], [1, 1.1]);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-[#F9F5F2]">
      {/* Background Image with Parallax */}
      <motion.div 
        style={{ y: y1, scale }}
        className="absolute inset-0 z-0 opacity-60"
      >
        <Image
          src={imageUrl}
          alt="Luxury Coffee"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2A1A12]/20 via-transparent to-[#F9F5F2]" />
      </motion.div>

      {/* Content Reveal */}
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
          style={{ y: y2 }}
        >
          <span className="inline-block text-[#C5A059] font-sans text-sm tracking-[0.4em] uppercase mb-6">
            Establishing the Gold Standard
          </span>
          <h1 className="text-[#2A1A12] font-serif text-6xl md:text-8xl lg:text-9xl mb-8 leading-[0.9]">
            The Art of the <br /> 
            <span className="italic">Perfect Pour</span>
          </h1>
          <p className="max-w-2xl mx-auto text-[#2A1A12]/80 font-sans text-lg md:text-xl mb-12 leading-relaxed">
            Sourced from the world’s most elevated microlots. <br className="hidden md:block" />
            Roasted with mathematical precision. Served with soul.
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 bg-[#C5A059] text-white font-sans text-sm uppercase tracking-widest hover:bg-[#C5A059]/90 transition-all rounded-full"
            >
              Explore Collection
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 border border-[#2A1A12]/30 text-[#2A1A12] font-sans text-sm uppercase tracking-widest hover:bg-[#2A1A12] hover:text-[#F9F5F2] transition-all rounded-full backdrop-blur-sm"
            >
              Our Story
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        style={{ opacity }}
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center"
      >
        <span className="text-[#C5A059]/50 font-sans text-[10px] uppercase tracking-[0.3em] mb-4">Scroll to discover</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-[#C5A059]/50 to-transparent" />
      </motion.div>

      {/* Noise Texture Overlay */}
      <div className="absolute inset-0 opacity-10 pointer-events-none mix-blend-soft-light bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </section>
  );
}
