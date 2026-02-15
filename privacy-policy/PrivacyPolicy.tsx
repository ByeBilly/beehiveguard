import React from "react"
import { Link } from "react-router-dom"

export default function PrivacyPolicy() {
    return (
        <main className="min-h-screen bg-gradient-to-b from-white to-amber-50/40">
            <section className="mx-auto max-w-4xl px-4 py-12 md:py-16">
                <div className="mb-8 pt-20">
                    <p className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-900">
                        Policy
                    </p>
                    <h1 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-900 md:text-4xl">
                        Privacy Policy
                    </h1>
                    <p className="mt-2 text-sm text-zinc-600">Effective Date: 1 January 2026</p>
                </div>

                <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm md:p-8">
                    <p className="text-zinc-700">
                        BeehiveGuard is committed to protecting your privacy and complying with the
                        Australian Privacy Principles under the Privacy Act 1988 (Cth).
                    </p>

                    <div className="mt-8 space-y-8">
                        <Section title="1. Who We Are">
                            <p className="text-zinc-700">
                                BeehiveGuard is owned and operated by William Turner Senior.
                            </p>
                            <ul className="mt-3 space-y-1 text-zinc-700">
                                <li>
                                    <span className="font-medium text-zinc-900">Phone:</span> 07 4164 7118
                                </li>
                                <li>
                                    <span className="font-medium text-zinc-900">General inquiries:</span>{" "}
                                    <a className="underline underline-offset-4" href="mailto:info@beehiveguard.com">
                                        info@beehiveguard.com
                                    </a>
                                </li>
                                <li>
                                    <span className="font-medium text-zinc-900">Shipping inquiries:</span>{" "}
                                    <a
                                        className="underline underline-offset-4"
                                        href="mailto:postage@beehiveguard.com"
                                    >
                                        postage@beehiveguard.com
                                    </a>
                                </li>
                            </ul>
                        </Section>

                        <Section title="2. Information We Collect">
                            <p className="text-zinc-700">
                                We may collect the following information when you use our website, place an order,
                                or contact us:
                            </p>
                            <ul className="mt-3 list-disc space-y-1 pl-6 text-zinc-700">
                                <li>Full name</li>
                                <li>Email address</li>
                                <li>Phone number</li>
                                <li>Shipping address</li>
                                <li>Order details</li>
                                <li>Inquiry messages</li>
                                <li>Website usage data (cookies, IP address, browser type)</li>
                            </ul>
                            <p className="mt-3 text-zinc-700">
                                We only collect information necessary to operate our business and provide our
                                services.
                            </p>
                        </Section>

                        <Section title="3. How We Use Your Information">
                            <ul className="mt-3 list-disc space-y-1 pl-6 text-zinc-700">
                                <li>Process orders and deliver products</li>
                                <li>Respond to inquiries and provide customer support</li>
                                <li>Improve our website and services</li>
                                <li>Comply with legal obligations</li>
                            </ul>
                            <p className="mt-3 text-zinc-700">
                                We do not sell, rent, or trade your personal information.
                            </p>
                        </Section>

                        <Section title="4. Storage and Security">
                            <p className="text-zinc-700">
                                Your information is stored securely using appropriate technical and administrative
                                safeguards to help prevent unauthorized access, disclosure, loss, misuse, or
                                alteration.
                            </p>
                        </Section>

                        <Section title="5. Sharing Information">
                            <p className="text-zinc-700">
                                We may share information only with service providers necessary to operate our
                                business, such as:
                            </p>
                            <ul className="mt-3 list-disc space-y-1 pl-6 text-zinc-700">
                                <li>Shipping providers (to deliver your order)</li>
                                <li>Payment processors (to complete transactions)</li>
                                <li>Authorities where required by law</li>
                            </ul>
                        </Section>

                        <Section title="6. Cookies">
                            <p className="text-zinc-700">
                                Our website may use cookies to improve user experience and site performance. You
                                can disable cookies in your browser settings; doing so may impact some site
                                features.
                            </p>
                        </Section>

                        <Section title="7. Access and Correction">
                            <p className="text-zinc-700">
                                You may request access to, or correction of, your personal information by contacting{" "}
                                <a className="underline underline-offset-4" href="mailto:info@beehiveguard.com">
                                    info@beehiveguard.com
                                </a>
                                .
                            </p>
                        </Section>

                        <Section title="8. Changes to this Policy">
                            <p className="text-zinc-700">
                                We may update this Privacy Policy from time to time. Updates will be posted on this
                                website with a revised effective date.
                            </p>
                        </Section>

                        <Section title="9. Contact">
                            <p className="text-zinc-700">
                                For privacy-related questions, contact:
                            </p>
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
