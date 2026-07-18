import { useState } from "react";
import { Link } from "react-router-dom";
import { Layers, Mail } from "lucide-react";

export default function Login() {
  const [rememberMe, setRememberMe] = useState(false);

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left panel */}
      <div className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-[#1e1b4b] via-[#4338ca] to-[#7c3aed] text-white p-12">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
            <Layers className="text-white w-5 h-5" />
          </div>
          <div>
            <p className="font-bold leading-tight">
              APIC <span className="text-indigo-200">ProtoHub</span>
            </p>
            <p className="text-[11px] tracking-wide text-indigo-200 leading-tight">
              ANDHRA PRADESH
            </p>
          </div>
        </Link>

        <div>
          <h1 className="text-4xl font-extrabold leading-tight mb-4">
            Discover. Design. <br /> Prototype. Innovate.
          </h1>
          <p className="text-indigo-100 max-w-sm">
            A unified digital operating system for Andhra Pradesh's
            Advanced Prototyping & Innovation Centres.
          </p>
        </div>

        <p className="text-sm text-indigo-200">
          © 2026 APIC ProtoHub · Government of Andhra Pradesh
        </p>
      </div>

      {/* Right panel */}
      <div className="flex items-center justify-center p-6 sm:p-12 bg-white">
        <div className="w-full max-w-md">
          <h2 className="text-2xl font-extrabold text-gray-900 mb-1">
            Welcome back
          </h2>
          <p className="text-gray-600 mb-8">
            Sign in to your ProtoHub workspace.
          </p>

          <form className="space-y-5">
            <label className="block">
              <span className="block text-sm font-medium text-gray-700 mb-1.5">Email</span>
              <input
                type="email"
                placeholder="innovator@apic.ap.gov.in"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </label>

            <label className="block">
              <span className="block text-sm font-medium text-gray-700 mb-1.5">Password</span>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </label>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-gray-600">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                />
                Remember me
              </label>
              <a href="#forgot" className="text-indigo-600 font-medium hover:underline">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-blue-600 hover:opacity-90 text-white font-semibold py-3 rounded-xl transition"
            >
              Sign in →
            </button>
          </form>

          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-gray-200" />
            <div className="flex-1 h-px bg-gray-200" />
          </div>

       

          <p className="text-center text-sm text-gray-600 mb-2">
            New to ProtoHub?{" "}
            <Link to="/register" className="text-indigo-600 font-semibold hover:underline">
              Create account
            </Link>
          </p>
          <p className="text-center text-sm">
            <a href="#admin-login" className="text-gray-500 hover:text-indigo-600">
              Admin login →
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}