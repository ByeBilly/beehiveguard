import React from "react"
import { Link } from "react-router-dom"

export default function ShippingPolicy() {
    return (
        <main className="min-h-screen bg-gradient-to-b from-white to-amber-50/40">
            <section className="mx-auto max-w-4xl px-4 py-12 md:py-16">
                <div className="mb-8 pt-20">
                    <p className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-900">
                        Policy
                    </p>
                    <h1 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-900 md:text-4xl">
                        Shipping Policy
                    </h1>
                    <p className="mt-2 text-sm text-zinc-600">Effective Date: 1 January 2026</p>
                </div>

                <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm md:p-8">
                    <div className="space-y-8">
                        <Section title="1. Australia Shipping">
                            <p className="text-zinc-700">
                                BeehiveGuard provides <span className="font-semibold text-zinc-900">FREE shipping within Australia</span>.
                            </p>
                            <p className="mt-3 text-zinc-700">Typical delivery timeframes:</p>
                            <ul className="mt-3 list-disc space-y-1 pl-6 text-zinc-700">
                                <li>3–10 business days depending on location</li>
                                <li>Remote areas may require additional time</li>
                            </ul>
                        </Section>

                        <Section title="2. International Shipping">
                            <p className="text-zinc-700">
                                International shipping is available by quote. Please email:
                            </p>
                            <p className="mt-3">
                                <a
                                    className="inline-flex items-center rounded-xl border border-amber-200 bg-amber-50 px-4 py-2 font-medium text-amber-900"
                                    href="mailto:postage@beehiveguard.com"
                                >
                                    postage@beehiveguard.com
                                </a>
                            </p>
                            <p className="mt-3 text-zinc-700">
                                International shipping costs, customs fees, and import taxes are the responsibility
                                of the customer.
                            </p>
                        </Section>

                        <Section title="3. Processing Time">
                            <p className="text-zinc-700">
                                Orders are typically processed within <span className="font-medium text-zinc-900">1–3 business days</span> after payment confirmation.
                            </p>
                        </Section>

                        <Section title="4. Shipping Carriers & Tracking">
                            <p className="text-zinc-700">
                                We use reliable Australian and international carriers. Tracking information will be
                                provided when available.
                            </p>
                        </Section>

                        <Section title="5. Delivery Responsibility">
                            <p className="text-zinc-700">
                                BeehiveGuard is not responsible for delays caused by postal services, customs
                                processing, incorrect shipping addresses, or events outside our control.
                            </p>
                        </Section>

                        <Section title="6. Incorrect Address">
                            <p className="text-zinc-700">
                                Customers are responsible for providing accurate shipping details. BeehiveGuard is
                                not liable for lost shipments due to incorrect information provided at checkout.
                            </p>
                        </Section>

                        <Section title="7. Contact">
                            <ul className="mt-3 space-y-1 text-zinc-700">
                                <li>
                                    Shipping inquiries:{" "}
                                    <a
                                        className="underline underline-offset-4"
                                        href="mailto:postage@beehiveguard.com"
                                    >
                                        postage@beehiveguard.com
                                    </a>
                                </li>
                                <li>
                                    General inquiries:{" "}
                                    <a className="underline underline-offset-4" href="mailto:info@beehiveguard.com">
                                        info@beehiveguard.com
                                    </a>
                                </li>
                                <li>Phone: 07 4164 7118</li>
                            </ul>
                        </Section>
                    </div>
                </div>

                <div className="mt-6 text-sm text-zinc-600">
                    <Link className="underline underline-offset-4" href="/">
                        ← Back to home
                    </Link>
                </div>
            </section>
        </main>
    )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <section>
            <h2 className="text-lg font-semibold text-zinc-900">{title}</h2>
            <div className="mt-2 leading-relaxed">{children}</div>
        </section>
    )
}
