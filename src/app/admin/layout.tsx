"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { LayoutDashboard, ShoppingCart, Users, Settings, Package, Tags, Star, LogOut } from "lucide-react";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState("");
    const [adminKey, setAdminKey] = useState("admin123");

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const res = await fetch('/api/settings');
                const data = await res.json();
                if (data.adminPassword) setAdminKey(data.adminPassword);
            } catch (error) {
                console.error("Failed to sync admin key:", error);
            }
        };
        fetchSettings();
    }, []);

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-black">
                <div className="glassmorphism-card p-10 max-w-md w-full text-center">
                    <h1 className="text-3xl font-bold mb-2">Admin <span className="text-gradient">Portal</span></h1>
                    <p className="text-gray-400 mb-8">Secure access required</p>
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            if (password === adminKey) setIsAuthenticated(true);
                        }}
                        className="space-y-4"
                    >
                        <input
                            type="password"
                            placeholder="Enter Admin Access Key"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-black/50 border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors"
                        />
                        <button type="submit" className="w-full bg-gold text-black font-bold py-3 rounded-md hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] transition-all">
                            Secure Login
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-space-gray flex">
            {/* Sidebar */}
            <aside className="w-64 border-r border-white/10 bg-black/50 hidden md:block">
                <div className="h-16 flex items-center px-6 border-b border-white/10">
                    <span className="text-xl font-bold text-gradient">Auresphera Admin</span>
                </div>
                <nav className="p-4 space-y-2">
                    <Link href="/admin" className="flex items-center gap-3 px-4 py-3 text-white bg-white/10 rounded-md">
                        <LayoutDashboard className="w-5 h-5" /> Dashboard
                    </Link>
                    <Link href="/admin/products" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-md transition-colors">
                        <Package className="w-5 h-5" /> Products
                    </Link>
                    <Link href="/admin/orders" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-md transition-colors">
                        <ShoppingCart className="w-5 h-5" /> Orders
                    </Link>
                    <Link href="/admin/customers" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-md transition-colors">
                        <Users className="w-5 h-5" /> Customers
                    </Link>
                    <Link href="/admin/discounts" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-md transition-colors">
                        <Tags className="w-5 h-5" /> Discounts
                    </Link>
                    <Link href="/admin/reviews" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-md transition-colors">
                        <Star className="w-5 h-5" /> Reviews
                    </Link>
                    <div className="pt-8 mt-8 border-t border-white/10">
                        <Link href="/admin/settings" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-md transition-colors">
                            <Settings className="w-5 h-5" /> Settings
                        </Link>
                        <button onClick={() => setIsAuthenticated(false)} className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-400/10 rounded-md transition-colors mt-2">
                            <LogOut className="w-5 h-5" /> Log Out
                        </button>
                    </div>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
                {children}
            </main>
        </div>
    );
}
