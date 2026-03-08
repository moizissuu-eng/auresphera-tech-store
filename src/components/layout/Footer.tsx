"use client";

import Link from "next/link";
import { Globe, Instagram, Twitter, Youtube, ArrowRight } from "lucide-react";
import { usePathname } from "next/navigation";

export function Footer() {
    const pathname = usePathname();
    const isAdminPage = pathname?.startsWith('/admin');

    if (isAdminPage) return null;

    return (
        <footer className="bg-black text-white pt-40 pb-20 border-t border-white/10">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-16 mb-40">
                    <div className="lg:col-span-2">
                        <span className="text-2xl font-black tracking-[-0.05em] uppercase mb-10 block">
                            Auresphera™ / THE VAULT
                        </span>
                        <p className="text-gray-500 font-bold uppercase tracking-[0.3em] text-[10px] max-w-sm leading-loose">
                            Sourcing the world&apos;s most advanced technological artifacts.
                            From quantum computing modules to neural interfaces.
                            The future is a curator&apos;s choice.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400 mb-10">01 / NAVIGATION</h4>
                        <ul className="flex flex-col gap-6">
                            {[
                                { name: 'The Vault', href: '/shop' },
                                { name: 'Protocol', href: '/about' },
                                { name: 'Categories', href: '/categories' },
                                { name: 'Connect', href: '/contact' }
                            ].map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="text-[10px] font-black uppercase tracking-[0.3em] text-white hover:text-neon-blue transition-colors">
                                        {link.name} <span className="ml-2 opacity-30">+</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400 mb-10">02 / INTERFACE</h4>
                        <ul className="flex flex-col gap-6">
                            {[
                                { name: 'Terminal Login', href: '/admin' },
                                { name: 'Admin Uplink', href: '/admin' },
                                { name: 'System Privacy', href: '/privacy-policy' },
                                { name: 'Data Terms', href: '/terms-and-conditions' }
                            ].map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="text-[10px] font-black uppercase tracking-[0.3em] text-white hover:text-neon-blue transition-colors">
                                        {link.name} <span className="ml-2 opacity-30">+</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-end gap-12 pt-12 border-t border-white/10">
                    <div className="max-w-xs">
                        <span className="text-[8px] font-black text-gray-600 block mb-4 tracking-[0.4em] uppercase">SYSTEM CORE VERSION 1.0.42</span>
                        <p className="text-[8px] font-black text-gray-600 tracking-[0.4em] uppercase leading-relaxed">
                            © 2026 AURESPHERA INDUSTRIES. ALL RIGHTS RESERVED.
                            UNAUTHORIZED ACCESS TO THE VAULT IS STRICTLY PROHIBITED.
                        </p>
                    </div>

                    <div className="flex gap-8">
                        {['TW', 'IG', 'YT', 'LI'].map(social => (
                            <a key={social} href="#" className="text-[10px] font-black uppercase tracking-widest text-gray-500 hover:text-white transition-colors">
                                {social}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
