"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "@/components/ui/ProductCard";
import { useCart } from "@/store/useCart";
import { ShoppingCart, Star, StarHalf, ShieldCheck, Zap, Package, RefreshCw, ChevronRight, Share2, Heart } from "lucide-react";

export default function ProductDetailPage({ params }: { params: { id: string } }) {
    const [product, setProduct] = useState<any>(null);
    const [relatedProducts, setRelatedProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const { addItem } = useCart();

    useEffect(() => {
        const fetchProductData = async () => {
            setLoading(true);
            try {
                const res = await fetch(`/api/products/${params.id}`);
                if (!res.ok) {
                    if (res.status === 404) setProduct('NotFound');
                    return;
                }
                const data = await res.json();
                setProduct(data);

                const relatedRes = await fetch(`/api/products?category=${data.category}`);
                const relatedData = await relatedRes.json();
                setRelatedProducts(relatedData.filter((p: any) => p.id !== params.id).slice(0, 4));
            } catch (error) {
                console.error("Failed to fetch product details:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProductData();
    }, [params.id]);

    if (loading) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center">
                <div className="flex flex-col items-center gap-6">
                    <div className="w-16 h-16 border-t-2 border-neon-blue rounded-full animate-spin" />
                    <span className="text-gray-500 font-mono tracking-widest uppercase text-xs">Calibrating Experience</span>
                </div>
            </div>
        );
    }

    if (product === 'NotFound' || !product) {
        notFound();
    }

    const handleAddToCart = () => {
        addItem({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            category: product.category,
            quantity: quantity
        });
    };

    return (
        <div className="bg-black min-h-screen">
            {/* Breadcrumb - Minimalist */}
            <div className="container mx-auto px-4 py-8">
                <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">
                    <Link href="/shop" className="hover:text-gold transition-colors">Store</Link>
                    <ChevronRight className="w-3 h-3" />
                    <Link href="/categories" className="hover:text-gold transition-colors">{product.category}</Link>
                    <ChevronRight className="w-3 h-3" />
                    <span className="text-white">{product.name}</span>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row min-h-screen">
                {/* Left: Sticky Image Gallery */}
                <div className="w-full lg:w-[60%] lg:sticky lg:top-0 h-fit lg:h-screen lg:overflow-hidden bg-[#0a0a0a] flex items-center justify-center p-4 md:p-12 lg:p-24">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        className="relative w-full h-full max-h-[800px] aspect-[4/5] rounded-[3rem] overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.8)] border border-white/5"
                    >
                        <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover"
                            priority
                            sizes="(max-width: 1024px) 100vw, 60vw"
                        />
                    </motion.div>
                </div>

                {/* Right: Scrolling Details */}
                <div className="w-full lg:w-[40%] flex flex-col p-6 md:p-12 lg:p-20 lg:pt-32">
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <span className="inline-block bg-white/5 text-gold px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-8">
                            {product.category} Selection
                        </span>

                        <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-white mb-6 leading-none">
                            {product.name}
                        </h1>

                        <div className="flex items-center gap-6 mb-12">
                            <div className="flex items-center gap-1 text-white">
                                <Star className="w-4 h-4 fill-neon-blue stroke-neon-blue" />
                                <span className="font-black text-sm">4.9</span>
                            </div>
                            <span className="text-gray-500 font-bold text-xs uppercase tracking-widest">1,200+ Satisfied Owners</span>
                        </div>

                        <div className="relative mb-12 pb-12 border-b border-white/10">
                            <div className="flex items-baseline gap-4 mb-2">
                                <span className="text-5xl font-black text-white">${product.price.toFixed(2)}</span>
                                {product.originalPrice && (
                                    <span className="text-2xl text-gray-600 line-through font-bold">${product.originalPrice.toFixed(2)}</span>
                                )}
                            </div>
                            <p className="text-gray-500 text-sm font-medium">Or 4 interest-free payments of ${(product.price / 4).toFixed(2)} with Aures-Pay</p>
                        </div>

                        <div className="space-y-10 mb-16">
                            <div>
                                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-gray-500 mb-6">Experience Philosophy</h3>
                                <p className="text-gray-400 text-lg leading-relaxed font-medium">
                                    The {product.name} represents a paradigm shift in {product.category.toLowerCase()} design.
                                    Engineered with a relentless focus on tactile feedback and visual purity, it seamlessly blends into your ecosystem while standing out as a masterpiece of industrial art.
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-8">
                                <div className="space-y-1">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-600">Material Integrity</span>
                                    <p className="text-white font-bold">Aerospace-Grade Alloy</p>
                                </div>
                                <div className="space-y-1">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-600">Connectivity</span>
                                    <p className="text-white font-bold">Ultrafast Neural-Link</p>
                                </div>
                            </div>
                        </div>

                        <div className="sticky bottom-10 z-30 p-4 bg-black/60 backdrop-blur-3xl rounded-[2.5rem] border border-white/10 shadow-2xl">
                            <div className="flex items-center gap-4">
                                <div className="flex items-center justify-between bg-black/40 rounded-full border border-white/10 px-4 h-16 w-32 shrink-0">
                                    <button
                                        className="text-gray-400 hover:text-white transition-colors text-xl font-black"
                                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    >-</button>
                                    <span className="text-white font-black">{quantity}</span>
                                    <button
                                        className="text-gray-400 hover:text-white transition-colors text-xl font-black"
                                        onClick={() => setQuantity(quantity + 1)}
                                    >+</button>
                                </div>
                                <Button
                                    variant="neon"
                                    className="h-16 flex-grow rounded-full text-lg font-black tracking-tight shadow-[0_0_30px_rgba(0,240,255,0.3)] active:scale-95 transition-all"
                                    onClick={handleAddToCart}
                                >
                                    <ShoppingCart className="w-6 h-6 mr-3" />
                                    Add to Cart
                                </Button>
                            </div>
                        </div>

                        {/* Extra Actions */}
                        <div className="flex items-center justify-center gap-12 mt-12 py-8 border-t border-white/5">
                            <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-500 hover:text-white transition-colors">
                                <Heart className="w-4 h-4" /> Save to Wishlist
                            </button>
                            <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-500 hover:text-white transition-colors">
                                <Share2 className="w-4 h-4" /> Share Discovery
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* In-depth Features Showcase */}
            <section className="py-40 bg-[#050505]">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center mb-24">
                        <span className="text-gold font-black tracking-[0.3em] uppercase text-[10px] mb-6 block">Deep Specs</span>
                        <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white mb-8">Uncompromising Performance.</h2>
                        <p className="text-gray-500 text-xl font-medium">Under the hood, we&apos;ve packed tech that pushes the boundaries of what&apos;s possible.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {[
                            { icon: Zap, title: "Quantum Charge", desc: "Achieve a full operational cycle in less than 15 minutes with our proprietary GaN architecture." },
                            { icon: ShieldCheck, title: "Vault-Grade Security", desc: "Your data is encrypted using 512-bit neural hashes, stored locally and shielded from external interference." },
                            { icon: Sparkles, title: "Retina Purity", desc: "Visual output calibrated to the perfect spectrum for human focus and long-term ocular comfort." }
                        ].map((feature, i) => (
                            <div key={i} className="glassmorphism-card p-12 hover:bg-white/[0.02] transition-colors border-none">
                                <div className="w-16 h-16 bg-white/5 rounded-3xl flex items-center justify-center mb-8 border border-white/10 group-hover:border-neon-blue transition-colors">
                                    <feature.icon className="w-8 h-8 text-gold" />
                                </div>
                                <h4 className="text-2xl font-black text-white mb-4 tracking-tight">{feature.title}</h4>
                                <p className="text-gray-500 leading-relaxed font-medium">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Related Selection */}
            {relatedProducts.length > 0 && (
                <section className="py-40 container mx-auto px-4 border-t border-white/10">
                    <div className="flex items-end justify-between mb-20">
                        <div>
                            <span className="text-gray-600 font-black tracking-[0.2em] uppercase text-[10px] mb-4 block">Expand Ecosystem</span>
                            <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white">Related <span className="text-gradient">Tech.</span></h2>
                        </div>
                        <Link href="/shop" className="hidden md:flex items-center gap-3 text-sm font-black uppercase tracking-widest text-gold hover:text-white transition-colors">
                            Explore Full Vault <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
                        {relatedProducts.map(p => (
                            <ProductCard key={p.id} product={p} />
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { ArrowRight } from "lucide-react";

