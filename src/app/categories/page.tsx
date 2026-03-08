import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CategoriesPage() {
    const categories = [
        { name: "Smart Home Devices", slug: "smart-home", image: "https://images.unsplash.com/photo-1558002038-1055907df827?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
        { name: "Wearable Tech", slug: "wearables", image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
        { name: "Mobile Accessories", slug: "mobile-accessories", image: "https://images.unsplash.com/photo-1605553140502-774b9e273cb6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
        { name: "Gaming Gadgets", slug: "gaming", image: "https://images.unsplash.com/photo-1606144042873-13ce32655ab2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
        { name: "Productivity Gadgets", slug: "productivity", image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
        { name: "Charging & Power Tech", slug: "charging-power", image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    ];

    return (
        <div className="container mx-auto px-4 py-20">
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-6xl font-black mb-4">Explore by <span className="text-gradient">Category</span></h1>
                <p className="text-gray-400 max-w-2xl mx-auto text-lg">Browse our collection of the future&apos;s best technology grouped perfectly for your needs.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {categories.map((cat, idx) => (
                    <Link href={`/shop?category=${cat.name.replace('&', '%26')}`} key={idx} className="group relative h-64 rounded-2xl overflow-hidden glassmorphism-card border-none block">
                        <div
                            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 opacity-50 group-hover:opacity-70"
                            style={{ backgroundImage: `url(${cat.image})` }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                        <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                            <h3 className="text-2xl font-bold text-white group-hover:text-gold transition-colors">{cat.name}</h3>
                            <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                                <ArrowRight className="w-5 h-5 text-white" />
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
