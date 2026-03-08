"use client";

import { ProductForm } from "@/components/admin/ProductForm";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NewProductPage() {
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
                    INITIALIZE_NEW_ASSET
                </h1>
            </div>

            <div className="glassmorphism-card p-12">
                <ProductForm />
            </div>
        </div>
    );
}
