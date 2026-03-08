import { Button } from "@/components/ui/Button";
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram } from "lucide-react";

export default function ContactPage() {
    return (
        <div className="container mx-auto px-4 py-20">
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-6xl font-black mb-4"><span className="text-gradient">Contact</span> Us</h1>
                <p className="text-gray-400 max-w-2xl mx-auto text-lg">Have a question about a product or order? Reach out to our support team.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
                {/* Contact Info */}
                <div className="space-y-8">
                    <div className="p-8 glassmorphism-card flex items-start gap-4 text-gray-300">
                        <Mail className="w-8 h-8 text-gold shrink-0 mt-1" />
                        <div>
                            <h3 className="text-xl font-bold text-white mb-2">Email Us</h3>
                            <p className="mb-2">Our team typically responds within 24 hours.</p>
                            <a href="mailto:support@auresphera.com" className="text-gold font-medium hover:underline">support@auresphera.com</a>
                        </div>
                    </div>

                    <div className="p-8 glassmorphism-card flex items-start gap-4 text-gray-300">
                        <Phone className="w-8 h-8 text-neon-purple shrink-0 mt-1" />
                        <div>
                            <h3 className="text-xl font-bold text-white mb-2">Call Us</h3>
                            <p className="mb-2">Mon-Fri from 9 AM to 6 PM (EST).</p>
                            <a href="tel:+18005550199" className="text-neon-purple font-medium hover:underline">+1 (800) 555-0199</a>
                        </div>
                    </div>

                    <div className="p-8 glassmorphism-card flex items-start gap-4 text-gray-300">
                        <MapPin className="w-8 h-8 text-white shrink-0 mt-1" />
                        <div>
                            <h3 className="text-xl font-bold text-white mb-2">Global Headquarters</h3>
                            <p>101 Innovation Drive<br />Silicon Valley, CA 94043<br />United States</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-6 pt-4">
                        <span className="text-gray-400 font-medium tracking-wider uppercase text-sm">Follow Us</span>
                        <div className="h-px bg-white/10 flex-grow" />
                        <div className="flex gap-4 text-white">
                            <a href="#" className="hover:text-gold transition-colors"><Facebook className="w-6 h-6" /></a>
                            <a href="#" className="hover:text-gold transition-colors"><Twitter className="w-6 h-6" /></a>
                            <a href="#" className="hover:text-gold transition-colors"><Instagram className="w-6 h-6" /></a>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="glassmorphism-card p-8">
                    <h2 className="text-2xl font-bold text-white mb-6">Send a Message</h2>
                    <form className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm text-gray-400" htmlFor="firstName">First Name</label>
                                <input type="text" id="firstName" className="w-full bg-black/50 border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-neon-blue transition-colors" placeholder="John" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm text-gray-400" htmlFor="lastName">Last Name</label>
                                <input type="text" id="lastName" className="w-full bg-black/50 border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-neon-blue transition-colors" placeholder="Doe" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm text-gray-400" htmlFor="email">Email Address</label>
                            <input type="email" id="email" className="w-full bg-black/50 border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-neon-blue transition-colors" placeholder="john@example.com" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm text-gray-400" htmlFor="message">Message</label>
                            <textarea id="message" rows={5} className="w-full bg-black/50 border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-neon-blue transition-colors resize-none" placeholder="How can we help you?"></textarea>
                        </div>
                        <Button variant="neon" className="w-full py-4 text-lg">Send Message</Button>
                    </form>
                </div>
            </div>
        </div>
    );
}
