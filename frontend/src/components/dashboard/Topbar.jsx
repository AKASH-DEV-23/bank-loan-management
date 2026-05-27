import { Bell, Menu, Search } from "lucide-react";

function Topbar({ setIsMobileSidebarOpen }) {
  return (
    <header className="sticky top-0 z-30 h-20 border-b border-white/10 bg-black/40 backdrop-blur-2xl">
      <div className="h-full px-6 flex items-center justify-between gap-5">
        {/* LEFT */}

        <div className="flex items-center gap-4">
          {/* MOBILE MENU */}

          <button
            onClick={() => setIsMobileSidebarOpen(true)}
            className="lg:hidden h-11 w-11 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center text-slate-300 hover:bg-white/10 transition"
          >
            <Menu className="h-5 w-5" />
          </button>

          {/* SEARCH */}

          <div className="hidden md:flex items-center gap-3 w-[320px] rounded-2xl border border-white/10 bg-white/5 px-4 h-12">
            <Search className="h-4 w-4 text-slate-400" />

            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent outline-none text-sm text-white placeholder:text-slate-500 w-full"
            />
          </div>
        </div>

        {/* RIGHT */}

        <div className="flex items-center gap-4">
          <button className="relative h-11 w-11 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center text-slate-300 hover:bg-white/10 transition">
            <Bell className="h-5 w-5" />

            <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-blue-500" />
          </button>

          <div className="hidden sm:flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-2">
            <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center font-bold text-white">
              A
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white">Akash Kumar</h3>

              <p className="text-xs text-slate-400">Administrator</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Topbar;
