export default function TermsPage() {
    return (
        <div className="container mx-auto px-4 py-20 max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-black mb-12 text-center">Terms & <span className="text-gradient">Conditions</span></h1>

            <div className="prose prose-invert max-w-none text-gray-300 space-y-8">
                <section>
                    <h2 className="text-2xl font-bold text-white mb-4">1. Acceptance of Terms</h2>
                    <p>
                        By accessing and using Auresphera Tech Store, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, you may not use our service.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-white mb-4">2. Products and Pricing</h2>
                    <p>
                        All prices are subject to change without notice. We make every effort to display as accurately as possible the colors, features, specifications, and details of the products available on the Site.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-white mb-4">3. Dropshipping Policy</h2>
                    <p>
                        As a global dropshipping platform, items may be shipped directly from our manufacturing partners. This means orders with multiple items may arrive in separate packages.
                    </p>
                </section>
            </div>
        </div>
    );
}
