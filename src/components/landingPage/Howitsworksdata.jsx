import React from "react";
import Navbar from "./Navbar"
const STEPS = [
    {
        number: 1,
        title: "Register",
        description: "Create your innovator account in under 2 minutes with OTP verification.",
    },
    {
        number: 2,
        title: "Submit Your Idea",
        description: "Describe your prototype, quantities and target delivery timelines.",
    },
    {
        number: 3,
        title: "Upload CAD / Design",
        description: "Drop STL, STEP, IGES, DWG, DXF, PDF, BOM and technical docs.",
    },
    {
        number: 4,
        title: "Select Facility & Machine",
        description: "Choose the nearest APIC centre and the right machine for your build.",
    },
    {
        number: 5,
        title: "Get a Quotation",
        description: "Receive a transparent, itemised quote based on material and machine time.",
    },
    {
        number: 6,
        title: "Make Payment",
        description: "Pay securely online and get instant confirmation to start production.",
    },
    {
        number: 7,
        title: "Track Production",
        description: "Follow your job in real time, from queue to machining to quality check.",
    },
    {
        number: 8,
        title: "Receive Your Prototype",
        description: "Collect in person or get it shipped, ready to test and iterate.",
    },
];

export default function Howitsworksdata() {
    return (
        <div className="min-h-screen w-full bg-gray-50">
            <Navbar />
            {/* Hero */}
            <div className="bg-gradient-to-r from-[#0f1c3f] to-[#5b21b6] px-8 py-16 text-white">
                <span className="inline-flex rounded-full border border-white/30 px-3 py-1 text-xs font-semibold">
                    Journey
                </span>
                <h1 className="mt-4 max-w-3xl text-4xl font-extrabold sm:text-5xl">
                    From idea to prototype in 8 steps.
                </h1>
            </div>

            {/* Timeline */}
            <div className="mx-auto max-w-3xl px-8 py-16">
                <div className="relative">
                    {/* Connecting line */}
                    <div className="absolute left-[19px] top-4 bottom-4 w-px bg-gray-200" />

                    <div className="space-y-6">
                        {STEPS.map((step) => (
                            <div key={step.number} className="relative flex items-start gap-6">
                                <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-sm font-bold text-white">
                                    {step.number}
                                </span>

                                <div className="flex-1 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                                    <h3 className="text-lg font-bold text-gray-900">{step.title}</h3>
                                    <p className="mt-1 text-sm text-gray-500">{step.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}