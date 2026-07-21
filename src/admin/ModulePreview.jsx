import { Sparkles, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function ModulePreview({ title, description }) {
    return (
        <main className="flex-1 bg-slate-50 p-8 overflow-auto">
            {/* Heading */}
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-slate-900 tracking-tight">
                    {title}
                </h1>
                <p className="text-slate-500 mt-2 text-base">
                    Live module preview
                </p>
            </div>

            {/* Card */}
            <div className="rounded-3xl border border-slate-200 bg-gradient-to-b from-slate-100 to-white px-8 py-16 flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mb-5 shadow-sm">
                    <Sparkles size={24} className="text-white" />
                </div>

                <h2 className="text-2xl font-bold text-slate-900">
                    {title}
                </h2>

                <p className="text-slate-500 mt-3 max-w-md">
                    {description}
                </p>

                <div className="flex items-center gap-3 mt-8">
                    <Link
                        to="/"
                        className="px-5 py-2.5 rounded-xl border border-slate-200 bg-white font-semibold text-slate-700 hover:bg-slate-50 transition"
                    >
                        Innovator Home
                    </Link>

                    <Link
                        to="/admin"
                        className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold flex items-center gap-2 hover:opacity-90 transition"
                    >
                        APIC Admin
                        <ArrowRight size={16} />
                    </Link>
                </div>
            </div>
        </main>
    );
}