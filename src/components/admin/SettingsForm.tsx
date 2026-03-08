"use client";

import { useState, useEffect } from "react";
import { Save, RefreshCw, Lock, Globe, DollarSign, ShieldCheck } from "lucide-react";

export function SettingsForm() {
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [settings, setSettings] = useState({
        storeName: "",
        currency: "",
        adminPassword: "",
        taxRate: 0,
    });

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const res = await fetch('/api/settings');
                const data = await res.json();
                setSettings(data);
            } catch (error) {
                console.error("Failed to fetch settings:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchSettings();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            const res = await fetch('/api/settings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(settings),
            });
            if (res.ok) {
                alert("SYSTEM_CONFIG_UPDATED_SUCCESSFULLY");
            } else {
                alert("UPDATE_FAILED");
            }
        } catch (error) {
            console.error("Error updating settings:", error);
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className="text-white animate-pulse uppercase text-xs tracking-widest font-black">Accessing Core Config...</div>;

    return (
        <form onSubmit={handleSubmit} className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Store Profile */}
                <div className="bg-black border border-white/10 p-10">
                    <div className="flex items-center gap-4 mb-10">
                        <Globe className="w-5 h-5 text-neon-blue" />
                        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">GLOBAL_STORE_IDENTITY</h3>
                    </div>

                    <div className="space-y-8">
                        <div className="space-y-4">
                            <label className="block text-[9px] font-black uppercase tracking-widest text-gray-500">STORE_PROTOCOL_NAME</label>
                            <input
                                type="text"
                                required
                                value={settings.storeName}
                                onChange={(e) => setSettings({ ...settings, storeName: e.target.value })}
                                className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white text-sm focus:outline-none focus:border-neon-blue transition-colors font-bold uppercase"
                            />
                        </div>
                        <div className="space-y-4">
                            <label className="block text-[9px] font-black uppercase tracking-widest text-gray-500">PRIMARY_CURRENCY_ISO</label>
                            <div className="relative">
                                <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 w-4 h-4" />
                                <input
                                    type="text"
                                    required
                                    value={settings.currency}
                                    onChange={(e) => setSettings({ ...settings, currency: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 px-12 py-3 text-white text-sm focus:outline-none focus:border-neon-blue transition-colors font-bold uppercase"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Security Protocols */}
                <div className="bg-black border border-white/10 p-10">
                    <div className="flex items-center gap-4 mb-10">
                        <ShieldCheck className="w-5 h-5 text-gold" />
                        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">SECURITY_PROTOCOLS</h3>
                    </div>

                    <div className="space-y-8">
                        <div className="space-y-4">
                            <label className="block text-[9px] font-black uppercase tracking-widest text-gray-500">ADMIN_ACCESS_KEY</label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 w-4 h-4" />
                                <input
                                    type="password"
                                    required
                                    value={settings.adminPassword}
                                    onChange={(e) => setSettings({ ...settings, adminPassword: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 px-12 py-3 text-white text-sm focus:outline-none focus:border-neon-blue transition-colors font-mono"
                                />
                            </div>
                        </div>
                        <div className="space-y-4">
                            <label className="block text-[9px] font-black uppercase tracking-widest text-gray-500">GLOBAL_TAX_RATE (%)</label>
                            <input
                                type="number"
                                required
                                value={settings.taxRate}
                                onChange={(e) => setSettings({ ...settings, taxRate: Number(e.target.value) })}
                                className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white text-sm focus:outline-none focus:border-neon-blue transition-colors font-mono"
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex justify-between items-center pt-8 border-t border-white/10">
                <div className="flex items-center gap-3 text-gray-600">
                    <RefreshCw className={`w-4 h-4 ${saving ? 'animate-spin' : ''}`} />
                    <span className="text-[9px] font-black uppercase tracking-widest italic">SYSTEM_STATE: STABLE</span>
                </div>
                <button
                    type="submit"
                    disabled={saving}
                    className="btn-luxury flex items-center gap-3 disabled:opacity-50"
                >
                    <Save className="w-4 h-4" /> {saving ? "SYNCHRONIZING..." : "COMMIT_GLOBAL_CONFIG"}
                </button>
            </div>
        </form>
    );
}
