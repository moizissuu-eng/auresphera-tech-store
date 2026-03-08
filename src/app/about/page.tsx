import { Globe, Lightbulb, Rocket } from "lucide-react";

export default function AboutPage() {
    return (
        <div className="container mx-auto px-4 py-20">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-5xl md:text-7xl font-black mb-8 text-center"><span className="text-gradient">Auresphera</span> Tech Store</h1>

                <div className="prose prose-invert prose-lg max-w-none text-gray-300">
                    <p className="text-2xl font-medium text-white mb-10 text-center leading-relaxed">
                        Auresphera Tech Store is a futuristic tech marketplace delivering innovative gadgets and cutting-edge technology worldwide.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 mt-16">
                        <div className="p-8 glassmorphism-card text-center">
                            <Lightbulb className="w-12 h-12 text-gold mx-auto mb-6" />
                            <h3 className="text-xl font-bold text-white mb-4">Innovation</h3>
                            <p className="text-sm">We source the products that push boundaries. From AI to everyday essentials evolved.</p>
                        </div>
                        <div className="p-8 glassmorphism-card text-center">
                            <Globe className="w-12 h-12 text-neon-purple mx-auto mb-6" />
                            <h3 className="text-xl font-bold text-white mb-4">Convenience</h3>
                            <p className="text-sm">Seamless global dropshipping. You order the future; we bring it to your doorstep reliably.</p>
                        </div>
                        <div className="p-8 glassmorphism-card text-center">
                            <Rocket className="w-12 h-12 text-gold mx-auto mb-6" />
                            <h3 className="text-xl font-bold text-white mb-4">Premium Experience</h3>
                            <p className="text-sm">Our aesthetics match our catalog. Sleek, high-end, and uncompromised quality in every pixel and product.</p>
                        </div>
                    </div>

                    <h2 className="text-3xl font-bold text-white mb-6 border-b border-white/10 pb-4">Our Mission</h2>
                    <p className="mb-8">
                        Founded with the vision to bridge the gap between tomorrow&apos;s concepts and today&apos;s reality, Auresphera exists to make high-end technology accessible. Whether you are upgrading your smart home ecosystem, exploring the latest in wearables, or powering up your daily routine, we provide tools that empower progress.
                    </p>

                    <h2 className="text-3xl font-bold text-white mb-6 border-b border-white/10 pb-4">Why Auresphera?</h2>
                    <p>
                        The tech industry is cluttered. We cut through the noise by offering a hyper-curated catalog inspired by the minimalist, premium design ethos of Silicon Valley titans. When you shop with Auresphera, you aren&apos;t just buying hardware; you&apos;re investing in a futuristic lifestyle.
                    </p>
                </div>
            </div>
        </div>
    );
}
