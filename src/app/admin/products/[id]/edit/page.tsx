"use client";

import { useEffect, useState } from "react";
import { ProductForm } from "@/components/admin/ProductForm";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function EditProductPage() {
    const params = useParams();
    const [product, setProduct] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await fetch(`/api/products/${params.id}`);
                const data = await res.json();
                setProduct(data);
            } catch (error) {
                console.error("Failed to fetch product:", error);
            } finally {
                setLoading(false);
            }
        };
        if (params.id) fetchProduct();
    }, [params.id]);

    if (loading) return <div className="p-8 text-white animate-pulse uppercase text-xs tracking-widest font-black">Syncing Asset Data...</div>;
    if (!product) return <div className="p-8 text-white uppercase text-xs tracking-widest font-black">Asset Not Found</div>;

    return (
        <div className="p-8 pb-32">
            <div className="mb-12">
                <Link
                    href="/admin/products"
                    className="group flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 hover:text-white transition-colors mb-6"
                >
                    <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" /> BACK_TO_INVENTORY
                </Link>
                <h1 className="text-4xl font-black text-white tracking-tighter uppercase underline decoration-neon-blue decoration-4 underline-offset-8">
                    RECONFIGURING_ASSET: {product.name}
                </h1>
            </div>

            <div className="glassmorphism-card p-12">
                <ProductForm initialData={product} isEditing={true} />
            </div>
        </div>
    );
}
