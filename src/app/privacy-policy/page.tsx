export default function PrivacyPolicyPage() {
    return (
        <div className="container mx-auto px-4 py-20 max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-black mb-12 text-center">Privacy <span className="text-gradient">Policy</span></h1>

            <div className="prose prose-invert max-w-none text-gray-300 space-y-8">
                <section>
                    <h2 className="text-2xl font-bold text-white mb-4">1. Information We Collect</h2>
                    <p>
                        When you visit the Auresphera Tech Store, we automatically collect certain information about your device, including information about your web browser, IP address, time zone, and some of the cookies that are installed on your device. Additionally, as you browse the site, we collect information about the individual web pages or products that you view.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-white mb-4">2. How We Use Your Information</h2>
                    <p>
                        We use the Order Information that we collect generally to fulfill any orders placed through the Site (including processing your payment information, arranging for shipping, and providing you with invoices and/or order confirmations).
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-white mb-4">3. Data Security</h2>
                    <p>
                        We implement high-grade encryption and security measures to protect your personal information. Payment details are processed directly through secure third-party gateways (such as Stripe) and are never stored on our servers.
                    </p>
                </section>
            </div>
        </div>
    );
}
