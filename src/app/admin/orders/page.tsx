"use client";

import { useEffect, useState } from "react";
import { ShoppingCart, ExternalLink, Clock, CheckCircle, Package } from "lucide-react";

export default function AdminOrdersPage() {
    const [orders, setOrders] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchOrders = async () => {
        try {
            const res = await fetch('/api/orders');
            const data = await res.json();
            setOrders(data);
        } catch (error) {
            console.error("Failed to fetch orders:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const getStatusColor = (status: string) => {
        switch (status.toLowerCase()) {
            case 'processing': return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20';
            case 'shipped': return 'text-blue-500 bg-blue-500/10 border-blue-500/20';
            case 'delivered': return 'text-green-500 bg-green-500/10 border-green-500/20';
            default: return 'text-gray-500 bg-gray-500/10 border-gray-500/20';
        }
    };

    if (loading) return <div className="p-8 text-white animate-pulse uppercase text-xs tracking-widest font-black">Decrypting Transaction Logs...</div>;

    return (
        <div className="p-8">
            <div className="mb-12">
                <h1 className="text-3xl font-bold text-white mb-2">Transaction History</h1>
                <p className="text-gray-500 text-sm uppercase tracking-[0.4em] font-black">Live Order Stream</p>
            </div>

            <div className="bg-black border border-white/10 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-white/10 text-gray-500 text-[10px] font-black uppercase tracking-[0.2em] bg-white/[0.02]">
                                <th className="px-8 py-4">Order_ID</th>
                                <th className="px-8 py-4">Customer_Entity</th>
                                <th className="px-8 py-4">Asset_Count</th>
                                <th className="px-8 py-4">Total_Value</th>
                                <th className="px-8 py-4">Temporal_Stamp</th>
                                <th className="px-8 py-4">Status_Node</th>
                                <th className="px-8 py-4 text-right">Details</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm">
                            {orders.map((order) => (
                                <tr key={order.id} className="border-b border-white/5 hover:bg-white/[0.01] transition-colors">
                                    <td className="px-8 py-6 font-mono text-white tracking-tighter">{order.id}</td>
                                    <td className="px-8 py-6 text-gray-300 font-bold uppercase tracking-tight">{order.customer}</td>
                                    <td className="px-8 py-6 text-gray-400">
                                        <div className="flex items-center gap-2">
                                            <Package className="w-3 h-3" />
                                            {order.items.length} UNITS
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-white font-black">${order.amount.toFixed(2)}</td>
                                    <td className="px-8 py-6 text-gray-500 font-medium">
                                        {new Date(order.date).toLocaleDateString()} @ {new Date(order.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </td>
                                    <td className="px-8 py-6">
                                        <span className={`text-[9px] font-black uppercase tracking-widest border px-3 py-1 rounded-sm ${getStatusColor(order.status)}`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <button className="p-2 text-gray-500 hover:text-white transition-colors">
                                            <ExternalLink className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {orders.length === 0 && (
                                <tr>
                                    <td colSpan={7} className="px-8 py-20 text-center">
                                        <div className="flex flex-col items-center gap-4 text-gray-600 font-black uppercase tracking-widest text-xs">
                                            <Clock className="w-12 h-12 opacity-20 mb-2" />
                                            WAITING_FOR_INITIAL_TRANSACTIONS...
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
