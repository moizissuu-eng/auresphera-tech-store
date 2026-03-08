"use client";

import { useEffect, useState } from "react";
import { Star, Trash2, User, MessageSquare, Package } from "lucide-react";

export default function AdminReviewsPage() {
    const [reviews, setReviews] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchReviews = async () => {
        try {
            const res = await fetch('/api/reviews');
            const data = await res.json();
            setReviews(data);
        } catch (error) {
            console.error("Failed to fetch reviews:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchReviews();
    }, []);

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this review?")) return;

        try {
            const res = await fetch(`/api/reviews?id=${id}`, {
                method: 'DELETE',
            });
            if (res.ok) {
                setReviews(reviews.filter(r => r.id !== id));
            } else {
                alert("Failed to delete review");
            }
        } catch (error) {
            console.error("Error deleting review:", error);
        }
    };

    if (loading) return <div className="p-8 text-white animate-pulse uppercase text-xs tracking-widest font-black">Decrypting Feedback Logs...</div>;

    return (
        <div className="p-8">
            <div className="mb-12">
                <h1 className="text-3xl font-bold text-white mb-2">Customer Feedback</h1>
                <p className="text-gray-500 text-sm uppercase tracking-[0.4em] font-black">Sentiment Analysis Stream</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {reviews.map((review) => (
                    <div key={review.id} className="bg-black border border-white/10 p-8 hover:border-neon-blue transition-all group relative">
                        <button
                            onClick={() => handleDelete(review.id)}
                            className="absolute top-6 right-6 p-2 text-gray-700 hover:text-red-500 transition-colors"
                        >
                            <Trash2 className="w-4 h-4" />
                        </button>

                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center">
                                <User className="w-4 h-4 text-gray-500" />
                            </div>
                            <div>
                                <h3 className="text-white font-bold uppercase text-xs tracking-tight">{review.customerName}</h3>
                                <div className="flex gap-1 mt-1">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`w-2.5 h-2.5 ${i < review.rating ? 'text-gold fill-gold' : 'text-gray-800'}`}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 mb-4">
                            <Package className="w-3 h-3 text-gray-600" />
                            <span className="text-[9px] font-black uppercase tracking-widest text-gray-500">ASSET_ID: {review.productId}</span>
                        </div>

                        <div className="relative">
                            <MessageSquare className="absolute -left-2 -top-2 w-8 h-8 text-white/[0.03] pointer-events-none" />
                            <p className="text-gray-400 text-xs leading-relaxed uppercase tracking-wider font-medium relative z-10">
                                "{review.comment}"
                            </p>
                        </div>

                        <div className="mt-8 pt-6 border-t border-white/5 flex justify-between items-center">
                            <span className="text-[9px] font-mono text-gray-700 uppercase">{new Date(review.date).toLocaleDateString()}</span>
                            <span className="text-[8px] font-black uppercase tracking-widest text-green-500/50">VERIFIED_PURCHASE</span>
                        </div>
                    </div>
                ))}

                {reviews.length === 0 && (
                    <div className="col-span-full py-20 bg-white/[0.01] border border-dashed border-white/10 flex flex-col items-center justify-center text-center">
                        <MessageSquare className="w-12 h-12 text-gray-800 mb-4 opacity-20" />
                        <h3 className="text-xs font-black uppercase tracking-[0.3em] text-gray-600">NO_FEEDBACK_DATA_AVAILABLE</h3>
                        <p className="text-[10px] text-gray-700 uppercase tracking-widest mt-2">Waiting for customer transmissions...</p>
                    </div>
                )}
            </div>
        </div>
    );
}
