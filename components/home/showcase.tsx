"use client";

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

const coffees = [
  {
    title: "Ethiopia Yirgacheffe",
    notes: "Jasmine, Peach, Honey",
    price: "$28",
    image: "/images/bag.png",
    region: "Sidamo",
  },
  {
    title: "Kyoto Cold Brew",
    notes: "Dark Chocolate, Cherry",
    price: "$34",
    image: "/images/latte.png",
    region: "Kyoto",
  },
  {
    title: "Colombia Supremo",
    notes: "Caramel, Almond, Lime",
    price: "$24",
    image: "/images/bag.png",
    region: "Huila",
  },
  {
    title: "L'Arôme Signature",
    notes: "Velvet, Oak, Berries",
    price: "$45",
    image: "/images/hero.png",
    region: "Global Blend",
  },
];

export default function Showcase() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);

  return (
    <section ref={targetRef} className="relative h-[300vh] bg-[#F9F5F2]">
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        <motion.div style={{ x }} className="flex gap-8 px-12 md:px-24">
          <div className="flex flex-col justify-center min-w-[30vw] mr-24">
            <span className="text-[#C5A059] font-sans text-xs tracking-[0.4em] uppercase mb-4">The Collection</span>
            <h2 className="text-[#2A1A12] font-serif text-5xl md:text-7xl leading-tight mb-8">
              Curated <br /> Rarities
            </h2>
            <p className="text-[#6B5E53] font-sans text-lg max-w-xs">
              Every bean is a story of altitude, soil, and the relentless pursuit of flavor.
            </p>
          </div>

          {coffees.map((coffee, i) => (
            <div key={i} className="group relative min-w-[350px] md:min-w-[450px] aspect-[4/5] overflow-hidden rounded-sm bg-beige/10">
              <Image
                src={coffee.image}
                alt={coffee.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2A1A12] via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
              
              <div className="absolute bottom-0 left-0 right-0 p-8 text-cream">
                <span className="text-gold font-sans text-[10px] uppercase tracking-widest mb-2 block">
                  {coffee.region}
                </span>
                <h3 className="text-2xl font-serif mb-2">{coffee.title}</h3>
                <p className="text-cream/70 text-sm mb-6 font-sans italic">{coffee.notes}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-sans">{coffee.price}</span>
                  <button className="text-[10px] uppercase tracking-widest border border-white/30 px-4 py-2 hover:bg-white hover:text-espresso transition-all">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
