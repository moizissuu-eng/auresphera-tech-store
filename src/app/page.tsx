"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "@/components/ui/ProductCard";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Star, ShieldCheck, Zap, Globe, Sparkles } from "lucide-react";

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await fetch('/api/products');
        const data = await res.json();
        setFeaturedProducts(data.slice(0, 4));
      } catch (error) {
        console.error("Failed to fetch featured products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-black">
      {/* Lusion Hero Section */}
      <section className="relative min-h-[120vh] flex flex-col items-center justify-center pt-40 pb-20 overflow-hidden">
        <div className="container mx-auto px-8 text-center z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-premium mb-12 block">EST. 2026 — THE GOLDEN ERA VAULT</span>
            <h1 className="heading-massive mb-16 text-gradient">
              AURESPHERA.<br />
              <span className="text-gold opacity-80 italic">FUTURE ARCH.</span>
            </h1>
            <p className="text-gray-500 text-xl font-medium max-w-3xl mx-auto mb-20 leading-relaxed tracking-tight">
              Beyond Visions. Within Reach. We architect the intersection of luxury and technology, curating the world's most advanced consumer innovations into a single, immersive vault.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-10">
              <Link href="/shop" className="btn-luxury">
                ACQUIRE NOW
              </Link>
              <Link href="/about" className="btn-pill">
                THE PROTOCOL
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll To Explore */}
        <div className="absolute bottom-12 left-0 w-full flex justify-center items-center gap-4 text-[10px] font-black uppercase tracking-[0.4em] text-gray-600">
          <div className="w-10 h-[1px] bg-gray-800" />
          SCROLL TO EXPLORE
          <div className="w-10 h-[1px] bg-gray-800" />
        </div>
      </section>

      {/* Feature Section with Lusion Border Grid */}
      <section className="py-40 grid grid-cols-1 md:grid-cols-2 border-b border-white/10">
        <div className="p-12 md:p-24 border-r border-white/10 flex flex-col justify-center">
          <span className="text-neon-blue font-black text-[10px] tracking-[0.4em] uppercase mb-8 block">01 / PHILOSOPHY</span>
          <h2 className="text-5xl md:text-7xl font-black mb-10 tracking-tighter leading-none uppercase">
            WE CURATE THE<br />IMPRACTICABLE.
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed max-w-md uppercase tracking-widest font-bold">
            Every gadget in our vault is a testament to human ingenuity. Selected for precision, performance, and pure aesthetic dominance.
          </p>
        </div>
        <div className="relative aspect-square md:aspect-auto bg-[#050505] flex items-center justify-center p-12 overflow-hidden">
          {/* Decorative SVG Element */}
          <div className="absolute inset-0 opacity-10 flex items-center justify-center pointer-events-none">
            <Globe className="w-[80%] h-[80%] text-white" />
          </div>
          <div className="z-10 text-center">
            <blockquote className="text-2xl md:text-4xl font-light italic mb-8 text-white/80">
              "Technology is the bridge between the present and the impossible."
            </blockquote>
            <Link href="/about" className="text-[10px] font-black uppercase tracking-[0.3em] hover:text-white transition-colors">
              LEARN OUR PROTOCOL +
            </Link>
          </div>
        </div>
      </section>

      {/* The Grid Showcase */}
      <section className="py-40 container mx-auto px-4">
        <div className="mb-24 flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="max-w-xl">
            <span className="text-gray-500 font-black text-[10px] tracking-[0.4em] uppercase mb-4 block underline decoration-neon-blue">02 / THE SELECTION</span>
            <h2 className="text-5xl md:text-8xl font-black tracking-tighter uppercase leading-[0.85]">
              LATEST<br />RELEASES.
            </h2>
          </div>
          <Link href="/shop" className="btn-lusion mb-2">
            VIEW FULL DATASET
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-l border-white/10">
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="aspect-square bg-white/5 animate-pulse border-r border-b border-white/10" />
            ))
          ) : (
            featuredProducts.map((product) => (
              <div key={product.id} className="border-r border-b border-white/10">
                <ProductCard product={product} />
              </div>
            ))
          )}
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-80 text-center relative overflow-hidden">
        <div className="absolute inset-0 plus-grid opacity-20" />
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10"
        >
          <span className="text-premium mb-12 block">SYSTEM UPLINK: STABLE</span>
          <h2 className="heading-massive mb-20">
            JOIN THE<br />
            <span className="text-gold">EVOLUTION.</span>
          </h2>
          <Link href="/shop" className="btn-luxury inline-block">
            INITIALIZE PROCUREMENT
          </Link>
        </motion.div>
      </section>
    </div>
  );
}

