import { Landmark } from "lucide-react";

import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";

function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* LOGO */}

        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/30">
            <Landmark className="h-6 w-6 text-white" />
          </div>

          <div>
            <h1 className="text-3xl font-black tracking-tight text-white">
              FINOVA LOAN
            </h1>

            <p className="text-xs text-slate-400">Smart Banking Platform</p>
          </div>
        </div>

        {/* NAV LINKS */}

        <nav className="hidden md:flex items-center gap-10">
          <a
            href="#features"
            className="text-slate-300 hover:text-blue-400 transition"
          >
            Features
          </a>

          <a
            href="#loans"
            className="text-slate-300 hover:text-blue-400 transition"
          >
            Loans
          </a>

          <a
            href="#about"
            className="text-slate-300 hover:text-blue-400 transition"
          >
            About
          </a>
        </nav>

        {/* ACTIONS */}

        <div className="flex items-center gap-3">
          <Link to="/login">
            <Button
              variant="outline"
              className="border-white/20 bg-white/5 text-white hover:bg-blue-500 hover:text-white"
            >
              Login
            </Button>
          </Link>

          <Link to="/register">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              Register
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
