"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { ShoppingCart, Menu, X, Globe } from "lucide-react";
import { useCart } from "@/store/useCart";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

export function Navbar() {
    const { getTotalItems } = useCart();
    const [mounted, setMounted] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const pathname = usePathname();

    const isAdminPage = pathname?.startsWith('/admin');

    useEffect(() => {
        setMounted(true);
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 80);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    if (isAdminPage) return null;

    return (
        <>
            <div className={`fixed top-0 left-0 w-full z-50 transition-all duration-1000 ease-[0.16, 1, 0.3, 1] ${isScrolled ? 'py-4' : 'py-10'
                }`}>
                <div className={`container mx-auto px-8 transition-all duration-1000 ease-[0.16, 1, 0.3, 1] ${isScrolled
                    ? 'max-w-4xl bg-black/60 backdrop-blur-3xl rounded-full border border-white/10 py-3 shadow-[0_20px_50px_rgba(0,0,0,0.5)]'
                    : 'max-w-full bg-transparent'
                    }`}>
                    <div className="flex items-center justify-between">
                        <Link href="/" className="relative flex items-center gap-4 group">
                            <div className={`relative transition-all duration-1000 ${isScrolled ? 'w-8 h-8' : 'w-12 h-12 md:w-16 md:h-16'} group-hover:scale-110`}>
                                <Image
                                    src="/logo.png"
                                    alt="Auresphera Logo"
                                    fill
                                    className="object-contain brightness-125"
                                    priority
                                />
                            </div>
                            {!isScrolled && (
                                <div className="flex flex-col">
                                    <span className="text-xl md:text-2xl font-black tracking-[-0.05em] text-white uppercase group-hover:text-gold transition-colors leading-tight font-outfit">
                                        Auresphera™
                                    </span>
                                    <span className="text-[8px] font-black tracking-[0.4em] text-gray-500 uppercase">Golden Era Vault</span>
                                </div>
                            )}
                            {isScrolled && (
                                <span className="text-sm font-black tracking-[-0.05em] text-white uppercase font-outfit">A.™</span>
                            )}
                        </Link>

                        <div className={`hidden lg:flex items-center ${isScrolled ? 'gap-8' : 'gap-16'}`}>
                            {[
                                { name: 'Collection', href: '/shop' },
                                { name: 'Vault', href: '/shop' },
                                { name: 'Protocol', href: '/about' },
                                { name: 'Terminal', href: '/admin' }
                            ].map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={`text-[9px] font-black uppercase tracking-[0.5em] transition-all transform hover:text-gold ${isScrolled ? 'text-white' : 'text-gray-500 hover:text-white'
                                        }`}
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </div>

                        <div className="flex items-center gap-6">
                            <Link href="/cart" className="relative group flex items-center gap-3">
                                <span className={`text-[9px] font-black uppercase tracking-[0.3em] transition-colors ${isScrolled ? 'text-white' : 'text-white group-hover:text-gold'
                                    }`}>Cart</span>
                                {mounted && getTotalItems() > 0 && (
                                    <span className="bg-gold text-black w-4 h-4 flex items-center justify-center text-[8px] font-black rounded-full">
                                        {getTotalItems()}
                                    </span>
                                )}
                            </Link>

                            <button
                                onClick={() => setIsMenuOpen(true)}
                                className={`flex items-center justify-center transition-all duration-700 active:scale-95 ${isScrolled
                                    ? 'w-10 h-10 bg-white text-black rounded-full hover:bg-gold'
                                    : 'w-14 h-14 bg-white text-black hover:bg-gold'
                                    }`}
                            >
                                <Menu className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Lusion-style Overlay Menu */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="fixed inset-0 z-[60] bg-white flex flex-col p-12 lg:p-24"
                    >
                        <div className="flex justify-between items-start mb-20">
                            <span className="text-black font-black text-xs tracking-[0.4em] uppercase opacity-40">PROTOCOL_SECURE_ACCESS</span>
                            <button
                                onClick={() => setIsMenuOpen(false)}
                                className="w-16 h-16 bg-black text-white rounded-none flex items-center justify-center hover:bg-gold transition-colors group"
                            >
                                <X className="w-8 h-8 group-hover:scale-110 transition-transform" />
                            </button>
                        </div>

                        <div className="flex flex-col gap-8 md:gap-12">
                            {[
                                { name: 'The Vision', href: '/' },
                                { name: 'The Collection', href: '/shop' },
                                { name: 'Research Lab', href: '/about' },
                                { name: 'Terminal Output', href: '/admin' }
                            ].map((link, i) => (
                                <motion.div
                                    key={link.name}
                                    initial={{ opacity: 0, x: 50 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 + 0.3 }}
                                >
                                    <Link
                                        href={link.href}
                                        onClick={() => setIsMenuOpen(false)}
                                        className="text-6xl md:text-9xl font-black text-black tracking-tighter hover:text-gold transition-colors uppercase leading-[0.85] inline-block group"
                                    >
                                        {link.name} <span className="text-2xl md:text-4xl text-gray-200 opacity-0 group-hover:opacity-100 transition-opacity ml-4">+</span>
                                    </Link>
                                </motion.div>
                            ))}
                        </div>

                        <div className="mt-auto grid grid-cols-1 lg:grid-cols-4 gap-12 pt-16 border-t border-black/10">
                            <div>
                                <h4 className="text-[9px] font-black uppercase tracking-[0.4em] text-gray-400 mb-4">Coordinates</h4>
                                <p className="text-black text-[10px] font-black uppercase tracking-widest">GLOBAL ARCHITECTURE / REMOTE</p>
                            </div>
                            <div>
                                <h4 className="text-[9px] font-black uppercase tracking-[0.4em] text-gray-400 mb-4">Transmission</h4>
                                <p className="text-black text-[10px] font-black uppercase tracking-widest underline decoration-gold underline-offset-4">LOGISTICS@AURESPHERA.AI</p>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
