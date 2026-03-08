"use client";

import { useEffect, useState } from "react";
import { TrendingUp, DollarSign, Package, Users } from "lucide-react";

export default function AdminDashboardPage() {
    const [stats, setStats] = useState<any[]>([]);
    const [recentOrders, setRecentOrders] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const [ordersRes, productsRes] = await Promise.all([
                    fetch('/api/orders'),
                    fetch('/api/products')
                ]);
                const orders = await ordersRes.json();
                const products = await productsRes.json();

                const totalRevenue = orders.reduce((sum: number, order: any) => sum + order.amount, 0);

                setStats([
                    { label: "Total Revenue", value: `$${totalRevenue.toLocaleString()}`, icon: DollarSign, trend: "+0%" },
                    { label: "Active Orders", value: orders.length.toString(), icon: Package, trend: "+0%" },
                    { label: "Total Products", value: products.length.toString(), icon: Users, trend: "+0%" },
                    { label: "Avg. Order Value", value: orders.length > 0 ? `$${(totalRevenue / orders.length).toFixed(2)}` : "$0", icon: TrendingUp, trend: "0%" },
                ]);

                setRecentOrders(orders.slice(0, 5));
            } catch (error) {
                console.error("Failed to fetch admin dashboard data:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchDashboardData();
    }, []);

    if (loading) {
        return <div className="p-8 text-white animate-pulse">Loading Analytics...</div>;
    }

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold text-white mb-8">Dashboard Overview</h1>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {stats.map((stat, idx) => (
                    <div key={idx} className="bg-black border border-white/10 p-8 hover:border-neon-blue transition-colors group">
                        <div className="flex justify-between items-start mb-6">
                            <div className="p-3 bg-white text-black rounded-full group-hover:bg-neon-blue transition-colors">
                                <stat.icon className="w-5 h-5" />
                            </div>
                            <span className="text-[10px] font-black uppercase tracking-widest text-green-400">{stat.trend}</span>
                        </div>
                        <h3 className="text-gray-500 text-[10px] font-black uppercase tracking-[0.2em] mb-2">{stat.label}</h3>
                        <p className="text-3xl font-black text-white tracking-tighter uppercase">{stat.value}</p>
                    </div>
                ))}
            </div>

            {/* Recent Orders Table */}
            <div className="bg-black border border-white/10 p-8">
                <h2 className="text-sm font-black text-white uppercase tracking-[0.3em] mb-10">RECENT_TRANSACTIONS_LOG</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-white/10 text-gray-400 text-sm">
                                <th className="pb-3 font-medium">Order ID</th>
                                <th className="pb-3 font-medium">Customer</th>
                                <th className="pb-3 font-medium">Status</th>
                                <th className="pb-3 font-medium">Date</th>
                                <th className="pb-3 font-medium">Amount</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm">
                            {recentOrders.map((order) => (
                                <tr key={order.id} className="border-b border-white/5">
                                    <td className="py-4 text-white font-mono">{order.id}</td>
                                    <td className="py-4 text-gray-300">{order.customer}</td>
                                    <td className="py-4">
                                        <span className={`px-2 py-1 rounded text-xs ${order.status === 'Processing' ? 'bg-yellow-500/20 text-yellow-500' : 'bg-green-500/20 text-green-500'
                                            }`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="py-4 text-gray-400">{new Date(order.date).toLocaleDateString()}</td>
                                    <td className="py-4 text-white font-medium">${order.amount.toFixed(2)}</td>
                                </tr>
                            ))}
                            {recentOrders.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="py-12 text-center text-gray-500 italic">No orders yet. Start selling!</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

