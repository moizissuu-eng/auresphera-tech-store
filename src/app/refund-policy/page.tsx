export default function RefundPolicyPage() {
    return (
        <div className="container mx-auto px-4 py-20 max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-black mb-12 text-center">Refund <span className="text-gradient">Policy</span></h1>

            <div className="prose prose-invert max-w-none text-gray-300 space-y-8">
                <section>
                    <h2 className="text-2xl font-bold text-white mb-4">30-Day Return Window</h2>
                    <p>
                        We have a 30-day return policy, which means you have 30 days after receiving your item to request a return. To be eligible for a return, your item must be in the same condition that you received it, unworn or unused, with tags, and in its original packaging.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-white mb-4">Process</h2>
                    <p>
                        To start a return, you can contact us at support@auresphera.com. If your return is accepted, we’ll send you instructions on how and where to send your package. Items sent back to us without first requesting a return will not be accepted.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-white mb-4">Refunds</h2>
                    <p>
                        We will notify you once we’ve received and inspected your return, and let you know if the refund was approved or not. If approved, you’ll be automatically refunded on your original payment method. Please remember it can take some time for your bank or credit card company to process and post the refund too.
                    </p>
                </section>
            </div>
        </div>
    );
}
