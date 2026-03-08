"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Save, X, Image as ImageIcon, Sparkles, Upload } from "lucide-react";

interface ProductFormProps {
    initialData?: any;
    isEditing?: boolean;
}

export function ProductForm({ initialData, isEditing = false }: ProductFormProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: initialData?.name || "",
        description: initialData?.description || "",
        price: initialData?.price || 0,
        originalPrice: initialData?.originalPrice || 0,
        category: initialData?.category || "",
        image: initialData?.image || "",
        stock: initialData?.stock || 0,
        features: initialData?.features?.join(", ") || "",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const payload = {
            ...formData,
            price: Number(formData.price),
            originalPrice: formData.originalPrice ? Number(formData.originalPrice) : undefined,
            stock: Number(formData.stock),
            features: (formData.features || "").split(",").map((f: string) => f.trim()).filter(Boolean),
        };

        const url = isEditing ? `/api/products/${initialData.id}` : '/api/products';
        const method = isEditing ? 'PUT' : 'POST';

        try {
            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });

            if (res.ok) {
                router.push('/admin/products');
                router.refresh();
            } else {
                alert("Operation failed");
            }
        } catch (error) {
            console.error("Error saving product:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setLoading(true);
        const uploadFormData = new FormData();
        uploadFormData.append("file", file);

        try {
            const res = await fetch("/api/upload", {
                method: "POST",
                body: uploadFormData,
            });
            const data = await res.json();
            if (data.success) {
                setFormData(prev => ({ ...prev, image: data.url }));
            } else {
                alert("Upload failed");
            }
        } catch (error) {
            console.error("Upload error:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Left Column: Media & Visuals */}
                <div className="lg:col-span-1 space-y-8">
                    <div className="bg-black border border-white/10 p-8">
                        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 mb-8">ASSET_VISUALIZATION</h3>
                        <div className="relative aspect-square bg-white/5 border border-white/10 overflow-hidden flex items-center justify-center group mb-8">
                            {formData.image ? (
                                <Image
                                    src={formData.image}
                                    alt="Preview"
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    unoptimized
                                />
                            ) : (
                                <div className="text-center p-8">
                                    <ImageIcon className="w-12 h-12 text-gray-700 mx-auto mb-4" />
                                    <p className="text-[9px] font-black uppercase tracking-widest text-gray-600">WAITING_FOR_IMAGE_URL</p>
                                </div>
                            )}
                        </div>
                        <div className="space-y-6">
                            <div className="space-y-4">
                                <label className="block text-[9px] font-black uppercase tracking-widest text-gray-500">UPLOAD_LOCAL_JPEG</label>
                                <label className="flex items-center justify-center gap-3 w-full bg-white/5 border border-white/10 border-dashed px-4 py-6 text-gray-500 text-xs hover:border-gold hover:text-white transition-all cursor-pointer group">
                                    <Upload className="w-4 h-4 group-hover:scale-110 transition-transform" />
                                    <span className="font-black uppercase tracking-widest">CHOOSE_FILE</span>
                                    <input
                                        type="file"
                                        accept="image/jpeg,image/png"
                                        className="hidden"
                                        onChange={handleFileUpload}
                                    />
                                </label>
                            </div>

                            <div className="relative flex items-center gap-4">
                                <div className="h-[1px] flex-1 bg-white/10" />
                                <span className="text-[8px] font-black text-gray-700 uppercase tracking-widest">OR_MANUAL_URL</span>
                                <div className="h-[1px] flex-1 bg-white/10" />
                            </div>

                            <div className="space-y-4">
                                <label className="block text-[9px] font-black uppercase tracking-widest text-gray-500">IMAGE_SOURCE_URL</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.image}
                                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                                    placeholder="https://images.unsplash.com/..."
                                    className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white text-xs focus:outline-none focus:border-neon-blue transition-colors font-mono"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="bg-neon-blue/5 border border-neon-blue/20 p-8">
                        <div className="flex items-center gap-3 mb-4">
                            <Sparkles className="w-4 h-4 text-neon-blue" />
                            <h4 className="text-[10px] font-black uppercase tracking-widest text-neon-blue">AI_ENHANCEMENT_TIP</h4>
                        </div>
                        <p className="text-[10px] text-gray-500 leading-relaxed uppercase tracking-wider font-medium">Use high-resolution Unsplash IDs for maximum aesthetic impact. Minimalist product photography is preferred for the Auresphera vault.</p>
                    </div>
                </div>

                {/* Right Column: Asset Parameters */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-black border border-white/10 p-8">
                        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 mb-10">CORE_PARAMETERS</h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-4">
                                <label className="block text-[9px] font-black uppercase tracking-widest text-gray-500">ASSET_NAME</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white text-sm focus:outline-none focus:border-neon-blue transition-colors font-bold uppercase"
                                />
                            </div>
                            <div className="space-y-4">
                                <label className="block text-[9px] font-black uppercase tracking-widest text-gray-500">CATEGORY_TAG</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white text-sm focus:outline-none focus:border-neon-blue transition-colors font-bold uppercase"
                                />
                            </div>

                            <div className="md:col-span-2 space-y-4">
                                <label className="block text-[9px] font-black uppercase tracking-widest text-gray-500">TECHNICAL_DESCRIPTION</label>
                                <textarea
                                    rows={4}
                                    required
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white text-sm focus:outline-none focus:border-neon-blue transition-colors uppercase leading-relaxed font-medium"
                                />
                            </div>

                            <div className="space-y-4">
                                <label className="block text-[9px] font-black uppercase tracking-widest text-gray-500">ACQUISITION_PRICE ($)</label>
                                <input
                                    type="number"
                                    required
                                    value={formData.price}
                                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                                    className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white text-sm focus:outline-none focus:border-neon-blue transition-colors font-mono"
                                />
                            </div>
                            <div className="space-y-4">
                                <label className="block text-[9px] font-black uppercase tracking-widest text-gray-500">QUANTITY_IN_VAULT</label>
                                <input
                                    type="number"
                                    required
                                    value={formData.stock}
                                    onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
                                    className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white text-sm focus:outline-none focus:border-neon-blue transition-colors font-mono"
                                />
                            </div>

                            <div className="md:col-span-2 space-y-4">
                                <label className="block text-[9px] font-black uppercase tracking-widest text-gray-500">DISTINGUISHING_FEATURES (COMMA-SEPARATED)</label>
                                <input
                                    type="text"
                                    value={formData.features}
                                    onChange={(e) => setFormData({ ...formData, features: e.target.value })}
                                    placeholder="4K DISPLAY, NEURAL ENGINE, SPATIAL AUDIO..."
                                    className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white text-sm focus:outline-none focus:border-neon-blue transition-colors font-bold uppercase"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-end gap-6 pt-8 border-t border-white/10">
                        <button
                            type="button"
                            onClick={() => router.back()}
                            className="text-[10px] font-black uppercase tracking-widest text-gray-500 hover:text-white transition-colors flex items-center gap-2"
                        >
                            <X className="w-4 h-4" /> CANCEL_OPERATION
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-luxury flex items-center gap-3 disabled:opacity-50"
                        >
                            <Save className="w-4 h-4" /> {loading ? "SYNCHRONIZING..." : isEditing ? "COMMIT_CHANGES" : "INITIALIZE_ASSET"}
                        </button>
                    </div>
                </div>
            </div>
        </form>
    );
}
