"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Edit, Trash2, Search, Package } from "lucide-react";
import Image from "next/image";

export default function AdminProductsPage() {
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    const fetchProducts = async () => {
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

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this product?")) return;

        try {
            const res = await fetch(`/api/products/${id}`, {
                method: 'DELETE',
            });
            if (res.ok) {
                setProducts(products.filter(p => p.id !== id));
            } else {
                alert("Failed to delete product");
            }
        } catch (error) {
            console.error("Error deleting product:", error);
        }
    };

    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return <div className="p-8 text-white animate-pulse">Synchronizing Inventory...</div>;
    }

    return (
        <div className="p-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Inventory Management</h1>
                    <p className="text-gray-500 text-sm uppercase tracking-widest font-black">Centralized Product Control</p>
                </div>
                <Link href="/admin/products/new" className="btn-luxury">
                    <Plus className="w-4 h-4 mr-2" /> INITIALIZE_NEW_ASSET
                </Link>
            </div>

            {/* Filters & Search */}
            <div className="bg-black border border-white/10 p-6 mb-8 flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
                    <input
                        type="text"
                        placeholder="SEARCH_BY_NAME_OR_CATEGORY..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-none px-12 py-3 text-white focus:outline-none focus:border-neon-blue transition-colors uppercase text-xs tracking-widest font-black"
                    />
                </div>
            </div>

            {/* Products Table */}
            <div className="bg-black border border-white/10 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-white/10 text-gray-500 text-[10px] font-black uppercase tracking-[0.2em] bg-white/[0.02]">
                                <th className="px-8 py-4">Product_Asset</th>
                                <th className="px-8 py-4">Category</th>
                                <th className="px-8 py-4">Cost</th>
                                <th className="px-8 py-4">Stock_Status</th>
                                <th className="px-8 py-4 text-right">Operations</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm">
                            {filteredProducts.map((product) => (
                                <tr key={product.id} className="border-b border-white/5 hover:bg-white/[0.01] transition-colors group">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-4">
                                            <div className="relative w-16 h-16 bg-white/5 border border-white/10 p-1 flex-shrink-0">
                                                <Image
                                                    src={product.image}
                                                    alt={product.name}
                                                    fill
                                                    className="object-cover"
                                                    unoptimized
                                                />
                                            </div>
                                            <div>
                                                <div className="text-white font-bold uppercase tracking-tight mb-1">{product.name}</div>
                                                <div className="text-[9px] font-mono text-gray-600 uppercase">{product.id}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 border border-white/10 px-3 py-1 bg-white/5">
                                            {product.category}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="text-white font-black">${product.price.toFixed(2)}</div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-2">
                                            <div className={`w-1.5 h-1.5 rounded-full ${product.stock > 0 ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]' : 'bg-red-500'}`} />
                                            <span className="text-xs font-bold text-gray-300 uppercase tracking-tighter">
                                                {product.stock} IN_UNIT
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex justify-end gap-3">
                                            <Link
                                                href={`/admin/products/${product.id}/edit`}
                                                className="p-2 bg-white/5 border border-white/10 text-gray-400 hover:text-neon-blue hover:border-neon-blue transition-all"
                                            >
                                                <Edit className="w-4 h-4" />
                                            </Link>
                                            <button
                                                onClick={() => handleDelete(product.id)}
                                                className="p-2 bg-white/5 border border-white/10 text-gray-400 hover:text-red-500 hover:border-red-500 transition-all"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {filteredProducts.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="px-8 py-20 text-center">
                                        <div className="flex flex-col items-center gap-4 text-gray-600">
                                            <Search className="w-12 h-12 opacity-20" />
                                            <p className="uppercase text-xs tracking-[0.3em] font-black">NO_ASSETS_MATCH_CRITERIA</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
