import { Layers } from "lucide-react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="w-full border-b border-gray-100 bg-white/80 backdrop-blur sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-3 cursor-pointer">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <Layers className="text-white w-5 h-5" />
          </div>
          <div>
            <p className="font-bold text-gray-900 leading-tight">
              APIC <span className="text-indigo-600">ProtoHub</span>
            </p>
            <p className="text-[11px] tracking-wide text-gray-500 leading-tight">
              ANDHRA PRADESH
            </p>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-10 text-[15px] font-medium text-slate-600">
          <Link to="/" className="hover:text-indigo-600 transition">
            Home
          </Link>

          <Link to="/AboutAPIC" className="hover:text-indigo-600 transition">
            About APIC
          </Link>

          <Link to="/Innovatorshome" className="hover:text-indigo-600 transition">
            Innovators
          </Link>

          <Link to="/Facilitieshomepage" className="hover:text-indigo-600 transition">
            Facilities
          </Link>

          <Link to="/machineMarketplace" className="hover:text-indigo-600 transition">
            Machines
          </Link>

          <Link to="/ExpertConnect" className="hover:text-indigo-600 transition">
            Experts
          </Link>

          {/* <Link to="/events" className="hover:text-indigo-600 transition">
            Events & Programs
          </Link> */}

          {/* <Link to="/howitsworksdata" className="hover:text-indigo-600 transition">
            How it works
          </Link> */}
        </nav>

        <div className="flex items-center gap-6">
          <Link
            to="/login"
            className="text-[15px] font-medium text-slate-700 hover:text-indigo-600 transition"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Start your Prototype
            <span className="text-lg">→</span>
          </Link>
        </div>
      </div>
    </header>
  );
}