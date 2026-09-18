"use client";
import Header from '@/components/Header';
import { useState } from 'react';

const walletAddress = "0xd37BcEE932eBC29aee1431f88369889200CBdE22";

// TODO: replace these with the foundation's real bank details before deploying.
const bankDetails = [
    { label: "Bank Name", value: "Kuda Bank", copyable: false },
    { label: "Account Name", value: "RESURGENCE FOUNDATION FOR HUMANITY AND COMMUNITY EMPOWERMENT AND SUSTENANCE", copyable: false },
    { label: "Account Number", value: "3004337172", copyable: true },
];

export default function Donation() {
    const [copied, setCopied] = useState(null);

    const handleCopy = (key, value) => {
        navigator.clipboard.writeText(value);
        setCopied(key);
        setTimeout(() => {
            setCopied(null);
        }, 2000);
    };

    return (
        <div
            className="bg-neutral-900 text-white min-h-screen relative"
            style={{
                backgroundImage: "url(/images/bgg.jpg)",
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundAttachment: "fixed",
            }}
        >
            <div className="absolute inset-0 bg-neutral-900/80" />
            <div className="relative z-10">
                <Header />
                <main className="container mx-auto px-4 py-10">
                    <h1 className="text-3xl font-bold mb-3">Donate to Resurgence Foundation</h1>
                    <p className="text-neutral-300 max-w-2xl mx-auto mb-8">
                        Give however suits you best, send crypto to our wallet, or make a direct bank
                        transfer. Every contribution funds our relief work and technology projects.
                    </p>

                    <div className="flex flex-col items-center gap-6">
                        {/* Crypto */}
                        <div className="bg-neutral-800/90 border border-neutral-700 p-6 rounded-lg shadow-lg w-full max-w-2xl backdrop-blur-sm">
                            <h2 className="text-2xl font-semibold text-white mb-4">Our Wallet Address</h2>
                            <div className="flex flex-col items-start justify-between gap-4 bg-neutral-200 text-neutral-900 p-4 rounded-md">
                                <span className="text-lg break-all font-semibold">{walletAddress}</span>
                                <button
                                    onClick={() => handleCopy("wallet", walletAddress)}
                                    className={`shrink-0 px-4 py-2 rounded-md font-semibold ${
                                        copied === "wallet"
                                            ? "bg-red-600 text-white"
                                            : "bg-neutral-600 hover:bg-neutral-700 text-white"
                                    }`}
                                >
                                    {copied === "wallet" ? "Copied!" : "Copy"}
                                </button>
                            </div>
                            <p className="mt-4 text-neutral-200">
                                Your donation will help us to continue our mission. We appreciate your support.
                            </p>
                        </div>

                        {/* Bank transfer */}
                        <div className="bg-neutral-800/90 border border-neutral-700 p-6 rounded-lg shadow-lg w-full max-w-2xl backdrop-blur-sm">
                            <h2 className="text-2xl font-semibold text-white mb-4">Bank Transfer</h2>
                            <dl className="space-y-3">
                                {bankDetails.map((detail) => (
                                    <div
                                        key={detail.label}
                                        className="flex flex-col  items-start justify-between gap-4 bg-neutral-200 text-neutral-900 p-4 rounded-md"
                                    >
                                        <div className="min-w-0">
                                            <dt className="text-xs uppercase tracking-wider text-neutral-600">
                                                {detail.label}
                                            </dt>
                                            <dd className="text-lg font-semibold">{detail.value}</dd>
                                        </div>
                                        {detail.copyable && (
                                            <button
                                                onClick={() => handleCopy(detail.label, detail.value)}
                                                className={`shrink-0 px-4 py-2 rounded-md font-semibold ${
                                                    copied === detail.label
                                                        ? "bg-red-600 text-white"
                                                        : "bg-neutral-600 hover:bg-neutral-700 text-white"
                                                }`}
                                            >
                                                {copied === detail.label ? "Copied!" : "Copy"}
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </dl>
                            <p className="mt-4 text-neutral-200">
                                Please use your name as the transfer reference so we can acknowledge your gift.
                            </p>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
