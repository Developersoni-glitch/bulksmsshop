import { useState } from "react";

export default function DeveloperSection() {

    const [activeTab, setActiveTab] = useState("php");

    return (
        <section className="py-20 bg-white">

            <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">

                {/* LEFT SIDE (WHITE) */}
                <div>

    <span className="inline-flex items-center px-4 py-2 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-700 font-semibold text-sm mb-6">
        Developer Friendly APIs
    </span>

    <h2 className="text-4xl lg:text-5xl font-black leading-tight text-gray-900">
        Built
        <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
            {" "}For Developers
        </span>
    </h2>

    <p className="text-gray-600 mt-6 text-lg leading-relaxed">
        Integrate SMS, WhatsApp, Voice Calls, OTP and communication
        services into your applications using REST APIs, SDKs and
        powerful developer tools.
    </p>

    <div className="flex flex-wrap gap-4 mt-8">

        <a
            href="https://tubelightcommunications.com/dev-doc/developer.html"
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-2xl font-semibold shadow-lg hover:scale-105 transition"
        >
            View Documentation
        </a>

        <button className="px-7 py-3 border border-gray-300 rounded-2xl font-semibold hover:bg-gray-50 transition">
            API Reference
        </button>

    </div>

    <div className="grid grid-cols-3 gap-4 mt-10">

        <div>
            <h3 className="text-3xl font-black text-blue-600">50+</h3>
            <p className="text-sm text-gray-500">API Endpoints</p>
        </div>

        <div>
            <h3 className="text-3xl font-black text-cyan-600">99.9%</h3>
            <p className="text-sm text-gray-500">Uptime</p>
        </div>

        <div>
            <h3 className="text-3xl font-black text-green-600">24/7</h3>
            <p className="text-sm text-gray-500">Support</p>
        </div>

    </div>

</div>

                {/* RIGHT SIDE (DARK CODE BOX) */}
                <div className="relative">

    {/* Glow */}
    <div className="absolute -inset-3 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 blur-2xl rounded-[32px]"></div>

    <div className="relative bg-[#0B1220] rounded-[28px] shadow-[0_20px_80px_rgba(0,0,0,0.25)] overflow-hidden border border-slate-800">

        {/* Top Bar */}
        <div className="flex items-center justify-between px-5 py-4 bg-[#020617] border-b border-slate-800">

            <div className="flex gap-2">
                <span className="w-3 h-3 bg-red-500 rounded-full"></span>
                <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
                <span className="w-3 h-3 bg-green-500 rounded-full"></span>
            </div>

            <span className="text-xs text-slate-400">
                API Example
            </span>

        </div>

        {/* Tabs */}
        <div className="flex bg-[#020617] border-b border-slate-800">

            {["php", "java", "python"].map((tab) => (
                <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-6 py-4 text-sm font-medium transition-all ${
                        activeTab === tab
                            ? "text-cyan-400 border-b-2 border-cyan-400"
                            : "text-slate-400 hover:text-white"
                    }`}
                >
                    {tab.toUpperCase()}
                </button>
            ))}

        </div>

        {/* Code */}
        <div className="p-6 font-mono text-sm text-slate-300 overflow-x-auto min-h-[320px]">

    {activeTab === "php" && (
        <pre className="whitespace-pre-wrap">
{`$client = new SMSClient("API_KEY");

$message = [
    "to" => "919999999999",
    "message" => "Hello from PHP"
];

$response = $client->send($message);

print_r($response);`}
        </pre>
    )}

    {activeTab === "java" && (
        <pre className="whitespace-pre-wrap">
{`ApiClient client = new ApiClient("API_KEY");

client.send(
    "919999999999",
    "Hello from Java"
);`}
        </pre>
    )}

    {activeTab === "python" && (
        <pre className="whitespace-pre-wrap">
{`from sms_client import Client

client = Client("API_KEY")

client.send(
    "919999999999",
    "Hello from Python"
)`}
        </pre>
    )}

</div>

    </div>

</div>

            </div>

        </section>
    );
}