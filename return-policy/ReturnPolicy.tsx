import React from "react"
import { Link } from "react-router-dom"

export default function ReturnPolicy() {
    return (
        <main className="min-h-screen bg-gradient-to-b from-white to-amber-50/40">
            <section className="mx-auto max-w-4xl px-4 py-12 md:py-16">
                <div className="mb-8 pt-20">
                    <p className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-900">
                        Policy
                    </p>
                    <h1 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-900 md:text-4xl">
                        Return Policy
                    </h1>
                    <p className="mt-2 text-sm text-zinc-600">Effective Date: 1 January 2026</p>
                </div>

                <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm md:p-8">
                    <div className="space-y-8">
                        <Section title="1. No Returns Accepted">
                            <p className="text-zinc-700">
                                All BeehiveGuard sales are <span className="font-semibold text-zinc-900">final</span>. We do{" "}
                                <span className="font-semibold text-zinc-900">not accept returns, exchanges, or change-of-mind refunds</span>.
                            </p>
                            <p className="mt-3 text-zinc-700">
                                Please review your order carefully before purchasing.
                            </p>
                        </Section>

                        <Section title="2. Damaged or Defective Items">
                            <p className="text-zinc-700">
                                If your item arrives damaged or appears defective, contact us within{" "}
                                <span className="font-medium text-zinc-900">7 days</span> at{" "}
                                <a className="underline underline-offset-4" href="mailto:info@beehiveguard.com">
                                    info@beehiveguard.com
                                </a>{" "}
                                with your order details and clear photos where possible. We will assess the issue and determine an appropriate resolution.
                            </p>
                        </Section>

                        <Section title="3. Shipping Damage">
                            <p className="text-zinc-700">
                                BeehiveGuard is not responsible for damage caused by shipping carriers; however, we
                                will assist with carrier communications where possible.
                            </p>
                        </Section>

                        <Section title="4. Australian Consumer Law">
                            <p className="text-zinc-700">
                                This policy does not exclude any rights you may have under the Australian Consumer Law.
                            </p>
                        </Section>

                        <Section title="5. Contact">
                            <ul className="mt-3 space-y-1 text-zinc-700">
                                <li>Phone: 07 4164 7118</li>
                                <li>
                                    Email:{" "}
                                    <a className="underline underline-offset-4" href="mailto:info@beehiveguard.com">
                                        info@beehiveguard.com
                                    </a>
                                </li>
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
