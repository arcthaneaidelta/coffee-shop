"use client";

import { motion } from 'framer-motion';

export default function Story() {
  const words = "Our journey begins at the source, where the shadows of high-altitude peaks nurture the finest Arabica. At L'Arôme, we don't just roast coffee; we translate the unique dialect of every bean. From the volcanic soils of Huehuetenango to the sun-drenched hills of Sidamo, we seek the soul within the seed.".split(" ");

  return (
    <section className="py-32 md:py-64 bg-[#2A1A12] text-[#F9F5F2] overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="flex flex-col items-center text-center space-y-12"
          >
            <span className="text-[#C5A059] font-sans text-xs tracking-[0.5em] uppercase">The Heritage</span>
            
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif leading-[1.2] tracking-tight">
              {words.map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0.1, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ 
                    duration: 0.8, 
                    delay: i * 0.05,
                    ease: "easeOut" 
                  }}
                  viewport={{ once: false, amount: 0.1 }}
                  className="inline-block mr-[0.2em]"
                >
                  {word}
                </motion.span>
              ))}
            </h2>

            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 1.5, delay: 1 }}
              className="w-24 h-[1px] bg-[#C5A059]"
            />
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.5 }}
              className="font-sans text-[#C5A059]/60 text-sm md:text-base tracking-widest uppercase"
            >
              Roasted in micro-batches in the heart of Kyoto.
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
