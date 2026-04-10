"use client";

import { motion, AnimatePresence, useAnimation } from 'framer-motion';
import { useEffect, useState } from 'react';

const CupSVG = ({ side }: { side: 'left' | 'right' }) => (
  <motion.svg
    width="120"
    height="100"
    viewBox="0 0 120 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={side === 'right' ? '-scale-x-100' : ''}
  >
    {/* Cup Body */}
    <path
      d="M20 10H100L90 90H30L20 10Z"
      fill="#F9F5F2"
      stroke="#2A1A12"
      strokeWidth="2"
    />
    {/* Handle */}
    <path
      d="M100 30C115 30 115 60 100 60"
      stroke="#2A1A12"
      strokeWidth="2"
      strokeLinecap="round"
    />
    {/* Coffee Liquid */}
    <motion.path
      d="M25 25H95L88 85H32L25 25Z"
      fill="#2A1A12"
      animate={{ 
        d: [
          "M25 25H95L88 85H32L25 25Z",
          "M25 28H95L88 85H32L25 28Z",
          "M25 25H95L88 85H32L25 25Z"
        ]
      }}
      transition={{ duration: 0.5, repeat: Infinity, ease: "easeInOut" }}
    />
  </motion.svg>
);

const SplashParticle = ({ delay }: { delay: number }) => (
  <motion.div
    initial={{ scale: 0, opacity: 0, x: 0, y: 0 }}
    animate={{ 
      scale: [0, 1, 0],
      opacity: [0, 1, 0],
      x: (Math.random() - 0.5) * 200,
      y: (Math.random() - 0.5) * 200 - 50,
    }}
    transition={{ duration: 0.8, delay, ease: "easeOut" }}
    className="absolute w-2 h-2 rounded-full bg-gold"
  />
);

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [status, setStatus] = useState<'approaching' | 'collided' | 'revealing' | 'exiting'>('approaching');
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setStatus('collided'), 1200);
    const timer2 = setTimeout(() => setStatus('revealing'), 1800);
    const timer3 = setTimeout(() => setIsExiting(true), 4000);
    const timer4 = setTimeout(onComplete, 5500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05, filter: "blur(20px)" }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-espresso overflow-hidden"
        >
          {/* Background Swirl (Subtle) */}
          <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
          
          <div className="relative flex items-center justify-center w-full h-64">
            {/* Left Cup */}
            <motion.div
              initial={{ x: -400, opacity: 0, rotate: -15 }}
              animate={status === 'approaching' ? { x: -60, opacity: 1, rotate: -10 } : { x: -45, rotate: -20 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="absolute"
            >
              <CupSVG side="left" />
            </motion.div>

            {/* Right Cup */}
            <motion.div
              initial={{ x: 400, opacity: 0, rotate: 15 }}
              animate={status === 'approaching' ? { x: 60, opacity: 1, rotate: 10 } : { x: 45, rotate: 20 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="absolute"
            >
              <CupSVG side="right" />
            </motion.div>

            {/* Collision Splash Particles */}
            {status !== 'approaching' && (
              <div className="absolute flex items-center justify-center">
                {[...Array(12)].map((_, i) => (
                  <SplashParticle key={i} delay={i * 0.02} />
                ))}
              </div>
            )}

            {/* Logo Reveal (Wobbly) */}
            <AnimatePresence>
              {status === 'revealing' && (
                <motion.div
                  initial={{ scale: 0.5, opacity: 0, y: 40 }}
                  animate={{ 
                    scale: 1, 
                    opacity: 1, 
                    y: 0,
                    rotate: [0, -2, 2, -1, 1, 0] 
                  }}
                  transition={{ 
                    duration: 1.2, 
                    type: "spring",
                    stiffness: 100,
                    damping: 10,
                    rotate: { repeat: Infinity, duration: 4, ease: "linear" }
                  }}
                  className="absolute z-20 text-center"
                >
                  <h1 className="text-gold font-serif text-6xl md:text-8xl tracking-[0.2em] uppercase drop-shadow-2xl">
                    L'Arôme
                  </h1>
                  <motion.p 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    transition={{ delay: 0.8 }}
                    className="text-cream/50 font-sans text-xs uppercase tracking-[0.5em] mt-8"
                  >
                    Excellence in every drop
                  </motion.p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Grainy Texture Overlay */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
