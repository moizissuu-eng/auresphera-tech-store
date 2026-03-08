"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useCart } from "@/store/useCart";
import { ShoppingCart } from "lucide-react";

export interface Product {
    id: string;
    name: string;
    price: number;
    originalPrice?: number;
    image: string;
    category: string;
    isNew?: boolean;
}

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    const { addItem } = useCart();

    return (
        <motion.div
            className="group relative flex flex-col h-full glassmorphism-card overflow-hidden"
            whileHover={{ y: -12 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
            {product.isNew && (
                <div className="absolute top-8 left-8 z-10 bg-gold text-black text-[9px] font-black px-4 py-1 tracking-[0.3em] uppercase rounded-full">
                    NEW RELEASE
                </div>
            )}
            <Link href={`/product/${product.id}`} className="block relative aspect-square overflow-hidden bg-white/5 m-4 rounded-[32px]">
                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    unoptimized
                    className="object-cover object-center transition-all duration-1000 ease-[0.16, 1, 0.3, 1] scale-100 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-1000" />
            </Link>

            <div className="p-10 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-6">
                    <div className="text-[9px] text-gray-500 uppercase tracking-[0.5em] font-black">{product.category}</div>
                    <div className="text-[9px] text-gold uppercase tracking-[0.5em] font-black">In Stock</div>
                </div>

                <Link href={`/product/${product.id}`} className="flex-grow">
                    <h3 className="text-2xl font-bold text-white mb-8 leading-tight tracking-[-0.03em] font-outfit uppercase group-hover:text-gold transition-colors">
                        {product.name}
                    </h3>
                </Link>

                <div className="flex items-center justify-between mt-auto pt-8 border-t border-white/5">
                    <div className="flex flex-col">
                        <span className="text-[9px] font-black uppercase tracking-[0.3em] text-gray-600 mb-1">Acquisition Cost</span>
                        <div className="flex items-baseline gap-3">
                            <span className="text-3xl font-bold text-white tracking-tighter font-outfit">${product.price.toFixed(0)}</span>
                            {product.originalPrice && (
                                <span className="text-sm font-bold text-gray-700 line-through tracking-tighter font-outfit">${product.originalPrice.toFixed(0)}</span>
                            )}
                        </div>
                    </div>
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            addItem(product, 1);
                        }}
                        className="flex items-center gap-3 px-6 h-14 bg-white text-black rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-gold transition-all duration-700 active:scale-90 group-hover:shadow-[0_0_30px_rgba(212,175,55,0.3)]"
                    >
                        <ShoppingCart className="w-4 h-4" />
                        Add to Cart
                    </button>
                </div>
            </div>
        </motion.div>
    );
}
