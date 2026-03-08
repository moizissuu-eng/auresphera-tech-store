"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ProductCard } from "@/components/ui/ProductCard";
import { Search, SlidersHorizontal, ChevronDown, Filter, X } from "lucide-react";

export default function ShopPage() {
    const [products, setProducts] = useState<any[]>([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [loading, setLoading] = useState(true);
    const [showFilters, setShowFilters] = useState(false);

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                const res = await fetch('/api/products');
                const data = await res.json();
                setProducts(data);
            } catch (error) {
                console.error("Failed to fetch products:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    const categories = ["All", ...Array.from(new Set(products.map(p => p.category)))];

    const filteredProducts = products.filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="bg-black min-h-screen pt-48 pb-20">
            {/* Header / Intro */}
            <div className="container mx-auto px-8 mb-32">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                >
                    <span className="text-premium mb-8 block">THE SELECTION / VAULT 001</span>
                    <h1 className="heading-large mb-10">
                        EXPLORE THE<br />
                        <span className="text-gold">LEVEL VAULT.</span>
                    </h1>
                    <p className="text-gray-500 text-xl font-medium leading-relaxed max-w-3xl">
                        Our curated ecosystem of the world's most advanced consumer technology.
                        Precision engineered. Performance obsessed.
                    </p>
                </motion.div>
            </div>

            {/* Premium Filter Bar */}
            <div className="sticky top-24 z-40 mb-20 transform -translate-y-2">
                <div className="container mx-auto px-8">
                    <div className="bg-black/40 backdrop-blur-3xl p-4 rounded-full border border-white/5 shadow-2xl flex flex-col md:flex-row items-center gap-6">
                        {/* Categories Scrollable */}
                        <div className="flex-grow flex items-center gap-4 overflow-x-auto no-scrollbar px-4">
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`whitespace-nowrap px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-[0.3em] transition-all duration-700 ${selectedCategory === cat
                                        ? "bg-gold text-black shadow-[0_10px_30px_rgba(212,175,55,0.3)]"
                                        : "text-gray-500 hover:text-white"
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>

                        {/* Search & Meta */}
                        <div className="flex items-center gap-6 w-full md:w-auto px-4 border-t md:border-t-0 md:border-l border-white/10">
                            <div className="relative flex-grow md:w-72">
                                <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                                <input
                                    type="text"
                                    placeholder="Search the vault..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full bg-white/5 border border-transparent focus:border-gold/30 rounded-full py-4 pl-14 pr-6 text-[10px] font-bold text-white transition-all outline-none"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Product Grid */}
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between mb-10 px-4">
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">
                        {filteredProducts.length} Results Found
                    </span>
                    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-white">
                        Sort By: <button className="text-neon-blue flex items-center gap-1 group">Featured <ChevronDown className="w-3 h-3 group-hover:translate-y-0.5 transition-transform" /></button>
                    </div>
                </div>

                <AnimatePresence mode="popLayout">
                    <motion.div
                        layout
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
                    >
                        {loading ? (
                            Array.from({ length: 8 }).map((_, i) => (
                                <div key={i} className="h-[450px] bg-white/5 animate-pulse rounded-[2.5rem]" />
                            ))
                        ) : (
                            filteredProducts.map(product => (
                                <motion.div
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                                    key={product.id}
                                >
                                    <ProductCard product={product} />
                                </motion.div>
                            ))
                        )}
                    </motion.div>
                </AnimatePresence>

                {!loading && filteredProducts.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-40 bg-white/5 rounded-[3rem] border border-dashed border-white/10"
                    >
                        <X className="w-16 h-16 text-gray-600 mx-auto mb-6" />
                        <h3 className="text-2xl font-bold text-white mb-2">No Innovations Found</h3>
                        <p className="text-gray-500 max-w-sm mx-auto">We couldn&apos;t find any products matching your current selected parameters. Try resetting your filters.</p>
                        <Button
                            variant="outline"
                            className="mt-8 rounded-full px-8"
                            onClick={() => {
                                setSearchQuery("");
                                setSelectedCategory("All");
                            }}
                        >
                            Reset Selection
                        </Button>
                    </motion.div>
                )}
            </div>
        </div>
    );
}
