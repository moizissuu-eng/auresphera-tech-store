"use client";

import { SettingsForm } from "@/components/admin/SettingsForm";

export default function AdminSettingsPage() {
    return (
        <div className="p-8 pb-32">
            <div className="mb-12">
                <h1 className="text-4xl font-black text-white tracking-tighter uppercase underline decoration-gold decoration-4 underline-offset-8">
                    SYSTEM_CORE_CONFIGURATION
                </h1>
                <p className="text-gray-500 text-sm uppercase tracking-[0.4em] font-black mt-6">Auresphera Operational Parameters</p>
            </div>

            <div className="glassmorphism-card p-12">
                <SettingsForm />
            </div>
        </div>
    );
}
