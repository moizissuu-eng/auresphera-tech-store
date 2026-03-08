export default function FaqPage() {
    const faqs = [
        {
            q: "What are the shipping times?",
            a: "As an international dropshipping brand, shipping times vary by location. Standard global shipping typically takes 7-14 business days. Priority expedited sipping reduces this to 3-7 days. All orders include a live tracking link."
        },
        {
            q: "What is your return policy?",
            a: "We offer a 30-day money-back guarantee. If you are not completely satisfied with your futuristic tech gadget, you can return it within 30 days of receipt for a full refund or exchange. The item must be in its original packaging."
        },
        {
            q: "Which payment methods do you accept?",
            a: "We currently accept all major credit cards (Visa, MasterCard, American Express) securely processed via Stripe. We also support digital wallets including Apple Pay and Google Pay."
        },
        {
            q: "Do your products come with a warranty?",
            a: "Yes! All Auresphera Tech Store products come with a standard 1-year manufacturer defect warranty. This covers any systemic faults or electrical issues not caused by physical damage."
        },
        {
            q: "How can I track my order?",
            a: "Once your order is processed and shipped, you will receive an automatic email containing your tracking number and a link to view the real-time status of your delivery."
        }
    ];

    return (
        <div className="container mx-auto px-4 py-20 max-w-4xl">
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-black mb-4">Frequently Asked <span className="text-gradient">Questions</span></h1>
                <p className="text-gray-400 text-lg">Everything you need to know about shopping with Auresphera.</p>
            </div>

            <div className="space-y-6">
                {faqs.map((faq, idx) => (
                    <div key={idx} className="glassmorphism-card p-6 md:p-8">
                        <h3 className="text-xl font-bold text-white mb-4 flex items-start gap-4">
                            <span className="text-gold italic">Q.</span>
                            {faq.q}
                        </h3>
                        <p className="text-gray-400 leading-relaxed pl-8 border-l border-white/5">
                            <span className="text-neon-purple italic font-bold mr-2">A.</span>
                            {faq.a}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
