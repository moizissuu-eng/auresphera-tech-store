"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/store/useCart";
import { Button } from "@/components/ui/Button";
import { Trash2, ShoppingBag, CheckCircle, Loader2, ArrowRight, ShieldCheck, Truck, Shield } from "lucide-react";

export default function CartPage() {
    const { items, removeItem, updateQuantity, getTotalPrice, clearCart } = useCart();
    const [isCheckingOut, setIsCheckingOut] = useState(false);
    const [orderSuccess, setOrderSuccess] = useState<any>(null);

    const handleCheckout = async () => {
        setIsCheckingOut(true);
        // Simulate a slight delay for "Processing" feel
        await new Promise(r => setTimeout(r, 1500));
        try {
            const res = await fetch('/api/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    items: items,
                    amount: getTotalPrice(),
                    customer: "Lux Collector"
                })
            });

            if (res.ok) {
                const order = await res.json();
                setOrderSuccess(order);
                clearCart();
            }
        } catch (error) {
            console.error("Checkout failed:", error);
        } finally {
            setIsCheckingOut(false);
        }
    };

    if (orderSuccess) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center p-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="max-w-xl w-full text-center"
                >
                    <div className="w-24 h-24 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-10 shadow-[0_0_50px_rgba(0,240,255,0.2)]">
                        <CheckCircle className="w-12 h-12 text-gold" />
                    </div>
                    <span className="text-gold font-black tracking-[0.3em] uppercase text-[10px] mb-4 block">Acquisition Complete</span>
                    <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter">Order Reserved.</h1>
                    <p className="text-gray-500 text-xl font-medium mb-12 leading-relaxed">
                        Your technology has been allocated. A confirmation protocol has been sent to your registered terminal.
                    </p>
                    <div className="bg-white/5 border border-white/10 rounded-3xl p-6 mb-12 inline-block">
                        <span className="text-gray-500 font-bold text-[10px] uppercase tracking-widest block mb-2">Protocol Reference</span>
                        <span className="text-white font-mono text-xl font-black">{orderSuccess.id}</span>
                    </div>
                    <div>
                        <Link href="/shop">
                            <Button variant="neon" className="h-16 px-12 rounded-full font-black text-lg shadow-[0_0_30px_rgba(0,240,255,0.3)]">
                                Return to Vault
                            </Button>
                        </Link>
                    </div>
                </motion.div>
            </div>
        );
    }

    if (items.length === 0) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center p-4">
                <div className="text-center">
                    <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-8 border border-white/10">
                        <ShoppingBag className="w-8 h-8 text-gray-600" />
                    </div>
                    <h1 className="text-4xl font-black text-white mb-4 tracking-tighter">The Cart is Empty.</h1>
                    <p className="text-gray-500 text-lg font-medium mb-10">No innovations have been selected for acquisition yet.</p>
                    <Link href="/shop">
                        <Button variant="outline" className="h-14 px-10 rounded-full font-black text-xs uppercase tracking-widest">
                            Explore Collections
                        </Button>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-black min-h-screen pt-32 pb-20">
            <div className="container mx-auto px-4">
                <div className="max-w-6xl mx-auto">
                    <header className="mb-20">
                        <span className="text-gold font-black tracking-[0.3em] uppercase text-[10px] mb-4 block">Cart & Checkout</span>
                        <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter">Your <span className="text-gradient">Selection.</span></h1>
                    </header>

                    <div className="flex flex-col lg:flex-row gap-20">
                        {/* List */}
                        <div className="flex-grow space-y-8">
                            {items.map((item) => (
                                <motion.div
                                    layout
                                    key={item.id}
                                    className="group relative flex flex-col md:flex-row gap-8 items-center p-8 bg-[#0a0a0a] rounded-[2.5rem] border border-white/5 hover:border-white/10 transition-all"
                                >
                                    <div className="relative w-full md:w-40 aspect-square rounded-3xl overflow-hidden bg-white/5 shrink-0 shadow-2xl">
                                        <Image src={item.image} alt={item.name} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                                    </div>
                                    <div className="flex-grow flex flex-col md:flex-row justify-between w-full h-full py-2">
                                        <div className="flex flex-col justify-center">
                                            <span className="text-[10px] font-black uppercase tracking-widest text-gold mb-2">{item.category}</span>
                                            <Link href={`/product/${item.id}`}>
                                                <h3 className="text-2xl font-black text-white hover:text-gold transition-colors line-clamp-1">{item.name}</h3>
                                            </Link>
                                            <p className="text-gray-500 font-bold mt-4 text-xl">${item.price.toFixed(2)}</p>
                                        </div>

                                        <div className="flex items-center gap-8 mt-8 md:mt-0">
                                            <div className="flex items-center bg-black/40 rounded-full border border-white/10 px-4 h-14 w-32 shrink-0">
                                                <button
                                                    className="text-gray-400 hover:text-white transition-colors text-xl font-black"
                                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                >-</button>
                                                <span className="flex-grow text-center text-white font-black">{item.quantity}</span>
                                                <button
                                                    className="text-gray-400 hover:text-white transition-colors text-xl font-black"
                                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                >+</button>
                                            </div>
                                            <button
                                                onClick={() => removeItem(item.id)}
                                                className="w-12 h-12 flex items-center justify-center bg-white/5 hover:bg-red-500/10 text-gray-500 hover:text-red-500 rounded-full transition-all border border-transparent hover:border-red-500/20"
                                            >
                                                <Trash2 className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Summary */}
                        <div className="w-full lg:w-[400px]">
                            <div className="glassmorphism-card p-10 rounded-[3rem] border-white/10 sticky top-32">
                                <h2 className="text-2xl font-black text-white mb-8">Summary</h2>

                                <div className="space-y-6 mb-10">
                                    <div className="flex justify-between text-sm font-bold">
                                        <span className="text-gray-500 uppercase tracking-widest">Subtotal</span>
                                        <span className="text-white">${getTotalPrice().toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-sm font-bold">
                                        <span className="text-gray-500 uppercase tracking-widest">Logistics</span>
                                        <span className="text-gold uppercase tracking-widest">Complementary</span>
                                    </div>
                                </div>

                                <div className="pt-8 border-t border-white/10 mb-10">
                                    <div className="flex justify-between items-end">
                                        <span className="text-sm font-black uppercase tracking-widest text-gray-400">Total</span>
                                        <span className="text-5xl font-black text-white tracking-tighter">${getTotalPrice().toFixed(2)}</span>
                                    </div>
                                </div>

                                <Button
                                    variant="neon"
                                    className="w-full h-16 rounded-full text-lg font-black tracking-tight shadow-[0_0_30px_rgba(0,240,255,0.2)]"
                                    onClick={handleCheckout}
                                    disabled={isCheckingOut}
                                >
                                    {isCheckingOut ? (
                                        <div className="flex items-center gap-3">
                                            <Loader2 className="w-6 h-6 animate-spin" />
                                            <span>Processing...</span>
                                        </div>
                                    ) : (
                                        <div className="flex items-center gap-3">
                                            <span>Secure Checkout</span>
                                            <ArrowRight className="w-6 h-6" />
                                        </div>
                                    )}
                                </Button>

                                <div className="mt-10 grid grid-cols-2 gap-4">
                                    <div className="flex flex-col items-center gap-2 p-4 bg-white/5 rounded-2xl">
                                        <ShieldCheck className="w-5 h-5 text-gray-500" />
                                        <span className="text-[8px] font-black uppercase tracking-widest text-gray-500">Verified</span>
                                    </div>
                                    <div className="flex flex-col items-center gap-2 p-4 bg-white/5 rounded-2xl">
                                        <Truck className="w-5 h-5 text-gray-500" />
                                        <span className="text-[8px] font-black uppercase tracking-widest text-gray-500">Express</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
